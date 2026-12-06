import { hasStoryShape } from './graph-shape.mjs';

// Broken starter: an existing opening scene does not establish that the rest works.
export function validateStory(story) {
  const shapeValid = hasStoryShape(story);
  const startExists = shapeValid && story.nodes.some(node => node.id === story.start);
  return { shapeValid, startExists, ready: startExists, brokenLinks: [],
    reachableIds: startExists ? story.nodes.map(node => node.id) : [],
    unreachableIds: [], unreachableEndingIds: [], strandedIds: [] };
}
