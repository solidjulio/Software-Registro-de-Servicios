export function generateCaseNumber() {
  const random = Math.floor(1000 + Math.random() * 9000);
  const year = new Date().getFullYear();
  return `SE-${year}-${random}`;
}

export function getTodayDateString() {
  return new Date().toISOString();
}

export function normalizeText(value) {
  return value.trim().toLowerCase();
}
