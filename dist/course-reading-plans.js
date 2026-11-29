const flournoyDedication = 'Dedicated to the memory of Alex Flournoy, Colorado School of Mines teaching professor. We are grateful for the lectures and notes he shared, and for the care he took in making difficult physics accessible to students.';
const flournoyMines = 'https://physics.mines.edu/project/flournoy-alex/';
const grArchive = 'https://inside.mines.edu/fs_home/aflourno/GR/418.shtml';
const grResources = [
  ['Alex Flournoy · Mines PHGN 418 archive, lecture notes and videos', grArchive],
  ['Flournoy · Opening lecture from the 2019 recordings', 'https://www.youtube.com/watch?v=0Vb4B8mN-Ek'],
  ['Rainer F. Hauser · Companion notes based on Flournoy’s 2019 lectures', 'https://inside.mines.edu/~aflourno/GR/GeneralRelativity.pdf'],
  ['Sean Carroll · Spacetime and Geometry', 'https://preposterousuniverse.com/spacetimeandgeometry/'],
];
const electrodynamicsBook = 'https://www.cambridge.org/highereducation/books/introduction-to-electrodynamics/FD23E188E2BDCDB40199CFE3386EC08F/contents/86962F691475236F486DA169B3EAFCAC';
const quantumBook = 'https://www.cambridge.org/highereducation/books/introduction-to-quantum-mechanics/990799CA07A83FC5312402AF6860311E/contents/449599D80F4A62F9EA44BF00F20A3A92';
const readingPlans = {
  'undergraduate-4': {
    intro: 'The introductory course uses OpenStax for its main reading. The Griffiths references below point toward the upper-division treatment.',
    resources: [['Griffiths · Introduction to Electrodynamics (5th ed.), companion reading', electrodynamicsBook]],
    reading: ['Ch. 2', 'Ch. 2', 'Chs. 2–3', 'Ch. 2', '', '', 'Ch. 5', 'Ch. 5', 'Ch. 5', 'Ch. 7', 'Ch. 7', 'Ch. 7', '', 'Chs. 7–9'],
  },
  'undergraduate-9': {
    intro: 'The special relativity block uses Flournoy’s introduction to Lorentz symmetry, spacetime intervals, and relativistic motion. The later modern physics topics follow their original sequence.',
    dedication: true,
    resources: [grResources[0], ['Flournoy · Special Relativity from PHGN 423', 'https://www.youtube.com/watch?v=FsvBkm_PtIo']],
    reading: ['PHGN 418 Jan. 14–19', 'PHGN 418 Jan. 21', 'PHGN 418 Jan. 21', 'PHGN 418 Feb. 2–4', 'PHGN 423 Jan. 25–27'],
  },
  'undergraduate-11': {
    intro: 'Primary text: David J. Griffiths, Introduction to Electrodynamics, 5th edition. The sequence goes from static fields and matter to Maxwell’s equations, waves, radiation, and relativistic electrodynamics.',
    resources: [['Griffiths · Introduction to Electrodynamics (5th ed.), contents', electrodynamicsBook]],
    reading: ['Chs. 1–2', 'Ch. 2', 'Ch. 3', 'Ch. 3', 'Ch. 3', 'Ch. 4', 'Ch. 5', 'Ch. 5', 'Ch. 6', 'Ch. 7', 'Ch. 8', 'Ch. 9', 'Chs. 10–11', 'Ch. 12'],
  },
  'undergraduate-12': {
    intro: 'Primary text: David J. Griffiths and Darrell F. Schroeter, Introduction to Quantum Mechanics, 3rd edition. QM I follows the theory in Chapters 1–6.',
    resources: [['Griffiths & Schroeter · Introduction to Quantum Mechanics (3rd ed.), contents', quantumBook]],
    reading: ['Ch. 1', 'Ch. 1', 'Ch. 2', 'Ch. 2', 'Ch. 2', 'Ch. 2', 'Ch. 2', 'Ch. 2', 'Ch. 3', 'Ch. 3', 'Ch. 4', 'Ch. 4', 'Ch. 5', 'Ch. 6'],
  },
  'undergraduate-14': {
    intro: 'Primary text: Griffiths and Schroeter, Introduction to Quantum Mechanics, 3rd edition. QM II follows Chapters 7–11, then uses density operators as an extension.',
    resources: [['Griffiths & Schroeter · Introduction to Quantum Mechanics (3rd ed.), contents', quantumBook]],
    reading: ['Ch. 7', 'Ch. 7', 'Ch. 7', 'Ch. 7', 'Ch. 8', 'Ch. 9', 'Ch. 9', 'Ch. 10', 'Ch. 10', 'Ch. 11', 'Ch. 11', 'Ch. 11', 'Chs. 6 and 11', 'Extension'],
  },
  'undergraduate-16': {
    intro: 'The capstone follows Flournoy from special relativity to geometry and Schwarzschild orbits, using numerical checks throughout. The final cosmology and verification work leads into the research project.',
    dedication: true,
    resources: grResources,
    reading: ['Carroll §1.3', 'Carroll §1.3', 'Carroll §§1.6–1.8', 'Carroll §2.1', 'Carroll §§2.2, 3.1–3.2', 'Carroll §§3.2–3.3', 'Carroll §§3.4, 3.8–3.9', 'Carroll §§5.4–5.5', 'Carroll §§5.4–5.5', 'Carroll §§5.4–5.5', 'Carroll §§5.4–5.5', 'Carroll §§8.1–8.4', 'Capstone extension', 'Capstone extension'],
  },
  'graduate-3': {
    intro: 'The core follows Flournoy’s PHGN 418 sequence and Carroll’s Spacetime and Geometry, from Lorentz geometry and Einstein’s equations through black holes and cosmology. Reissner–Nordström is a PhyNXT extension for the graduate research track.',
    dedication: true,
    resources: grResources,
    reading: ['Carroll §§1.2–1.8', 'Carroll §§1.9, 2.1', 'Carroll §§2.2–2.4, 3.1', 'Carroll §§3.2–3.4', 'Carroll §§3.6–3.7', 'Carroll §§3.8–3.9', 'Carroll §§4.1–4.2', 'Carroll §§5.1–5.2', 'Carroll §§5.4–5.5', 'Carroll §§5.3, 5.6–5.7', 'Carroll §6.6', 'Carroll §9.5', 'Carroll Ch. 8', 'PhyNXT extension · Einstein–Maxwell baseline'],
  },
};
