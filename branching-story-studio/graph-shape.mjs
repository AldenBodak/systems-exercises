/** Teaching limits for an ordinary JSON-like story, not a general game format. */
export function hasStoryShape(story) {
  if (!story || typeof story !== 'object' || typeof story.start !== 'string' || !story.start ||
      !Array.isArray(story.nodes) || story.nodes.length < 1 || story.nodes.length > 24) return false;
  const ids = new Set();
  for (const node of story.nodes) {
    if (!node || typeof node.id !== 'string' || !node.id || ids.has(node.id) ||
        typeof node.ending !== 'boolean' || !Array.isArray(node.choices) || node.choices.length > 4 ||
        node.ending !== (node.choices.length === 0)) return false;
    ids.add(node.id);
    const choices = new Set();
    for (const choice of node.choices) {
      if (!choice || typeof choice.id !== 'string' || !choice.id || choices.has(choice.id) ||
          typeof choice.to !== 'string' || !choice.to) return false;
      choices.add(choice.id);
    }
  }
  return true;
}
