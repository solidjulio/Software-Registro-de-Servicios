import { academicPrograms, serviceOptions, statusOptions } from '../utils/constants';

export const mockCases = [
  {
    id: 'case-1001',
    caseNumber: 'SE-2026-4102',
    createdAt: '2026-03-20T09:15:00-04:00',
    updatedAt: '2026-03-22T14:00:00-04:00',
    status: 'En proceso',
    priority: 'Alta',
    student: {
      nombre: 'Laura',
      apellidos: 'Martinez Rivera',
      numero_estudiante: '202312345',
      programa_estudio: academicPrograms[0],
      correo_electronico: 'laura.martinez@upr.edu',
      telefono: '7875552211',
    },
    tipo_servicio: serviceOptions[0],
    curso_relacionado: 'INGE 3015',
    descripcion_asunto:
      'Necesita orientacion para ajustar su secuencia academica luego de una baja parcial durante el semestre.',
    publicMessage:
      'Su caso se encuentra en evaluacion. Si se requiere informacion adicional, el departamento se comunicara por correo.',
    internalNotes: [
      {
        id: 'note-1',
        author: 'Maria Delgado',
        createdAt: '2026-03-21T10:00:00-04:00',
        content: 'Se reviso progreso academico y se solicito copia del plan de estudios.',
      },
    ],
  },
  {
    id: 'case-1002',
    caseNumber: 'SE-2026-4107',
    createdAt: '2026-03-19T11:42:00-04:00',
    updatedAt: '2026-03-19T15:15:00-04:00',
    status: 'Recibido',
    priority: 'Media',
    student: {
      nombre: 'Carlos',
      apellidos: 'Santiago Perez',
      numero_estudiante: '202287654',
      programa_estudio: academicPrograms[1],
      correo_electronico: 'carlos.santiago@upr.edu',
      telefono: '9395551432',
    },
    tipo_servicio: serviceOptions[1],
    curso_relacionado: 'MATE 3001',
    descripcion_asunto:
      'Solicita apoyo para tramitar un cambio de matricula por choque de horario entre cursos medulares.',
    publicMessage: '',
    internalNotes: [],
  },
  {
    id: 'case-1003',
    caseNumber: 'SE-2026-4112',
    createdAt: '2026-03-18T08:25:00-04:00',
    updatedAt: '2026-03-23T09:40:00-04:00',
    status: 'Atendido',
    priority: 'Baja',
    student: {
      nombre: 'Andrea',
      apellidos: 'Lopez Torres',
      numero_estudiante: '202156789',
      programa_estudio: academicPrograms[5],
      correo_electronico: 'andrea.lopez@upr.edu',
      telefono: '7875559081',
    },
    tipo_servicio: serviceOptions[7],
    curso_relacionado: '',
    descripcion_asunto:
      'Consulta sobre certificacion de progreso academico para proceso de internado de verano.',
    publicMessage:
      'La solicitud fue atendida. Revise su correo para ver los documentos e instrucciones enviados.',
    internalNotes: [
      {
        id: 'note-2',
        author: 'Rafael Ortiz',
        createdAt: '2026-03-18T13:10:00-04:00',
        content: 'Se envio orientacion por correo y plantilla de documentos requeridos.',
      },
    ],
  },
  {
    id: 'case-1004',
    caseNumber: 'SE-2026-4115',
    createdAt: '2026-03-17T16:08:00-04:00',
    updatedAt: '2026-03-22T12:10:00-04:00',
    status: 'Referido',
    priority: 'Alta',
    student: {
      nombre: 'Miguel',
      apellidos: 'Colon Vargas',
      numero_estudiante: '202067890',
      programa_estudio: academicPrograms[2],
      correo_electronico: 'miguel.colon@upr.edu',
      telefono: '7875556712',
    },
    tipo_servicio: serviceOptions[5],
    curso_relacionado: 'BIOL 4995',
    descripcion_asunto:
      'Presenta una reclamacion formal relacionada con evaluacion final y proceso de reconsideracion.',
    publicMessage:
      'El caso fue referido al comite correspondiente. El seguimiento continuara por los canales oficiales.',
    internalNotes: [
      {
        id: 'note-3',
        author: 'Oficina Academica',
        createdAt: '2026-03-18T09:45:00-04:00',
        content: 'Caso referido al comite correspondiente para seguimiento institucional.',
      },
    ],
  },
  {
    id: 'case-1005',
    caseNumber: 'SE-2026-4120',
    createdAt: '2026-03-23T08:00:00-04:00',
    updatedAt: '2026-03-23T08:30:00-04:00',
    status: 'Cerrado',
    priority: 'Media',
    student: {
      nombre: 'Sofia',
      apellidos: 'Roman Cruz',
      numero_estudiante: '202445566',
      programa_estudio: academicPrograms[3],
      correo_electronico: 'sofia.roman@upr.edu',
      telefono: '9395550021',
    },
    tipo_servicio: serviceOptions[6],
    curso_relacionado: '',
    descripcion_asunto:
      'Solicitud para tramitar cambio de concentracion a partir del proximo termino academico.',
    publicMessage:
      'La gestion fue completada satisfactoriamente. No se requieren acciones adicionales de su parte en este momento.',
    internalNotes: [
      {
        id: 'note-4',
        author: 'Patricia Mendez',
        createdAt: '2026-03-23T08:25:00-04:00',
        content: 'Cambio procesado y confirmado con la estudiante.',
      },
    ],
  },
];

export const emptyFilters = {
  studentName: '',
  studentNumber: '',
  academicProgram: '',
  serviceType: '',
  relatedCourse: '',
  registrationDate: '',
  caseStatus: '',
};
