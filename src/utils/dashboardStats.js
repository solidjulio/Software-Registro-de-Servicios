function formatCount(value, singularLabel, pluralLabel) {
  return `${value} ${value === 1 ? singularLabel : pluralLabel}`;
}

function formatDays(value) {
  if (!Number.isFinite(value) || value <= 0) {
    return '0 dias';
  }

  const rounded = Math.round(value * 10) / 10;
  return `${rounded} ${rounded === 1 ? 'dia' : 'dias'}`;
}

export function buildDashboardStats(cases) {
  const activeCases = cases.filter((item) => item.status !== 'Cerrado').length;
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const closedThisMonth = cases.filter((item) => {
    if (item.status !== 'Cerrado') {
      return false;
    }

    const updatedAt = new Date(item.updatedAt);
    return updatedAt.getMonth() === currentMonth && updatedAt.getFullYear() === currentYear;
  }).length;

  const processedCases = cases.filter((item) => item.updatedAt && item.createdAt);
  const averageResolutionDays =
    processedCases.length === 0
      ? 0
      : processedCases.reduce((accumulator, item) => {
          const createdAt = new Date(item.createdAt).getTime();
          const updatedAt = new Date(item.updatedAt).getTime();
          const days = Math.max(0, (updatedAt - createdAt) / (1000 * 60 * 60 * 24));
          return accumulator + days;
        }, 0) / processedCases.length;

  return [
    {
      label: 'Casos activos',
      value: String(activeCases),
      caption: formatCount(cases.length, 'caso total registrado', 'casos totales registrados'),
    },
    {
      label: 'Tiempo promedio de gestion',
      value: formatDays(averageResolutionDays),
      caption: formatCount(processedCases.length, 'caso con actividad', 'casos con actividad'),
    },
    {
      label: 'Casos cerrados este mes',
      value: String(closedThisMonth),
      caption: formatCount(
        cases.filter((item) => item.status === 'Cerrado').length,
        'caso cerrado historico',
        'casos cerrados historicos',
      ),
    },
  ];
}
