const build = { tier: 'build', matched: true };
const deep = { tier: 'deep', matched: true };
const noBuild = { tier: 'build', matched: false };
const noDeep = { tier: 'deep', matched: false };
export const cases = [
  { name: 'empty signals select Quick', input: [], expected: 'quick' },
  { name: 'a Build signal selects Build', input: [build], expected: 'build' },
  { name: 'a Deep signal selects Deep', input: [deep], expected: 'deep' },
  { name: 'unmatched signals do not upgrade the route', input: [noBuild, noDeep], expected: 'quick' },
  { name: 'Deep wins when Build comes first', input: [build, deep], expected: 'deep' },
  { name: 'Deep also wins when it comes first', input: [deep, build], expected: 'deep' },
  { name: 'an unmatched Deep rule does not beat Build', input: [build, noDeep], expected: 'build' },
  { name: 'an unmatched Build rule does not hide Deep', input: [noBuild, deep], expected: 'deep' },
  { name: 'several Build matches cannot outvote Deep', input: [build, build, deep], expected: 'deep' },
  { name: 'unmatched lower rules leave Deep unchanged', input: [deep, noBuild, noBuild], expected: 'deep' },
  { name: 'repeating a Build match does not make it Deep', input: [build, build], expected: 'build' },
  { name: 'look past unmatched and lower-tier rules', input: [noDeep, build, noBuild, deep], expected: 'deep' },
];
