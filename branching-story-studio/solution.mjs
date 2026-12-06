import { hasStoryShape } from './graph-shape.mjs';

/** Check links and reachability without changing the story. Arrays follow node order. */
export function validateStory(story) {
  /** @type {{ shapeValid: boolean, startExists: boolean, ready: boolean, brokenLinks: { from: string, choice: string, to: string }[], reachableIds: string[], unreachableIds: string[], unreachableEndingIds: string[], strandedIds: string[] }} */
  const result = { shapeValid: false, startExists: false, ready: false,
    brokenLinks: [], reachableIds: [], unreachableIds: [], unreachableEndingIds: [], strandedIds: [] };
  if (!hasStoryShape(story)) return result;
  result.shapeValid = true;
  const nodes = new Map(story.nodes.map(node => [node.id, node]));
  result.startExists = nodes.has(story.start);
  for (const node of story.nodes) for (const choice of node.choices) {
    if (!nodes.has(choice.to)) result.brokenLinks.push({ from: node.id, choice: choice.id, to: choice.to });
  }
  const seen = new Set();
  const pending = result.startExists ? [story.start] : [];
  while (pending.length) {
    const id = pending.pop();
    if (seen.has(id) || !nodes.has(id)) continue;
    seen.add(id);
    for (const choice of nodes.get(id).choices) pending.push(choice.to);
  }
  result.reachableIds = story.nodes.filter(node => seen.has(node.id)).map(node => node.id);
  result.unreachableIds = story.nodes.filter(node => !seen.has(node.id)).map(node => node.id);
  result.unreachableEndingIds = story.nodes.filter(node => node.ending && !seen.has(node.id)).map(node => node.id);

  // Work backward from endings. A cycle with an exit can still reach this set.
  const canFinish = new Set(story.nodes.filter(node => node.ending).map(node => node.id));
  let changed = true;
  while (changed) {
    changed = false;
    for (const node of story.nodes) {
      if (!canFinish.has(node.id) && node.choices.some(choice => canFinish.has(choice.to))) {
        canFinish.add(node.id); changed = true;
      }
    }
  }
  result.strandedIds = story.nodes.filter(node => seen.has(node.id) && !canFinish.has(node.id)).map(node => node.id);
  result.ready = result.startExists && result.brokenLinks.length === 0 &&
    result.unreachableIds.length === 0 && result.strandedIds.length === 0;
  return result;
}
