/** Intentionally incomplete: a familiar name can occur anywhere in an address. */
export function matchesDestination(value) {
  return typeof value === 'string' && value.includes('notes.harbor.example');
}
