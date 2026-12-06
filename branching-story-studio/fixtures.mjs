// Original story and scenarios. Every call returns an independent editable graph.
export const presets = [
  { id: 'original', label: 'Original story' },
  { id: 'missing', label: 'Broken choice' },
  { id: 'hidden', label: 'Hidden ending' },
  { id: 'loop', label: 'Loop with an exit' },
  { id: 'trapped', label: 'Loop with no exit' },
];

export function makeStory(preset = 'original') {
  const story = { start: 'quay', nodes: [
    { id: 'quay', title: 'The quiet quay', ending: false,
      text: 'The harbor celebration starts at dusk. You have one unlit lantern and just enough time to find it a home.',
      choices: [{ id: 'workshop', label: 'Ask at the workshop', to: 'workshop' }, { id: 'lookout', label: 'Climb to the lookout', to: 'lookout' }] },
    { id: 'workshop', title: 'The open workshop', ending: false,
      text: 'A maker lights the lantern. Through the window, you see an empty roof rail and a garden gate waiting for visitors.',
      choices: [{ id: 'roof', label: 'Carry it to the roof', to: 'roof' }, { id: 'garden', label: 'Carry it to the garden', to: 'garden' }] },
    { id: 'lookout', title: 'Above the water', ending: false,
      text: 'A ferry is coming home. Below you, the workshop door is still open. Either path could use a little light.',
      choices: [{ id: 'ferry', label: 'Meet the ferry', to: 'ferry' }, { id: 'workshop', label: 'Visit the workshop', to: 'workshop' }] },
    { id: 'roof', title: 'A light above the town', ending: true,
      text: 'You hang the lantern above the roof rail. One by one, neighbors lift their lights to meet it. The celebration has begun.', choices: [] },
    { id: 'garden', title: 'A welcome at the gate', ending: true,
      text: 'The garden gate glows. The first visitors find their way inside, carrying a basket of warm bread and a story of their own.', choices: [] },
    { id: 'ferry', title: 'A welcome from the shore', ending: true,
      text: 'A deckhand lights your lantern. You hold it at the landing while the ferry arrives, and a dozen small lights answer from the deck.', choices: [] },
  ] };
  if (preset === 'missing') story.nodes[1].choices[1].to = 'lost-scene';
  if (preset === 'hidden') story.nodes[1].choices[1].to = 'roof';
  if (preset === 'loop') story.nodes[2].choices[1].to = 'quay';
  if (preset === 'trapped') for (const choice of story.nodes[2].choices) choice.to = 'lookout';
  return story;
}
