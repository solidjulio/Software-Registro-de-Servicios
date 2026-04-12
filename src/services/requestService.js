import { mockCases } from '../mock/cases';
import { generateCaseNumber, getTodayDateString } from '../utils/caseHelpers';
import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';

const STORAGE_KEY = 'student-services-cases';

function loadInitialCases() {
  if (typeof window === 'undefined') {
    return [...mockCases];
  }

  const storedCases = window.localStorage.getItem(STORAGE_KEY);

  if (storedCases) {
    return JSON.parse(storedCases);
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(mockCases));
  return [...mockCases];
}

function persistCases(nextCases) {
  casesStore = nextCases;

  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextCases));
  }
}

let casesStore = loadInitialCases();

function createLocalCase(payload) {
  return {
    id: crypto.randomUUID(),
    caseNumber: generateCaseNumber(),
    createdAt: getTodayDateString(),
    updatedAt: getTodayDateString(),
    status: 'Recibido',
    priority: 'Media',
    student: {
      nombre: payload.nombre,
      apellidos: payload.apellidos,
      numero_estudiante: payload.numero_estudiante,
      programa_estudio: payload.programa_estudio,
      correo_electronico: payload.correo_electronico,
      telefono: payload.telefono,
    },
    tipo_servicio: payload.tipo_servicio,
    curso_relacionado: payload.curso_relacionado,
    descripcion_asunto: payload.descripcion_asunto,
    internalNotes: [],
  };
}

function mapInternalNote(note) {
  return {
    id: note.id,
    author: note.author,
    createdAt: note.created_at,
    content: note.content,
  };
}

function mapCaseRow(row) {
  return {
    id: row.id,
    caseNumber: row.case_number,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    status: row.status,
    priority: row.priority,
    student: {
      nombre: row.student_first_name,
      apellidos: row.student_last_name,
      numero_estudiante: row.student_number,
      programa_estudio: row.academic_program,
      correo_electronico: row.email,
      telefono: row.phone,
    },
    tipo_servicio: row.service_type,
    curso_relacionado: row.related_course || '',
    descripcion_asunto: row.issue_description,
    internalNotes: [...(row.internal_notes || [])]
      .sort((left, right) => new Date(right.created_at) - new Date(left.created_at))
      .map(mapInternalNote),
  };
}

function buildCaseSelectQuery(client) {
  return client
    .from('cases')
    .select(
      `
        id,
        case_number,
        created_at,
        updated_at,
        status,
        priority,
        student_first_name,
        student_last_name,
        student_number,
        academic_program,
        email,
        phone,
        service_type,
        related_course,
        issue_description,
        internal_notes (
          id,
          author,
          content,
          created_at
        )
      `,
    );
}

export async function listCases() {
  // Mientras faltan credenciales o backend, el flujo local sigue operativo
  // para no bloquear el desarrollo del frontend.
  if (!isSupabaseConfigured) {
    return Promise.resolve(casesStore);
  }

  const client = getSupabaseClient();
  const { data, error } = await buildCaseSelectQuery(client).order('created_at', { ascending: false });

  if (error) {
    throw new Error(`No se pudieron obtener los casos desde Supabase: ${error.message}`);
  }

  return data.map(mapCaseRow);
}

export async function getCaseById(id) {
  if (!isSupabaseConfigured) {
    return Promise.resolve(casesStore.find((item) => item.id === id) || null);
  }

  const client = getSupabaseClient();
  const { data, error } = await buildCaseSelectQuery(client).eq('id', id).maybeSingle();

  if (error) {
    throw new Error(`No se pudo obtener el caso solicitado: ${error.message}`);
  }

  return data ? mapCaseRow(data) : null;
}

export async function createStudentRequest(payload) {
  if (!isSupabaseConfigured) {
    const newCase = createLocalCase(payload);

    persistCases([newCase, ...casesStore]);
    return Promise.resolve(newCase);
  }

  const client = getSupabaseClient();
  const newCase = createLocalCase(payload);

  // La insercion publica no intenta leer de vuelta la fila porque el RLS
  // permite crear casos anonimos, pero no listarlos sin autenticacion admin.
  const { error } = await client
    .from('cases')
    .insert({
      id: newCase.id,
      case_number: newCase.caseNumber,
      created_at: newCase.createdAt,
      updated_at: newCase.updatedAt,
      status: newCase.status,
      priority: newCase.priority,
      student_first_name: newCase.student.nombre,
      student_last_name: newCase.student.apellidos,
      student_number: newCase.student.numero_estudiante,
      academic_program: newCase.student.programa_estudio,
      email: newCase.student.correo_electronico,
      phone: newCase.student.telefono,
      service_type: newCase.tipo_servicio,
      related_course: newCase.curso_relacionado || null,
      issue_description: newCase.descripcion_asunto,
    })

  if (error) {
    throw new Error(`No se pudo registrar la solicitud en Supabase: ${error.message}`);
  }

  return newCase;
}

export async function updateCaseStatus(id, status) {
  if (!isSupabaseConfigured) {
    persistCases(
      casesStore.map((item) =>
        item.id === id
          ? {
              ...item,
              status,
              updatedAt: getTodayDateString(),
            }
          : item,
      ),
    );

    return Promise.resolve(casesStore.find((item) => item.id === id));
  }

  const client = getSupabaseClient();
  const { error } = await client
    .from('cases')
    .update({
      status,
      updated_at: getTodayDateString(),
    })
    .eq('id', id);

  if (error) {
    throw new Error(`No se pudo actualizar el estado del caso: ${error.message}`);
  }

  return getCaseById(id);
}

export async function addInternalNote(id, content) {
  if (!isSupabaseConfigured) {
    persistCases(
      casesStore.map((item) =>
        item.id === id
          ? {
              ...item,
              updatedAt: getTodayDateString(),
              internalNotes: [
                {
                  id: crypto.randomUUID(),
                  author: 'Administrador',
                  createdAt: getTodayDateString(),
                  content,
                },
                ...item.internalNotes,
              ],
            }
          : item,
      ),
    );

    return Promise.resolve(casesStore.find((item) => item.id === id));
  }

  const client = getSupabaseClient();
  const {
    data: { user },
  } = await client.auth.getUser();
  const timestamp = getTodayDateString();

  const { error: noteError } = await client.from('internal_notes').insert({
    case_id: id,
    author: user?.email || 'Administrador',
    content,
    created_at: timestamp,
  });

  if (noteError) {
    throw new Error(`No se pudo guardar la nota interna: ${noteError.message}`);
  }

  const { error: caseError } = await client
    .from('cases')
    .update({ updated_at: timestamp })
    .eq('id', id);

  if (caseError) {
    throw new Error(`La nota se guardo, pero no se pudo actualizar el caso: ${caseError.message}`);
  }

  return getCaseById(id);
}
