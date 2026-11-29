// First digit identifies the subject. The hundreds digit identifies level,
// and the final two digits are the sequence within that subject and level.
export const subjects = {
  1: 'Mathematics',
  2: 'Chemistry & Materials',
  3: 'Life & Health Sciences',
  4: 'Computing & Data',
  5: 'Engineering',
  6: 'Communication & Professional Studies',
  7: 'Artificial Intelligence & Cybersecurity',
  8: 'Game Design & Digital Arts',
  9: 'Physics',
};

export const moduleNumbers = {
  undergraduate: [1101, 9101, 1102, 9102, 1103, 1104, 1105, 9103, 9104, 9105, 9106, 9107, 9108, 9109, 9110, 9111],
  graduate: [9502, 9501, 9503, 9504, 9505, 9506, 9507, 9508],
};

// Electives use later sequence numbers to leave room for the core sequence.
export const electiveNumbers = {
  'applied-mathematics': 1151,
  'classical-physics': 9151,
  'quantum-physics': 9152,
  'particle-nuclear-physics': 9153,
  'astrophysics-cosmology': 9154,
  'spacetime-geometry': 9155,
  'optics-photonics': 9156,
  chemistry: 2151,
  polymers: 2152,
  materials: 2153,
  biochemistry: 3151,
  genetics: 3152,
  biophysics: 3153,
  'biomedical-engineering': 5151,
  'mechanical-engineering': 5152,
  'electrical-engineering': 5153,
  'embedded-systems': 5154,
  'aerospace-engineering': 5155,
  'power-energy': 5156,
  'thermal-fluids': 5157,
  robotics: 5158,
  'artificial-intelligence': 4152,
  'software-engineering': 4151,
  'wearable-systems': 5159,
  fabrication: 5160,
  'systems-engineering': 5161,
  'forensic-science': 2154,
  photography: 6151,
  'science-communication': 6152,
  'technology-entrepreneurship': 6153,
};
