# Build a permission check for a shared notes app

An original exercise for the Who gets access? demo in Alden Bodak's Lab.
The people, notes, and rules are made up for teaching.

Tested with Node 22.23.4. There are no dependencies, accounts, keys, or network calls.

## Your task

Repair `canAccess(user, action, resource)` in `can-access.mjs`. Return a boolean
without modifying the inputs. The starter is intentionally incomplete.

The records represent data a real server would obtain from trusted sources:

```js
const user = { id: 'rin', authenticated: true, workspaceId: 'studio', role: 'editor' };
const resource = { id: 'repair-list', ownerId: 'rin', workspaceId: 'studio' };
canAccess(user, 'edit', resource); // true
```

Apply these rules in order:

1. Require `authenticated === true` and a nonempty string person ID.
2. Require nonempty string note ID, owner ID, and workspace ID.
3. Require a nonempty string membership workspace ID matching the note's workspace.
4. Accept only `read`, `edit`, and `delete` actions, and `viewer`, `editor`, and `admin` roles.
5. All three roles can read any note in their workspace. Editors can also edit their
   own notes. Admins can edit or delete any note in their workspace.
6. Deny everything else, including export. Ownership never overrides the earlier checks.

Whitespace-only strings count as empty. IDs are exact matches. Missing records deny access.
This model has one membership per request, no public notes, and no sharing exceptions.

## Run the exercise

```sh
node --test access.test.mjs
# Repair can-access.mjs, then run the tests again.
node demo.mjs
```

Eight of the 20 tests fail before the repair. All 20 should pass afterward.
The repaired demo prints allowed, denied, denied, denied for the four named samples.

On GitHub, the reference files are on the `solutions` branch of github.com/AldenBodak/systems-exercises.

`solution.mjs` is the Lab policy snapshot. Its `evaluateAccess` function also produces
the demo's decision steps. Your boolean function does not need to produce those steps.
Run its reference tests with `node --test solution.test.mjs`.

## Where the check belongs

This exercise decides a policy. It doesn't authenticate anyone or protect a server.
A deployed service verifies identity, loads membership and note records itself, and
runs the check on every request before returning data or making a change. Never trust
a role or owner ID sent by the browser, and never deploy this starter as a guard.

For further reading, see OWASP's Authorization Cheat Sheet:
https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
