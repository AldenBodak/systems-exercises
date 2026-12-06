const booking = { questionId: 'booking', value: 'Book 48 hours ahead.' };
const otherBooking = { questionId: 'booking', value: 'Book 24 hours ahead.' };
const cancellation = { questionId: 'cancellation', value: 'Use the email link.' };
const a = { id: 'A', claims: [booking] };
const b = { id: 'B', claims: [booking] };
const c = { id: 'C', claims: [otherBooking] };
const d = { id: 'D', claims: [cancellation] };
const empty = { id: 'E', claims: [] };
const missing = { status: 'missing', claims: [] };
const supported = (citationIds) => ({ status: 'supported', claims: [{ text: booking.value, citationIds }] });
export const cases = [
  { name: 'empty selection has no answer', questionId: 'booking', selected: [], expected: missing },
  { name: 'related words without a claim have no answer', questionId: 'booking', selected: [empty], expected: missing },
  { name: 'one supporting passage can answer', questionId: 'booking', selected: [a], expected: supported(['A']) },
  { name: 'a claim for another question is not support', questionId: 'booking', selected: [d], expected: missing },
  { name: 'an irrelevant first passage must not hide support', questionId: 'booking', selected: [empty, a], expected: supported(['A']) },
  { name: 'agreeing passages share one claim and keep both citations', questionId: 'booking', selected: [a, b], expected: supported(['A', 'B']) },
  { name: 'different answers remain separate and mark a conflict', questionId: 'booking', selected: [a, c], expected: { status: 'conflict', claims: [{ text: booking.value, citationIds: ['A'] }, { text: otherBooking.value, citationIds: ['C'] }] } },
  { name: 'unrelated passages never become citations', questionId: 'booking', selected: [a, d, empty], expected: supported(['A']) },
  { name: 'the question determines which claim is used', questionId: 'cancellation', selected: [a, d], expected: { status: 'supported', claims: [{ text: cancellation.value, citationIds: ['D'] }] } },
  { name: 'repeated passages do not repeat a citation', questionId: 'booking', selected: [a, a], expected: supported(['A']) },
  { name: 'a single passage can contain conflicting labels', questionId: 'booking', selected: [{ id: 'F', claims: [booking, otherBooking] }], expected: { status: 'conflict', claims: [{ text: booking.value, citationIds: ['F'] }, { text: otherBooking.value, citationIds: ['F'] }] } },
];
