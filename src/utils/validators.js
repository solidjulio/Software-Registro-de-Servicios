import { serviceOptions } from './constants';

export function validateStudentRequest(values) {
  const errors = {};

  const requiredFields = {
    nombre: 'Ingresa tu nombre.',
    apellidos: 'Ingresa tus apellidos.',
    numero_estudiante: 'Ingresa tu numero de estudiante.',
    programa_estudio: 'Selecciona tu programa de estudio.',
    correo_electronico: 'Ingresa tu correo electronico.',
    telefono: 'Ingresa tu telefono.',
    tipo_servicio: 'Selecciona el tipo de servicio.',
    descripcion_asunto: 'Describe el asunto que deseas atender.',
  };

  Object.entries(requiredFields).forEach(([field, message]) => {
    if (!values[field]?.trim()) {
      errors[field] = message;
    }
  });

  if (values.correo_electronico && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.correo_electronico)) {
    errors.correo_electronico = 'Ingresa un correo electronico valido.';
  }

  if (values.telefono && values.telefono.replace(/\D/g, '').length < 10) {
    errors.telefono = 'Ingresa un telefono valido de 10 digitos.';
  }

  if (
    values.numero_estudiante &&
    !/^[0-9A-Za-z-]{5,20}$/.test(values.numero_estudiante.trim())
  ) {
    errors.numero_estudiante = 'El numero de estudiante debe tener entre 5 y 20 caracteres.';
  }

  if (values.tipo_servicio && !serviceOptions.includes(values.tipo_servicio)) {
    errors.tipo_servicio = 'Selecciona una categoria valida.';
  }

  return errors;
}

export function validateStudentCaseLookup(values) {
  const errors = {};

  if (!values.firstName?.trim()) {
    errors.firstName = 'Ingresa tu nombre.';
  }

  if (!values.lastName?.trim()) {
    errors.lastName = 'Ingresa tu apellido.';
  }

  if (!values.studentNumber?.trim()) {
    errors.studentNumber = 'Ingresa tu numero de estudiante.';
  }

  if (!values.academicProgram?.trim()) {
    errors.academicProgram = 'Selecciona tu programa de estudio.';
  }

  if (!values.email?.trim()) {
    errors.email = 'Ingresa tu correo electronico.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Ingresa un correo electronico valido.';
  }

  return errors;
}
