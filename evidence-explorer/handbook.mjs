/** Original, fictional fixtures. Claims are hand-labeled, not inferred by a model. */
export const questions = [
  { id: 'booking', text: 'How far ahead should I reserve the workshop room?', terms: ['reserve', 'workshop', 'room'] },
  { id: 'cancellation', text: 'How do I cancel a reservation?', terms: ['cancel', 'reservation'] },
  { id: 'laptop', text: 'Can I borrow a laptop?', terms: ['borrow', 'laptop'] },
];

export const passages = [
  { id: 'P01', title: 'Workshop handbook', section: 'Booking the room',
    text: 'To reserve the workshop room, submit the booking form at least 48 hours ahead.',
    claims: [{ questionId: 'booking', value: 'Submit the booking form at least 48 hours ahead.' }] },
  { id: 'P02', title: 'Workshop handbook', section: 'Inside the room',
    text: 'The workshop room has twelve seats and a whiteboard. Check the noticeboard for club news.',
    claims: [] },
  { id: 'P03', title: 'Workshop handbook', section: 'Changing plans',
    text: 'To cancel a reservation, use the link in your booking email. Cancel before the start time so someone else can use the room.',
    claims: [{ questionId: 'cancellation', value: 'Use the cancellation link in your booking email.' }] },
  { id: 'P04', title: 'Visitor guide', section: 'Power and cables',
    text: 'If your laptop needs power, use the sockets beside the workshop room door. We keep cables at the desk.',
    claims: [] },
  { id: 'P05', title: 'Visitor guide', section: 'Planning a session',
    text: 'Submit the booking form for your workshop room at least 48 hours ahead. Include the name of your group.',
    claims: [{ questionId: 'booking', value: 'Submit the booking form at least 48 hours ahead.' }] },
  { id: 'P06', title: 'Visitor guide', section: 'What is included',
    text: 'A reservation includes use of the whiteboard. Put the markers back when you leave.',
    claims: [] },
  { id: 'P07', title: 'Event desk notes', section: 'Booking the room',
    text: 'To reserve the workshop room, submit the booking form at least 24 hours ahead.',
    claims: [{ questionId: 'booking', value: 'Submit the booking form at least 24 hours ahead.' }] },
  { id: 'P08', title: 'Event desk notes', section: 'Changing plans',
    text: 'To cancel a reservation, visit the event desk in person. Email links cannot cancel a reservation.',
    claims: [{ questionId: 'cancellation', value: 'Visit the event desk in person to cancel.' }] },
];

export const scenarios = [
  { id: 'complete', label: 'Handbook and visitor guide', description: 'Search the six passages in the handbook and visitor guide.' },
  { id: 'conflict', label: 'Add conflicting desk notes', description: 'Two extra passages disagree with the handbook. Neither source is marked as more authoritative.' },
  { id: 'missing', label: 'Remove the answer passages', description: 'Remove every passage labeled as answering this question. Related words can still appear.' },
];

export const statusLabels = {
  supported: 'Supported by selected passages',
  conflict: 'Selected passages disagree',
  missing: 'Not enough evidence',
};

export const statusNotes = {
  supported: 'The selected passages with an answer agree. Follow each citation to check its wording.',
  conflict: 'These passages give different answers. This demo cannot choose which source is right.',
  missing: 'The selected passages do not answer this question. A related word is not enough to support an answer.',
};
