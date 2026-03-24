import { useMemo } from 'react';
import { normalizeText } from '../utils/caseHelpers';

export function useCaseFilters(cases, filters) {
  return useMemo(() => {
    return cases.filter((item) => {
      const fullName = `${item.student.nombre} ${item.student.apellidos}`;

      const matchesName =
        !filters.studentName || normalizeText(fullName).includes(normalizeText(filters.studentName));
      const matchesStudentNumber =
        !filters.studentNumber ||
        normalizeText(item.student.numero_estudiante).includes(normalizeText(filters.studentNumber));
      const matchesAcademicProgram =
        !filters.academicProgram || item.student.programa_estudio === filters.academicProgram;
      const matchesServiceType =
        !filters.serviceType || item.tipo_servicio === filters.serviceType;
      const matchesRelatedCourse =
        !filters.relatedCourse ||
        normalizeText(item.curso_relacionado).includes(normalizeText(filters.relatedCourse));
      const matchesRegistrationDate =
        !filters.registrationDate ||
        item.createdAt.slice(0, 10) === filters.registrationDate;
      const matchesCaseStatus = !filters.caseStatus || item.status === filters.caseStatus;

      return (
        matchesName &&
        matchesStudentNumber &&
        matchesAcademicProgram &&
        matchesServiceType &&
        matchesRelatedCourse &&
        matchesRegistrationDate &&
        matchesCaseStatus
      );
    });
  }, [cases, filters]);
}
