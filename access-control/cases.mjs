const editor = { id: 'rin', authenticated: true, workspaceId: 'studio', role: 'editor' };
const own = { id: 'repair-list', ownerId: 'rin', workspaceId: 'studio' };
const other = { id: 'supply-list', ownerId: 'milo', workspaceId: 'studio' };
const outside = { id: 'seed-plan', ownerId: 'rin', workspaceId: 'garden' };
const viewer = { ...editor, role: 'viewer' };
const admin = { ...editor, role: 'admin' };
const example = (name, user, action, resource, expected) => ({ name, user, action, resource, expected });
export const cases = [
  example('viewer reads their own note', viewer, 'read', own, true),
  example('viewer reads a teammate’s note in the same workspace', viewer, 'read', other, true),
  example('ownership does not let a viewer edit', viewer, 'edit', own, false),
  example('editor edits their own note', editor, 'edit', own, true),
  example('editor cannot edit a teammate’s note', editor, 'edit', other, false),
  example('editor can read a teammate’s note', editor, 'read', other, true),
  example('editor cannot delete even their own note', editor, 'delete', own, false),
  example('admin edits another person’s note in the same workspace', admin, 'edit', other, true),
  example('admin deletes within their workspace', admin, 'delete', other, true),
  example('admin cannot cross a workspace boundary', admin, 'edit', outside, false),
  example('ownership does not bypass workspace membership', editor, 'edit', outside, false),
  example('signed-out requests are denied', { ...editor, authenticated: false }, 'edit', own, false),
  example('admin has no rule for export', admin, 'export', own, false),
  example('unknown roles are denied even for reading', { ...editor, role: 'moderator' }, 'read', own, false),
  example('missing person is denied', null, 'read', own, false),
  example('missing note is denied', admin, 'read', null, false),
  example('a role without membership is denied', { ...admin, workspaceId: null }, 'read', own, false),
  example('missing note owner is denied', admin, 'read', { id: 'incomplete', workspaceId: 'studio' }, false),
  example('missing person ID is denied', { ...admin, id: '' }, 'read', own, false),
  example('truthy text is not a verified sign-in flag', { ...admin, authenticated: 'true' }, 'read', own, false),
];
