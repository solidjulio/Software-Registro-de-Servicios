export function exportCaseSummary(caseItem) {
  const lines = [
    `Numero de caso: ${caseItem.caseNumber}`,
    `Estado: ${caseItem.status}`,
    `Prioridad: ${caseItem.priority}`,
    `Fecha de registro: ${caseItem.createdAt}`,
    `Ultima actualizacion: ${caseItem.updatedAt}`,
    '',
    'Estudiante',
    `Nombre: ${caseItem.student.nombre} ${caseItem.student.apellidos}`,
    `Numero de estudiante: ${caseItem.student.numero_estudiante}`,
    `Programa: ${caseItem.student.programa_estudio}`,
    `Correo: ${caseItem.student.correo_electronico}`,
    `Telefono: ${caseItem.student.telefono}`,
    '',
    'Solicitud',
    `Tipo de servicio: ${caseItem.tipo_servicio}`,
    `Curso relacionado: ${caseItem.curso_relacionado || 'No especificado'}`,
    `Descripcion: ${caseItem.descripcion_asunto}`,
    '',
    'Notas internas',
    ...(caseItem.internalNotes.length === 0
      ? ['Sin notas internas registradas.']
      : caseItem.internalNotes.map(
          (note) => `- [${note.createdAt}] ${note.author}: ${note.content}`,
        )),
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = `${caseItem.caseNumber}.txt`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
