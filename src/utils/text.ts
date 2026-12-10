/** Remove diacríticos e converte para minúsculas para buscas insensíveis a acento */
export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}
