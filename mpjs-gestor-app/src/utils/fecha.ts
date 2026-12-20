const pad2 = (n: number): string => n.toString().padStart(2, '0');

/**
 * Devuelve la clave de fecha en hora local con formato 'YYYY-MM-DD'.
 * Evita los desfasajes de día provocados por `toISOString()` (UTC).
 */
export function toLocalDateKey(date: Date = new Date()): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

/**
 * Convierte un timestamp ISO (o una fecha 'YYYY-MM-DD') a su clave local 'YYYY-MM-DD'.
 */
export function getLocalDateKeyFromISO(value: string): string {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value.slice(0, 10);
  return toLocalDateKey(parsed);
}

export function formatFechaLarga(date: Date): string {
  return date.toLocaleDateString('es-AR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

export function formatHora(value: string | Date): string {
  const date = typeof value === 'string' ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleTimeString('es-AR', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatFechaCorta(fechaKey: string): string {
  const [year, month, day] = fechaKey.split('-');
  if (!year || !month || !day) return fechaKey;
  return `${day}/${month}/${year}`;
}

/**
 * Parsea texto numérico aceptando coma o punto como separador decimal.
 */
export function parseNumeroDecimal(texto: string): number {
  const normalizado = texto.trim().replace(',', '.');
  if (!normalizado) return NaN;
  return Number(normalizado);
}
