import { useState } from 'react';
import Button from '../common/Button';
import InputField from '../common/InputField';
import SelectField from '../common/SelectField';
import TextAreaField from '../common/TextAreaField';
import { academicPrograms, serviceOptions } from '../../utils/constants';
import { validateStudentRequest } from '../../utils/validators';
import { createStudentRequest } from '../../services/requestService';

const initialValues = {
  nombre: '',
  apellidos: '',
  numero_estudiante: '',
  programa_estudio: '',
  correo_electronico: '',
  telefono: '',
  tipo_servicio: '',
  curso_relacionado: '',
  descripcion_asunto: '',
};

function ServiceRequestForm({ onSuccess }) {
  const [formValues, setFormValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((currentValues) => ({ ...currentValues, [name]: value }));
    setErrors((currentErrors) => ({ ...currentErrors, [name]: '' }));
    setSubmitError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validateStudentRequest(formValues);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const submission = await createStudentRequest(formValues);
      onSuccess(submission);
      setFormValues(initialValues);
      setErrors({});
      setSubmitError('');
    } catch (error) {
      setSubmitError(error.message || 'No se pudo registrar la solicitud.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="panel px-5 py-6 sm:px-8 sm:py-8">
      <div className="mb-8 flex flex-col gap-3">
        <span className="inline-flex w-fit rounded-full bg-sun-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-ink-900">
          Registro estudiantil
        </span>
        <h2 className="text-2xl font-semibold text-ink-900">Completa tu solicitud</h2>
        <p className="text-sm leading-6 text-ink-600">
          Los campos marcados son necesarios para registrar correctamente tu caso y facilitar el
          seguimiento administrativo.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <InputField
          label="Nombre"
          name="nombre"
          placeholder="Ej. Ana"
          value={formValues.nombre}
          onChange={handleChange}
          error={errors.nombre}
        />
        <InputField
          label="Apellidos"
          name="apellidos"
          placeholder="Ej. Perez Rivera"
          value={formValues.apellidos}
          onChange={handleChange}
          error={errors.apellidos}
        />
        <InputField
          label="Numero de estudiante"
          name="numero_estudiante"
          placeholder="Ej. 202412345"
          value={formValues.numero_estudiante}
          onChange={handleChange}
          error={errors.numero_estudiante}
        />
        <SelectField
          label="Programa de estudio"
          name="programa_estudio"
          options={academicPrograms}
          value={formValues.programa_estudio}
          onChange={handleChange}
          error={errors.programa_estudio}
        />
        <InputField
          label="Correo electronico"
          name="correo_electronico"
          type="email"
          placeholder="nombre@upr.edu"
          value={formValues.correo_electronico}
          onChange={handleChange}
          error={errors.correo_electronico}
        />
        <InputField
          label="Telefono"
          name="telefono"
          type="tel"
          placeholder="7875551234"
          value={formValues.telefono}
          onChange={handleChange}
          error={errors.telefono}
        />
        <SelectField
          label="Tipo de servicio"
          name="tipo_servicio"
          options={serviceOptions}
          value={formValues.tipo_servicio}
          onChange={handleChange}
          error={errors.tipo_servicio}
          className="sm:col-span-2"
        />
        <InputField
          label="Curso relacionado"
          name="curso_relacionado"
          placeholder="Ej. CISO 3121"
          value={formValues.curso_relacionado}
          onChange={handleChange}
          error={errors.curso_relacionado}
          className="sm:col-span-2"
        />
        <div className="sm:col-span-2">
          <TextAreaField
            label="Descripcion del asunto"
            name="descripcion_asunto"
            placeholder="Describe tu situacion, solicitud o inquietud."
            value={formValues.descripcion_asunto}
            onChange={handleChange}
            error={errors.descripcion_asunto}
          />
        </div>
      </div>

      {submitError ? (
        <div className="mt-6 rounded-3xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {submitError}
        </div>
      ) : null}

      <div className="mt-8 flex flex-col gap-3 border-t border-ink-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-6 text-ink-500">
          Este flujo ya puede registrar solicitudes en Supabase cuando el proyecto esta configurado.
        </p>
        <Button type="submit" className="sm:min-w-52" disabled={isSubmitting}>
          {isSubmitting ? 'Registrando solicitud...' : 'Enviar solicitud'}
        </Button>
      </div>
    </form>
  );
}

export default ServiceRequestForm;
