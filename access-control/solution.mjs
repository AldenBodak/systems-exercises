/** Original teaching policy for a fictional notes app. Inputs represent trusted records. */
const present = value => typeof value === 'string' && value.trim().length > 0;

/**
 * @param {{id?: string, authenticated?: boolean, workspaceId?: string | null, role?: string} | null | undefined} user
 * @param {string} action
 * @param {{id?: string, ownerId?: string, workspaceId?: string} | null | undefined} resource
 */
export function evaluateAccess(user, action, resource) {
  const rules = [
    { id: 'identity', title: 'A signed-in person',
      pass: () => user?.authenticated === true && present(user?.id),
      yes: 'The request has a signed-in person with an ID.',
      no: 'Deny: this request has no valid signed-in person.' },
    { id: 'resource', title: 'A known note',
      pass: () => present(resource?.id) && present(resource?.ownerId) && present(resource?.workspaceId),
      yes: 'The note has an ID, an owner, and a workspace.',
      no: 'Deny: the note is missing information needed for the check.' },
    { id: 'workspace', title: 'The same workspace',
      pass: () => present(user?.workspaceId) && user?.workspaceId === resource?.workspaceId,
      yes: 'The person belongs to the workspace containing this note.',
      no: 'Deny: the person does not belong to this note’s workspace. Ownership and admin status do not bypass this check.' },
    { id: 'action', title: 'A supported action',
      pass: () => ['read', 'edit', 'delete'].includes(action),
      yes: 'This policy recognizes the requested action.',
      no: 'Deny: this action has no permission rule.' },
    { id: 'role', title: 'A known role',
      pass: () => ['viewer', 'editor', 'admin'].includes(user?.role ?? ''),
      yes: 'The person has one of the three supported roles.',
      no: 'Deny: this role has no permission rule.' },
    { id: 'grant', title: 'A rule that grants access',
      pass: () => action === 'read' || user?.role === 'admin'
        || (action === 'edit' && user?.role === 'editor' && user?.id === resource?.ownerId),
      yes: 'Allow: a permission rule grants this action after all earlier checks pass.',
      no: 'Deny: this role and ownership do not grant the requested action.' },
  ];
  let stopped = false;
  let reason = '';
  let code = 'allowed';
  const checks = rules.map(rule => {
    if (stopped) return { id: rule.id, title: rule.title, status: 'skipped', detail: 'Not checked. An earlier check denied the request.' };
    const passed = rule.pass();
    const detail = passed ? rule.yes : rule.no;
    if (!passed) { stopped = true; reason = detail; code = rule.id; }
    return { id: rule.id, title: rule.title, status: passed ? 'passed' : 'failed', detail };
  });
  return { allowed: !stopped, code, reason: reason || rules[5].yes, checks };
}

/** The boolean decision used by the coding exercise. */
export function canAccess(user, action, resource) {
  return evaluateAccess(user, action, resource).allowed;
}
