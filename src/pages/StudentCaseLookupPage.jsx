import { useEffect, useMemo, useState } from 'react';
import EmptyState from '../components/common/EmptyState';
import InputField from '../components/common/InputField';
import SelectField from '../components/common/SelectField';
import Button from '../components/common/Button';
import PageIntro from '../components/common/PageIntro';
import StatusBadge from '../components/common/StatusBadge';
import { formatDate } from '../utils/formatters';
import { lookupStudentCase } from '../services/requestService';
import { validateStudentCaseLookup } from '../utils/validators';
import { academicPrograms } from '../utils/constants';

const initialValues = {
  firstName: '',
  lastName: '',
  caseNumber: '',
  studentNumber: '',
  email: '',
  academicProgram: '',
};

function StudentCaseLookupPage() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [lookupError, setLookupError] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [caseFilter, setCaseFilter] = useState('active');
  const [selectedCaseNumber, setSelectedCaseNumber] = useState('');

  // El portal puede devolver multiples expedientes del mismo estudiante.
  // Por eso se filtran por estado y luego se permite elegir uno en particular.
  const filteredResults = useMemo(() => {
    return results.filter((item) =>
      caseFilter === 'active' ? item.status !== 'Cerrado' : item.status === 'Cerrado',
    );
  }, [results, caseFilter]);

  const selectedResult = useMemo(() => {
    if (filteredResults.length === 0) {
      return null;
    }

    return (
      filteredResults.find((item) => item.caseNumber === selectedCaseNumber) || filteredResults[0]
    );
  }, [filteredResults, selectedCaseNumber]);

  useEffect(() => {
    if (filteredResults.length === 0) {
      setSelectedCaseNumber('');
      return;
    }

    if (!filteredResults.some((item) => item.caseNumber === selectedCaseNumber)) {
      setSelectedCaseNumber(filteredResults[0].caseNumber);
    }
  }, [filteredResults, selectedCaseNumber]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((currentValues) => ({ ...currentValues, [name]: value }));
    setErrors((currentErrors) => ({ ...currentErrors, [name]: '' }));
    setLookupError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateStudentCaseLookup(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setLookupError('');

    try {
      const caseData = await lookupStudentCase(values);

      if (caseData.length === 0) {
        setResults([]);
        setSelectedCaseNumber('');
        setLookupError(
          'No se encontraron solicitudes con la informacion provista. Verifica nombre, apellido, numero de estudiante, correo y programa de estudio. Si conoces el numero de caso, puedes usarlo para precisar la busqueda.',
        );
        return;
      }

      setResults(caseData);
      setCaseFilter('active');
    } catch (error) {
      setResults([]);
      setSelectedCaseNumber('');
      setLookupError(error.message || 'No se pudo consultar el estado del caso.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell grid gap-8 pb-12 pt-4 lg:pb-16">
      <section className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-panel sm:p-8">
        <PageIntro
          eyebrow="Consulta estudiantil"
          title="Verifica el estado de tu solicitud"
          description="Consulta tus solicitudes con los mismos datos utilizados al registrar el caso. El numero de caso es opcional y solo sirve para refinar la busqueda."
        />
      </section>

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <section className="panel p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="grid gap-5">
            <InputField
              label="Nombre"
              name="firstName"
              placeholder="Ej. Ana"
              value={values.firstName}
              onChange={handleChange}
              error={errors.firstName}
            />
            <InputField
              label="Apellido"
              name="lastName"
              placeholder="Ej. Perez"
              value={values.lastName}
              onChange={handleChange}
              error={errors.lastName}
            />
            <InputField
              label="Numero de caso opcional"
              name="caseNumber"
              type="text"
              placeholder="Ej. SE-2026-4102"
              value={values.caseNumber}
              onChange={handleChange}
              error={errors.caseNumber}
            />
            <InputField
              label="Numero de estudiante"
              name="studentNumber"
              placeholder="Ej. 202312345"
              value={values.studentNumber}
              onChange={handleChange}
              error={errors.studentNumber}
            />
            <InputField
              label="Correo electronico"
              name="email"
              type="email"
              placeholder="nombre@correo.com"
              value={values.email}
              onChange={handleChange}
              error={errors.email}
            />
            <SelectField
              label="Programa de estudio"
              name="academicProgram"
              options={academicPrograms}
              value={values.academicProgram}
              onChange={handleChange}
              error={errors.academicProgram}
            />

            {lookupError ? (
              <div className="rounded-3xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {lookupError}
              </div>
            ) : null}

            <Button type="submit" disabled={loading}>
              {loading ? 'Consultando estado...' : 'Consultar solicitud'}
            </Button>
          </form>
        </section>

        <section>
          {results.length === 0 ? (
            <EmptyState
              title="Sin consulta activa"
              description="Cuando la informacion coincida con una o mas solicitudes registradas, aqui veras el estado actual y cualquier mensaje disponible para el estudiante."
            />
          ) : filteredResults.length === 0 ? (
            <EmptyState
              title={`No hay casos ${caseFilter === 'active' ? 'activos' : 'cerrados'}`}
              description={`La consulta encontro solicitudes, pero ninguna pertenece al filtro ${caseFilter === 'active' ? 'Activos' : 'Cerrados'}.`}
            />
          ) : (
            <div className="grid gap-6">
              <div className="panel p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-500">
                      Solicitudes encontradas
                    </p>
                    <p className="mt-2 text-sm leading-6 text-ink-600">
                      Selecciona el expediente que deseas revisar. Los casos activos se muestran por
                      defecto.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 rounded-full border border-black/10 bg-slate-50 p-1">
                    <button
                      type="button"
                      className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                        caseFilter === 'active'
                          ? 'bg-ink-900 text-white'
                          : 'text-ink-700 hover:bg-white'
                      }`}
                      onClick={() => setCaseFilter('active')}
                    >
                      Activos
                    </button>
                    <button
                      type="button"
                      className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                        caseFilter === 'closed'
                          ? 'bg-ink-900 text-white'
                          : 'text-ink-700 hover:bg-white'
                      }`}
                      onClick={() => setCaseFilter('closed')}
                    >
                      Cerrados
                    </button>
                  </div>
                </div>

                <div className="mt-5 grid gap-3">
                  {filteredResults.map((item) => (
                    <button
                      key={item.caseNumber}
                      type="button"
                      onClick={() => setSelectedCaseNumber(item.caseNumber)}
                      className={`rounded-[1.5rem] border px-4 py-4 text-left transition ${
                        selectedResult?.caseNumber === item.caseNumber
                          ? 'border-ink-900 bg-ink-900 text-white'
                          : 'border-black/10 bg-white hover:border-sun-300 hover:bg-sun-50'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold">{item.caseNumber}</p>
                          <p
                            className={`mt-1 text-sm ${
                              selectedResult?.caseNumber === item.caseNumber
                                ? 'text-white/75'
                                : 'text-ink-600'
                            }`}
                          >
                            {item.serviceType}
                          </p>
                        </div>
                        <StatusBadge status={item.status} />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {selectedResult ? (
                <div className="grid gap-4">
                  <div className="panel p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-500">
                          Resultado de consulta
                        </p>
                        <h2 className="mt-3 text-2xl font-semibold text-ink-900">
                          {selectedResult.caseNumber}
                        </h2>
                        <p className="mt-2 text-sm leading-6 text-ink-600">
                          {selectedResult.studentName}
                        </p>
                      </div>
                      <StatusBadge status={selectedResult.status} />
                    </div>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div>
                        <p className="text-xs uppercase tracking-[0.18em] text-ink-400">
                          Fecha de registro
                        </p>
                        <p className="mt-1 text-sm font-medium text-ink-900">
                          {formatDate(selectedResult.createdAt)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.18em] text-ink-400">
                          Ultima actualizacion
                        </p>
                        <p className="mt-1 text-sm font-medium text-ink-900">
                          {formatDate(selectedResult.updatedAt)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.18em] text-ink-400">Servicio</p>
                        <p className="mt-1 text-sm font-medium text-ink-900">
                          {selectedResult.serviceType}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.18em] text-ink-400">
                          Curso relacionado
                        </p>
                        <p className="mt-1 text-sm font-medium text-ink-900">
                          {selectedResult.relatedCourse || 'No especificado'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="panel p-6">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-500">
                      Mensaje del departamento
                    </p>
                    <p className="mt-4 text-sm leading-7 text-ink-700">
                      {selectedResult.publicMessage ||
                        'Todavia no hay un mensaje adicional publicado para esta solicitud. Puedes volver a consultar mas adelante.'}
                    </p>
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default StudentCaseLookupPage;
