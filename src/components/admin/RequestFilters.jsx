import Button from '../common/Button';
import InputField from '../common/InputField';
import SelectField from '../common/SelectField';
import { academicPrograms, serviceOptions, statusOptions } from '../../utils/constants';

function RequestFilters({ filters, onChange, onReset }) {
  return (
    <div className="panel p-5">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-ink-900">Filtros de busqueda</h2>
          <p className="mt-1 text-sm text-ink-500">Reduce la lista por perfil, servicio y fecha.</p>
        </div>
        <Button variant="secondary" onClick={onReset}>
          Limpiar
        </Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-4">
        <InputField
          label="Nombre del estudiante"
          name="studentName"
          value={filters.studentName}
          onChange={onChange}
          placeholder="Ej. Laura"
        />
        <InputField
          label="Numero de estudiante"
          name="studentNumber"
          value={filters.studentNumber}
          onChange={onChange}
          placeholder="Ej. 202312345"
        />
        <SelectField
          label="Programa academico"
          name="academicProgram"
          options={academicPrograms}
          value={filters.academicProgram}
          onChange={onChange}
        />
        <SelectField
          label="Tipo de servicio"
          name="serviceType"
          options={serviceOptions}
          value={filters.serviceType}
          onChange={onChange}
        />
        <InputField
          label="Curso relacionado"
          name="relatedCourse"
          value={filters.relatedCourse}
          onChange={onChange}
          placeholder="Ej. BIOL 4995"
        />
        <InputField
          label="Fecha de registro"
          name="registrationDate"
          type="date"
          value={filters.registrationDate}
          onChange={onChange}
        />
        <SelectField
          label="Estado del caso"
          name="caseStatus"
          options={statusOptions}
          value={filters.caseStatus}
          onChange={onChange}
        />
      </div>
    </div>
  );
}

export default RequestFilters;
