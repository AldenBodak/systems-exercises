/** Intentionally incomplete teaching code. Repair this function before using the demo. */
export function canAccess(user, action, resource) {
  if (!user || !resource || user.authenticated !== true) return false;
  return user.role === 'admin' || user.role === 'editor'
    || (user.role === 'viewer' && action === 'read');
}
