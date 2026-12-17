// Mock data shaped like the Figma table. Replace with an API call when one exists.
const NAMES = [
  'Stephanie Finan', 'Aoife Byrne', 'Ciara Walsh', 'Sean Murphy', 'Niamh Kelly',
  'Declan O’Brien', 'Grace Ryan', 'Liam Doyle', 'Orla McCarthy', 'Conor Nolan',
  'Sinead Brennan', 'Patrick Quinn', 'Roisin Daly', 'Eoin Fitzgerald', 'Mary Keane',
];
const ROLES = ['Nurse', 'Healthcare Assistant', 'Senior Nurse', 'Care Assistant'];
const STAGES = ['Compliance', 'Compliance', 'Compliance', 'Registration Outreach', 'Compliance', 'Compliance', 'IPV'];

export const candidates = Array.from({ length: 96 }, (_, i) => {
  const stage = STAGES[i % STAGES.length];
  const outreach = stage === 'Registration Outreach';
  return {
    id: i + 1,
    name: NAMES[i % NAMES.length],
    role: ROLES[i % ROLES.length],
    date: '12/12/2025',
    time: '09:30 Am',
    stage,
    completion: outreach ? '100%' : stage === 'IPV' ? '100' : '4/5',
    status: outreach ? 'No Experience' : 'Call Success',
  };
});
