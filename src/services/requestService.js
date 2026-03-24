import { mockCases } from '../mock/cases';
import { generateCaseNumber, getTodayDateString } from '../utils/caseHelpers';

const STORAGE_KEY = 'student-services-cases';

function loadInitialCases() {
  const storedCases = window.localStorage.getItem(STORAGE_KEY);

  if (storedCases) {
    return JSON.parse(storedCases);
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(mockCases));
  return [...mockCases];
}

function persistCases(nextCases) {
  casesStore = nextCases;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextCases));
}

let casesStore = loadInitialCases();

export async function listCases() {
  return Promise.resolve(casesStore);
}

export async function getCaseById(id) {
  return Promise.resolve(casesStore.find((item) => item.id === id) || null);
}

export async function createStudentRequest(payload) {
  const newCase = {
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

  persistCases([newCase, ...casesStore]);
  return Promise.resolve(newCase);
}

export async function updateCaseStatus(id, status) {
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

export async function addInternalNote(id, content) {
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
