import { validateStory } from './validate-story.mjs';
import { makeStory } from './fixtures.mjs';
for (const preset of ['original', 'missing', 'hidden', 'loop', 'trapped']) {
  const result = validateStory(makeStory(preset));
  console.log(`${preset}: ${result.ready ? 'ready' : 'needs review'}`);
}
