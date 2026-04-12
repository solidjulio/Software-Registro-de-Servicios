import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Button from '../components/common/Button';
import StatusBadge from '../components/common/StatusBadge';
import EmptyState from '../components/common/EmptyState';
import SelectField from '../components/common/SelectField';
import TextAreaField from '../components/common/TextAreaField';
import CaseInfoCard from '../components/admin/CaseInfoCard';
import InternalNotesPanel from '../components/admin/InternalNotesPanel';
import { getCaseById } from '../services/requestService';
import { statusOptions } from '../utils/constants';
import { formatDate, formatPhone } from '../utils/formatters';
import { addInternalNote, updateCasePublicMessage, updateCaseStatus } from '../services/requestService';
import { exportCaseSummary } from '../utils/exporters';

function AdminCaseDetailPage() {
  const { id } = useParams();
  const [caseItem, setCaseItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [publicMessageDraft, setPublicMessageDraft] = useState('');

  useEffect(() => {
    let isMounted = true;

    getCaseById(id)
      .then((data) => {
        if (!isMounted) {
          return;
        }

        setCaseItem(data);
        setPublicMessageDraft(data?.publicMessage || '');
        setError('');
      })
      .catch((loadError) => {
        if (!isMounted) {
          return;
        }

        setError(loadError.message || 'No se pudo cargar el caso.');
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleStatusChange = async (event) => {
    try {
      const updated = await updateCaseStatus(id, event.target.value);
      setCaseItem(updated);
      setError('');
    } catch (updateError) {
      setError(updateError.message || 'No se pudo actualizar el estado.');
    }
  };

  const handleAddNote = async (content) => {
    try {
      const updated = await addInternalNote(id, content);
      setCaseItem(updated);
      setError('');
    } catch (noteError) {
      setError(noteError.message || 'No se pudo guardar la nota.');
      throw noteError;
    }
  };

  const handleSavePublicMessage = async () => {
    try {
      // Este mensaje no es una nota interna: se expone en la consulta publica
      // cuando el estudiante revisa el estado de su solicitud.
      const updated = await updateCasePublicMessage(id, publicMessageDraft.trim());
      setCaseItem(updated);
      setError('');
    } catch (messageError) {
      setError(messageError.message || 'No se pudo guardar el mensaje para el estudiante.');
    }
  };

  if (loading) {
    return (
      <EmptyState
        title="Cargando detalle del caso"
        description="Preparando informacion completa del expediente seleccionado."
      />
    );
  }

  if (!caseItem) {
    return (
      <EmptyState
        title={error ? 'No se pudo abrir el caso' : 'Caso no encontrado'}
        description={
          error || 'El identificador solicitado no corresponde a ningun caso disponible.'
        }
      />
    );
  }

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link to="/admin/casos" className="text-sm font-semibold text-ink-700 hover:text-ink-900">
            Volver a casos
          </Link>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-semibold text-ink-900">{caseItem.caseNumber}</h1>
            <StatusBadge status={caseItem.status} />
          </div>
          <p className="mt-2 text-sm leading-6 text-ink-600">
            Registrado el {formatDate(caseItem.createdAt)}. Ultima actualizacion el{' '}
            {formatDate(caseItem.updatedAt)}.
          </p>
        </div>
        <Button variant="secondary" onClick={() => exportCaseSummary(caseItem)}>
          Exportar resumen
        </Button>
      </div>

      {error ? (
        <div className="rounded-3xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-700">
          {error}
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="grid gap-6">
          <CaseInfoCard title="Informacion del estudiante">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-ink-400">Nombre</p>
              <p className="mt-1 text-base font-medium text-ink-900">
                {caseItem.student.nombre} {caseItem.student.apellidos}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-ink-400">Numero de estudiante</p>
              <p className="mt-1 text-base font-medium text-ink-900">
                {caseItem.student.numero_estudiante}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-ink-400">Programa</p>
              <p className="mt-1 text-base font-medium text-ink-900">
                {caseItem.student.programa_estudio}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-ink-400">Correo</p>
              <p className="mt-1 text-base font-medium text-ink-900">
                {caseItem.student.correo_electronico}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-ink-400">Telefono</p>
              <p className="mt-1 text-base font-medium text-ink-900">
                {formatPhone(caseItem.student.telefono)}
              </p>
            </div>
          </CaseInfoCard>

          <CaseInfoCard title="Solicitud registrada">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-ink-400">Tipo de servicio</p>
              <p className="mt-1 text-base font-medium text-ink-900">{caseItem.tipo_servicio}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-ink-400">Curso relacionado</p>
              <p className="mt-1 text-base font-medium text-ink-900">
                {caseItem.curso_relacionado || 'No especificado'}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-ink-400">Descripcion</p>
              <p className="mt-1 text-base leading-7 text-ink-700">{caseItem.descripcion_asunto}</p>
            </div>
          </CaseInfoCard>
        </div>

        <div className="grid gap-6">
          <div className="panel p-6">
            <h3 className="text-lg font-semibold text-ink-900">Actualizar estado</h3>
            <p className="mt-1 text-sm text-ink-500">
              Usa esta accion para reflejar el progreso actual del caso.
            </p>

            <div className="mt-5">
              <SelectField
                label="Estado del caso"
                name="status"
                options={statusOptions}
                value={caseItem.status}
                onChange={handleStatusChange}
              />
            </div>
          </div>

          <InternalNotesPanel notes={caseItem.internalNotes} onAddNote={handleAddNote} />

          <div className="panel p-6">
            <h3 className="text-lg font-semibold text-ink-900">Mensaje visible al estudiante</h3>
            <p className="mt-1 text-sm text-ink-500">
              Este texto se muestra en la consulta pública del caso cuando el estudiante verifica su
              solicitud.
            </p>

            <div className="mt-5 grid gap-4">
              <TextAreaField
                label="Mensaje publicado"
                name="publicMessage"
                value={publicMessageDraft}
                onChange={(event) => setPublicMessageDraft(event.target.value)}
                placeholder="Ej. Su caso se encuentra en revision. Recibira seguimiento por correo."
              />
              <div className="flex justify-end">
                <Button onClick={handleSavePublicMessage}>Guardar mensaje</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminCaseDetailPage;
