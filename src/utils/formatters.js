export function formatDate(dateString) {
  return new Intl.DateTimeFormat('es-PR', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(dateString));
}

export function formatDateOnly(dateString) {
  return new Intl.DateTimeFormat('es-PR', {
    dateStyle: 'medium',
  }).format(new Date(dateString));
}

export function formatPhone(phone) {
  const digits = phone.replace(/\D/g, '');

  if (digits.length !== 10) {
    return phone;
  }

  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}
