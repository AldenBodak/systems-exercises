import { runSearch } from './retrieval.mjs';
for (const scenario of ['complete', 'conflict', 'missing']) {
  const result = runSearch({ scenario });
  console.log(`${scenario}: ${result.answer.status}`);
  for (const claim of result.answer.claims) console.log(`  ${claim.text} [${claim.citationIds.join(', ')}]`);
}
console.log(`laptop: ${runSearch({ questionId: 'laptop' }).answer.status}`);
