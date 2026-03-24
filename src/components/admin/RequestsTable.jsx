import { Link } from 'react-router-dom';
import StatusBadge from '../common/StatusBadge';
import { formatDateOnly } from '../../utils/formatters';

function RequestsTable({ cases }) {
  return (
    <div className="panel overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-ink-100">
          <thead className="bg-sun-50">
            <tr>
              {['Caso', 'Estudiante', 'Programa', 'Servicio', 'Curso', 'Fecha', 'Estado', ''].map(
                (column) => (
                  <th
                    key={column}
                    className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-[0.16em] text-ink-500"
                  >
                    {column}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100 bg-white">
            {cases.map((item) => (
              <tr key={item.id} className="hover:bg-sun-50">
                <td className="px-5 py-4">
                  <p className="font-semibold text-ink-900">{item.caseNumber}</p>
                  <p className="text-sm text-ink-500">{item.priority} prioridad</p>
                </td>
                <td className="px-5 py-4">
                  <p className="font-medium text-ink-800">
                    {item.student.nombre} {item.student.apellidos}
                  </p>
                  <p className="text-sm text-ink-500">{item.student.numero_estudiante}</p>
                </td>
                <td className="px-5 py-4 text-sm text-ink-600">{item.student.programa_estudio}</td>
                <td className="px-5 py-4 text-sm text-ink-600">{item.tipo_servicio}</td>
                <td className="px-5 py-4 text-sm text-ink-600">{item.curso_relacionado || 'N/A'}</td>
                <td className="px-5 py-4 text-sm text-ink-600">{formatDateOnly(item.createdAt)}</td>
                <td className="px-5 py-4">
                  <StatusBadge status={item.status} />
                </td>
                <td className="px-5 py-4 text-right">
                  <Link
                    to={`/admin/casos/${item.id}`}
                    className="text-sm font-semibold text-brand-700 hover:text-brand-800"
                  >
                    Ver detalle
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RequestsTable;
