import { useState } from 'react';
import EmptyState from '../components/common/EmptyState';
import PageIntro from '../components/common/PageIntro';
import RequestFilters from '../components/admin/RequestFilters';
import RequestsTable from '../components/admin/RequestsTable';
import { emptyFilters } from '../mock/cases';
import { useCases } from '../hooks/useCases';
import { useCaseFilters } from '../hooks/useCaseFilters';

function AdminCasesPage() {
  const { cases, loading, error } = useCases();
  const [filters, setFilters] = useState(emptyFilters);
  const filteredCases = useCaseFilters(cases, filters);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFilters((currentFilters) => ({ ...currentFilters, [name]: value }));
  };

  return (
    <div className="grid gap-6">
      <PageIntro
        eyebrow="Gestion de casos"
        title="Busqueda y seguimiento de solicitudes"
        description="Consulta los casos registrados, aplica filtros por estudiante o servicio y entra al detalle para actualizar estado y notas internas."
      />

      <RequestFilters
        filters={filters}
        onChange={handleChange}
        onReset={() => setFilters(emptyFilters)}
      />

      {loading ? (
        <EmptyState
          title="Cargando lista de casos"
          description="Obteniendo solicitudes del servicio local simulado."
        />
      ) : error ? (
        <EmptyState title="No se pudieron cargar los casos" description={error} />
      ) : filteredCases.length === 0 ? (
        <EmptyState
          title="No hay resultados con esos filtros"
          description="Ajusta los criterios de busqueda para encontrar casos relacionados."
        />
      ) : (
        <RequestsTable cases={filteredCases} />
      )}
    </div>
  );
}

export default AdminCasesPage;
