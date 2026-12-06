/** Original fictional fixtures. No accounts, documents, or permissions are changed. */
export const people = [ { id: 'rin', name: 'Rin' }, { id: 'milo', name: 'Milo' } ];
export const roles = ['viewer', 'editor', 'admin'];
export const actions = ['read', 'edit', 'delete', 'export'];
export const resources = [
  { id: 'repair-list', title: 'Repair list', ownerId: 'rin', workspaceId: 'studio', workspace: 'Studio' },
  { id: 'supply-list', title: 'Supply list', ownerId: 'milo', workspaceId: 'studio', workspace: 'Studio' },
  { id: 'seed-plan', title: 'Seed plan', ownerId: 'rin', workspaceId: 'garden', workspace: 'Garden' },
];
export const defaults = { userId: 'rin', role: 'editor', resourceId: 'supply-list', action: 'edit', signedIn: true, member: true };
export const samples = [
  { id: 'own-note', label: 'Edit your own note', settings: { ...defaults, resourceId: 'repair-list' } },
  { id: 'other-note', label: 'Edit a teammate’s note', settings: { ...defaults } },
  { id: 'outside', label: 'Admin in another workspace', settings: { ...defaults, role: 'admin', resourceId: 'seed-plan' } },
  { id: 'new-action', label: 'Try an unlisted action', settings: { ...defaults, role: 'admin', action: 'export' } },
];

/** @param {{userId?: string, role?: string, resourceId?: string, action?: string, signedIn?: boolean, member?: boolean}} settings */
export function makeRequest(settings = defaults) {
  const options = { ...defaults, ...settings };
  const person = people.find(person => person.id === options.userId);
  const resource = resources.find(resource => resource.id === options.resourceId);
  return {
    user: { id: person?.id, authenticated: options.signedIn === true, workspaceId: options.member === true ? 'studio' : null, role: options.role },
    action: options.action,
    resource: resource ? { ...resource } : undefined,
    personName: person?.name ?? 'Unknown person',
  };
}
