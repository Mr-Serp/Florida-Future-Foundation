import {mkdirSync, writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {subjects, moduleNumbers, electiveNumbers} from './course-numbering.mjs';
import {particlePhysics, particleArchive, flournoyMemorial} from './particle-physics.mjs';
import {mathematicsCourses} from './mathematics-courses.mjs';
import {
  plannedMath, plannedChemistry, plannedResearch, plannedOptics, plannedEngineering, plannedComputing,
  plannedArtificialIntelligenceAndCybersecurity, plannedGameDesign,
} from './planned-science-courses.mjs';
import {catalogTestOuts} from './catalog-test-outs.mjs';
import {degreePaths, xenobiologyYears} from './degree-paths.mjs';

const problemSets = JSON.parse(execFileSync(process.execPath, [
  fileURLToPath(new URL('./build-weekly-problem-sets.mjs', import.meta.url)), '--json',
], {encoding: 'utf8'}));
const dist = new URL('../dist/', import.meta.url);
const outline = [
  ['quantum-gravity', 'Physics', 'Undergraduate physics and graduate study focused on quantum gravity research.'],
  ['applied-mathematics', 'Applied Mathematics & Scientific Computing', 'Mathematical modeling, approximation methods, and scientific software.'],
  ['classical-physics', 'Classical & Experimental Physics', 'Mechanics, electromagnetism, thermodynamics, and experimental measurement.'],
  ['quantum-physics', 'Quantum Mechanics & Quantum Information', 'Quantum measurement, entanglement, and information processing.'],
  ['particle-nuclear-physics', 'Particle Physics', 'An upper-division introduction to the Standard Model, gauge fields, and scattering, following Alex Flournoy’s PHGN 423.'],
  ['astrophysics-cosmology', 'Astrophysics & Cosmology', 'Stellar systems, galaxies, compact objects, and the evolution of the universe.'],
  ['spacetime-geometry', 'Spacetime Geometry & Speculative Physics', 'Spacetime models, causal structure, and the real physics behind fictional dimensions.'],
  ['optics-photonics', 'Optics, Photonics & Imaging', 'Light propagation, optical instruments, lasers, and imaging systems.'],
  ['chemistry', 'Chemistry & Chemical Analysis', 'Chemical structure, reaction kinetics, analytical measurement, and laboratory reasoning.'],
  ['polymers', 'Polymer Chemistry, Fibers & Adhesives', 'Chain structure, polymer processing, viscoelasticity, and surface adhesion.'],
  ['materials', 'Materials Science & Nanotechnology', 'Material structure, characterization, composites, thin films, and nanoscale effects.'],
  ['biochemistry', 'Biochemistry & Molecular Biology', 'Biomolecules, cellular processes, and molecular measurement.'],
  ['genetics', 'Genetics & Genomics', 'Inheritance, gene regulation, and interpretation of genomic data.'],
  ['biophysics', 'Biophysics & Biomechanics', 'Mechanics and transport in biological systems, from tissues to movement.'],
  ['biomedical-engineering', 'Biomedical Engineering & Assistive Technology', 'Medical instrumentation, rehabilitation robotics, and assistive interfaces.'],
  ['mechanical-engineering', 'Mechanical Engineering & Machine Design', 'Structures, mechanisms, actuators, and mechanical design.'],
  ['electrical-engineering', 'Electrical & Electronic Engineering', 'Analog and digital circuits, signal conditioning, and device interfaces.'],
  ['embedded-systems', 'Embedded Systems, Sensors & Telemetry', 'Microcontrollers, instrumentation, signal processing, and low-power communications.'],
  ['aerospace-engineering', 'Aerospace Engineering & Spaceflight', 'Flight mechanics, orbital dynamics, spacecraft systems, and mission design.'],
  ['power-energy', 'Energy Systems & Power Electronics', 'Energy storage, conversion, power management, and efficiency.'],
  ['thermal-fluids', 'Thermal Systems & Fluid Dynamics', 'Flow, heat transfer, cooling, and fluid transport.'],
  ['robotics', 'Robotics, Mechatronics & Control', 'Kinematics, feedback, sensor fusion, and autonomous navigation.'],
  ['artificial-intelligence', 'Artificial Intelligence & Machine Learning', 'Learning algorithms, perception, and evaluation of intelligent systems.'],
  ['software-engineering', 'Computer Science & Software Systems', 'Algorithms, software architecture, simulation, and dependable computing.'],
  ['wearable-systems', 'Wearable Systems, Exoskeletons & Human–Machine Interfaces', 'Wearable sensing, ergonomics, powered assistance, and interactive interfaces.'],
  ['fabrication', 'CAD, Prototyping & Advanced Manufacturing', 'Digital design, rapid fabrication, and prototype validation.'],
  ['systems-engineering', 'Systems Engineering, Testing & Reliability', 'Requirements, integration, verification, and product reliability.'],
  ['forensic-science', 'Forensic Science & Field Instrumentation', 'Evidence measurement, trace analysis, and the limits of field sensors.'],
  ['photography', 'Photography & Visual Documentation', 'Exposure, composition, visual evidence, and documentary practice.'],
  ['science-communication', 'Science Communication & Education', 'Teaching, scientific writing, and communicating evidence to different audiences.'],
  ['technology-entrepreneurship', 'Technology Entrepreneurship & Research Leadership', 'Research planning, technical teams, product development, and responsible innovation.'],
];

const tracks = [
  {
    id: 'reed-richards',
    name: 'Reed Richards',
    title: 'Fundamental Science & Exploration',
    intro: 'Start with physics and mathematics, then follow Reed’s work in space exploration, dimensional research, and the life sciences.',
    source: 'https://www.marvel.com/characters/mister-fantastic',
    groups: [
      ['Physics & Mathematics', ['quantum-gravity', 'applied-mathematics', 'classical-physics', 'quantum-physics', 'particle-nuclear-physics', 'astrophysics-cosmology', 'spacetime-geometry', 'optics-photonics']],
      ['Chemistry & Life Sciences', ['chemistry', 'materials', 'biochemistry', 'genetics', 'biophysics', 'biomedical-engineering']],
      ['Exploration & Research', ['aerospace-engineering', 'mechanical-engineering', 'electrical-engineering', 'power-energy', 'robotics', 'software-engineering', 'systems-engineering', 'science-communication', 'technology-entrepreneurship']],
    ],
  },
  {
    id: 'tony-stark',
    name: 'Tony Stark',
    title: 'Engineering & Invention',
    intro: 'Use Tony’s powered armor as a starting point for robotics, flight systems, energy, and wearable technology.',
    source: 'https://www.marvel.com/comics/issue/46222/iron_man_season_one_2013',
    groups: [
      ['Machines, Flight & Human Interfaces', ['mechanical-engineering', 'aerospace-engineering', 'robotics', 'wearable-systems', 'biomedical-engineering', 'thermal-fluids']],
      ['Electronics, Energy & Computing', ['electrical-engineering', 'embedded-systems', 'power-energy', 'artificial-intelligence', 'software-engineering', 'optics-photonics', 'applied-mathematics']],
      ['Prototyping & Technology Leadership', ['materials', 'fabrication', 'systems-engineering', 'technology-entrepreneurship']],
    ],
  },
  {
    id: 'peter-parker',
    name: 'Peter Parker',
    title: 'Applied Science & Field Invention',
    intro: 'Start with Peter’s web-fluid chemistry and compact devices, then explore field instrumentation, biomechanics, and photography.',
    source: 'https://www.marvel.com/characters/spider-man-peter-parker/in-comics',
    groups: [
      ['Chemistry, Materials & Biology', ['chemistry', 'polymers', 'materials', 'biochemistry', 'genetics', 'biophysics']],
      ['Devices & Applied Physics', ['classical-physics', 'mechanical-engineering', 'thermal-fluids', 'electrical-engineering', 'embedded-systems', 'wearable-systems', 'fabrication', 'software-engineering']],
      ['Fieldwork, Imaging & Communication', ['forensic-science', 'optics-photonics', 'photography', 'science-communication', 'technology-entrepreneurship']],
    ],
  },
];

const planned = [
  ...plannedMath, ...plannedChemistry, ...plannedResearch, ...plannedOptics,
  ...plannedEngineering, ...plannedComputing, ...plannedArtificialIntelligenceAndCybersecurity, ...plannedGameDesign,
];
const courses = new Map([
  ...outline.map(([id, title, description]) => [id, {id, title, description, number: electiveNumbers[id]}]),
  ...planned.map(([number, id, title, description, researchSource]) => [id, {id, title, description, number, researchSource}]),
]);
const courseUrl = id => id === 'quantum-gravity' ? '/physics.html' : '/courses/' + id + '.html';
const trackUrl = id => '/tracks/' + id + '.html';
const involved = id => tracks.filter(track => track.groups.some(([, ids]) => ids.includes(id)));
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

if (courses.size !== outline.length + planned.length || outline.some(([id]) => !involved(id).length || catalogTestOuts[id]?.length !== 5)) {
  throw new Error('Every course must have a unique ID and appear in a track.');
}
for (const track of tracks) {
  const ids = track.groups.flatMap(([, group]) => group);
  if (new Set(ids).size !== ids.length || ids.some(id => !courses.has(id))) {
    throw new Error('Track has a duplicate or unknown course: ' + track.name);
  }
}

function page(title, description, content, isCatalog = false, script = '') {
  const accountUrl = ['Course of Study', 'Courses'].includes(title) ? 'account.html' : '../account.html';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${escape(description)}">
<title>${escape(title)} · Florida Future Foundation</title>
<link rel="icon" type="image/png" href="/assets/f3-shield.png">
<link rel="stylesheet" href="/curriculum.css">
<script src="/vendor/supabase-2.119.2.js" defer></script>
<script src="/student-store.js" defer></script>
${script}
</head>
<body>
<header><div class="wrap top"><a class="brand" href="/"><img class="brand-shield" src="/assets/f3-shield.png" width="64" height="64" alt=""><span class="brand-text"><strong aria-hidden="true">F3</strong><span>Florida Future Foundation</span></span></a><nav aria-label="Main navigation"><a href="/course-of-study.html"${isCatalog ? ' aria-current="page"' : ''}>Course of Study</a><a href="/courses.html"${title === 'Courses' ? ' aria-current="page"' : ''}>Courses</a><a href="/references.html">Reference</a><a href="${accountUrl}">Account</a></nav></div></header>
<main id="main-content">
${content}
</main>
<footer><div class="wrap footer-content"><a class="brand" href="/"><img class="brand-shield" src="/assets/f3-shield.png" width="64" height="64" alt=""><span class="brand-text"><strong aria-hidden="true">F3</strong><span>Florida Future Foundation</span></span></a><a href="/course-of-study.html">Course of Study</a></div></footer>
</body>
</html>
`;
}

const crumb = '<div class="wrap breadcrumbs"><nav aria-label="Breadcrumb"><a href="/course-of-study.html">Course of Study</a></nav></div>';
const particleId = 'particle-nuclear-physics';
const isAvailable = id => id === 'quantum-gravity' || id === particleId || Object.hasOwn(mathematicsCourses, id);
const status = live => live
  ? '<span class="course-status available">Available</span>'
  : '<span class="course-status">Under Construction</span>';

const schools = [
  {
    id: 'physics', prefix: '9', name: 'Richard Feynman', field: 'Physics',
    description: 'Study mechanics, electromagnetism, and quantum theory. Graduate paths include quantum gravity and optical metrology.',
    dedication: 'Dedicated to Richard P. Feynman for his contributions to quantum electrodynamics and for the example his teaching set in explaining physics from first principles.',
    source: 'https://www.nobelprize.org/prizes/physics/1965/feynman/lecture/',
    sourceLabel: 'Feynman’s Nobel lecture on quantum electrodynamics',
  },
  {
    id: 'mathematics', prefix: '1', name: 'Emmy Noether', field: 'Mathematics',
    description: 'Build from calculus and proof writing to analysis, algebra, geometry, and graduate problem seminars.',
    dedication: 'Dedicated to Emmy Noether for her foundational work in abstract algebra and for connecting continuous symmetries with conservation laws.',
    source: 'https://mathshistory.st-andrews.ac.uk/Biographies/Noether_Emmy/',
  },
  {
    id: 'biology', prefix: '3', name: 'Barbara McClintock', field: 'Biology',
    description: 'Explore genetics, molecular biology, and the physical principles that shape living systems.',
    dedication: 'Dedicated to Barbara McClintock for her discovery of mobile genetic elements through careful observation and experimentation in maize.',
    source: 'https://circulatingnow.nlm.nih.gov/2026/03/26/genes-in-motion-remembering-barbara-mcclintock/',
  },
  {
    id: 'chemistry', prefix: '2', name: 'Dorothy Crowfoot Hodgkin', field: 'Chemistry',
    description: 'Study chemical structure and reactivity through organic, inorganic, analytical, and physical chemistry.',
    dedication: 'Dedicated to Dorothy Crowfoot Hodgkin for her pioneering use of X-ray crystallography to determine the structures of important biological molecules.',
    source: 'https://www.nobelprize.org/stories/women-who-changed-science/dorothy-hodgkin',
  },
  {
    id: 'engineering', prefix: '5', name: 'Hyman G. Rickover', field: 'Engineering',
    description: 'Study mechanical and electrical systems, instrumentation, control, manufacturing, and dependable design.',
    dedication: 'Dedicated to Hyman G. Rickover for his engineering leadership in the U.S. Navy’s nuclear propulsion program. The school carries forward the importance of technical accountability and verifying how complex systems perform.',
    source: 'https://www.history.navy.mil/research/library/biographical-files/modern-biographical-files-ndl/modern-bios-r/rickover-hyman-g.html',
    sourceLabel: 'U.S. Naval History and Heritage Command · Hyman G. Rickover',
  },
  {
    id: 'computer-science', prefix: '4', name: 'Ada Lovelace', field: 'Computer Science',
    description: 'Study programming, algorithms, computer systems, data, and scientific computing.',
    dedication: 'Dedicated to Ada Lovelace for her notes on the Analytical Engine, including an example for computing Bernoulli numbers and a vision of what a general-purpose computing machine could do.',
    source: 'https://www.computerhistory.org/babbage/adalovelace',
    sourceLabel: 'Computer History Museum · Ada Lovelace and the Analytical Engine',
  },
  {
    id: 'ai-cybersecurity', prefix: '7', name: 'Alan Turing', field: 'Artificial Intelligence and Cybersecurity',
    description: 'Study how machines learn and how to defend the systems they run on, from model evaluation to secure architecture and incident response.',
    dedication: 'Dedicated to Alan Turing for shaping the theory of computation, asking foundational questions about machine intelligence, and advancing wartime cryptanalysis. The school brings those interests together through rigorous evaluation of AI and the defense of computing systems.',
    source: 'https://www.computerhistory.org/chess/stl-431e1a07d93e8/',
    sourceLabel: 'Computer History Museum · Computer pioneer Alan Turing',
  },
  {
    id: 'game-design', prefix: '8', name: 'Edmund McMillen', field: 'Game Design and Digital Arts',
    description: 'Design original games and build the art, animation, and software that bring them to life. Develop small prototypes through playtesting and turn the strongest into portfolio projects.',
    dedication: 'Dedicated to independent game designer and artist Edmund McMillen, whose collaborations on Super Meat Boy and The Binding of Isaac show how a strong visual voice can work with precise mechanics and replayable systems.',
    source: 'https://www.uscannenbergmedia.com/2024/10/11/edmund-mcmillen-indie-as-ever/',
    sourceLabel: 'USC Annenberg Media · Edmund McMillen on independent game design',
  },
];
const schoolTitle = school => school.name + ' School of ' + school.field;
const schoolUrl = school => '/schools/' + school.id + '.html';
const degreeUrl = school => '/schools/' + school.id + '-degree-paths.html';
const schoolCards = schools.map(school => `
  <article class="catalog-card">
    <h3><a href="${schoolUrl(school)}">${escape(schoolTitle(school))}</a></h3>
    <p>${escape(school.description)}</p>
    <a href="${degreeUrl(school)}" aria-label="Degree paths for the ${escape(schoolTitle(school))}">Degree Paths</a>
  </article>`).join('');

const pathCards = tracks.map(track => `
  <article class="catalog-card">
    <p class="catalog-index">${escape(track.name)} pathway</p>
    <h3>${escape(track.title)}</h3>
    <p>${escape(track.intro)}</p>
    <a href="${trackUrl(track.id)}">Explore ${escape(track.name)}’s pathway</a>
  </article>`).join('');

writeFileSync(new URL('course-of-study.html', dist), page('Course of Study',
  'Explore the academic schools and graduate study paths at Florida Future Foundation.',
  `<section class="wrap page-heading">
  <h1>Course of Study</h1>
  <p><a class="action" href="/courses.html">Browse all courses</a></p>
  <p class="lede">Explore the academic schools, proposed degree paths, and undergraduate and graduate courses.</p>
</section>
<section class="wrap catalog" aria-labelledby="schools">
  <h2 id="schools">Schools</h2>
  <div class="track-grid school-grid">${schoolCards}</div>
</section>
<section class="wrap catalog" aria-labelledby="featured-course">
  <article class="catalog-card">
    <div class="catalog-index">${status(true)}<span>24 modules</span></div>
    <h2 id="featured-course"><a href="/physics.html">Physics</a></h2>
    <p>Start with the undergraduate core or choose graduate study in quantum gravity or optical metrology.</p>
    <div class="link-row"><a class="action" href="/physics.html">Open Physics program</a><a href="/test-out.html?course=quantum-gravity">Quantum Gravity research test-out</a><a href="/undergraduate.html">Undergraduate Physics</a><a href="/graduate.html">Graduate Quantum Gravity</a><a href="/graduate-optics.html">Graduate Optics &amp; Precision Metrology</a></div>
  </article>
</section>
<section class="wrap catalog" aria-labelledby="pathways">
  <h2 id="pathways">Interdisciplinary study pathways</h2>
  <div class="track-grid">${pathCards}</div>
</section>`, true));

mkdirSync(new URL('tracks/', dist), {recursive: true});
mkdirSync(new URL('courses/', dist), {recursive: true});

for (const track of tracks) {
  const groups = track.groups.map(([group, ids]) => `
  <section class="course-group">
    <h2>${escape(group)}</h2>
    <ul class="course-directory">${ids.map(id => {
      const {title} = courses.get(id);
      return `<li><a href="${courseUrl(id)}">${escape(title)}</a>${status(isAvailable(id))}</li>`;
    }).join('')}</ul>
  </section>`).join('');
  writeFileSync(new URL('tracks/' + track.id + '.html', dist), page(track.name + ' Study Pathway', track.intro, `
${crumb}
<section class="wrap page-heading course-heading">
  <p class="catalog-index">${escape(track.name)} pathway</p>
  <h1>${escape(track.title)}</h1>
  <p class="lede">${escape(track.intro)}</p>
</section>
<div class="wrap catalog">${groups}
  <p class="note">Character inspiration from <a href="${track.source}">Marvel’s ${escape(track.name)} stories</a>.</p>
</div>`));
}

for (const course of courses.values()) {
  if (course.id === 'quantum-gravity') continue;
  const mathematics = Object.hasOwn(mathematicsCourses, course.id) ? mathematicsCourses[course.id] : null;
  if (mathematics) {
    if (mathematics.number !== course.number || mathematics.title !== course.title
        || mathematics.weeks.length !== 14 || mathematics.testOut.length !== 5
        || mathematics.weeks.some(week => Object.values(week).some(value => !value))) {
      throw new Error('Invalid mathematics course: ' + course.id);
    }
    writeFileSync(new URL('courses/' + course.id + '.html', dist),
      page(course.title, course.description, mathematicsSyllabus(course, mathematics),
        false, '<script src="/course-progress.js" defer></script>'
          + (mathematics.project ? '\n<script src="/diagnostic-review.js" defer></script>' : '')));
    continue;
  }
  const hasExam = Object.hasOwn(catalogTestOuts, course.id);
  const particle = course.id === particleId;
  const opticsIndex = plannedOptics.findIndex(([, id]) => id === course.id);
  const trackLinks = involved(course.id).map(track =>
    `<li><a href="${trackUrl(track.id)}">${escape(track.name)} pathway</a></li>`).join('');
  writeFileSync(new URL('courses/' + course.id + '.html', dist), page(course.title, course.description, `
${crumb}
<section class="wrap page-heading course-heading">
  <p class="stats">${course.number}</p>
  <h1>${escape(course.title)}</h1>
  ${progressMarkup(course.id, course.title)}
  <p class="lede">${escape(course.description)}</p>
</section>
${particle ? particleSyllabus() : ''}
<section class="wrap catalog" aria-labelledby="course-status">
  <article class="catalog-card shell-card">
    <h2 id="course-status">${particle ? 'Assessment' : 'Under Construction'}</h2>${opticsIndex >= 0 ? `
    <p><a href="/graduate-optics.html#term-${opticsIndex + 1}">View this term in the Graduate Optics study plan</a></p>` : ''}
    ${hasExam ? `<label class="check"><input type="checkbox" data-elective-completion="${course.id}">Record a reviewed test-out pass</label>
    <p class="note" id="elective-save-status" role="status"></p>
    <p><a class="action" href="/test-out.html?course=${course.id}">Open comprehensive test-out exam</a></p>
    <h3>Study pathways</h3>
    <ul>${trackLinks}</ul>` : `<p>${course.researchSource ? 'Graduate research' : String(course.number)[1] === '5' ? 'Graduate' : 'Undergraduate'} · ${escape(subjects[String(course.number)[0]])}</p>${course.researchSource ? `
    <p>Clay Mathematics Institute lists this Millennium Prize Problem as ${course.id === 'yang-mills-mass-gap' ? 'unsolved' : 'active'}.</p>
    <p><a href="${escape(course.researchSource)}">Clay Mathematics Institute problem statement</a></p>` : ''}${course.id === 'navier-stokes-existence-and-smoothness' ? '\n    <p>Related mathematics course: <a href="/courses/partial-differential-equations.html">1508 Partial Differential Equations</a>.</p>' : ''}${course.id === 'partial-differential-equations' ? '\n    <p>Related graduate research: <a href="/courses/navier-stokes-existence-and-smoothness.html">5501 Navier–Stokes</a>.</p>' : ''}
    <p><a href="/courses.html#subject-${String(course.number)[0]}">Browse related courses</a></p>`}
  </article>
</section>`, false, '<script src="/course-progress.js" defer></script>'));
}

console.log(`Built ${tracks.length} track pages and ${courses.size - 1} course shells.`);

const catalogExams = Object.fromEntries([...courses.values()].filter(course => Object.hasOwn(catalogTestOuts, course.id)).map(course => [
  course.id,
  {title: course.id === 'quantum-gravity' ? 'Quantum Gravity Research' : course.title, back: courseUrl(course.id), prompts: catalogTestOuts[course.id]},
]));
for (const [id, course] of Object.entries(mathematicsCourses)) {
  catalogExams[id] = {title: course.title, back: courseUrl(id), prompts: course.testOut};
}
writeFileSync(new URL('catalog-exams.js', dist),
  '// Generated by scripts/build-course-catalog.mjs.\nconst catalogExams = ' + JSON.stringify(catalogExams) + ';\n');

function progressMarkup(id, title) {
  return `<div class="course-progress" data-course-progress="${id}">
    <span class="percentage">0% complete</span>
    <progress max="100" value="0" aria-label="${escape(title)} study progress"></progress>
  </div>`;
}

const reader = fileURLToPath(new URL('read-course-materials.cjs', import.meta.url));
const moduleData = JSON.parse(execFileSync(process.execPath, [reader], {encoding: 'utf8'}));
const directory = Object.entries(moduleData).flatMap(([level, entries]) => {
  if (entries.length !== moduleNumbers[level].length) throw new Error('Module numbering mismatch: ' + level);
  return entries.map(({title}, index) => ({
    title, id: level + '-' + (index + 1), number: moduleNumbers[level][index],
    url: '/' + level + '.html#term-' + (index + 1), available: true,
  }));
});
for (const course of courses.values()) {
  if (course.id !== 'quantum-gravity') directory.push({
    ...course, url: courseUrl(course.id), available: isAvailable(course.id),
  });
}
if (new Set(directory.map(course => course.number)).size !== directory.length
    || directory.some(course => !subjects[String(course.number)[0]] || !/^[1-9][15]\d{2}$/.test(String(course.number)))) {
  throw new Error('Missing, invalid or shared course numbers.');
}
directory.sort((a, b) => a.number - b.number);
writeFileSync(new URL('course-workspace-catalog.json', dist), JSON.stringify(
  directory.map(({number, title}) => [String(number), title]),
) + '\n');
const subjectKeys = Object.keys(subjects);
function subjectLevels(subjectCourses) {
  return [['1', 'Undergraduate'], ['5', 'Graduate']].map(([digit, label]) => {
    const level = subjectCourses.filter(course => String(course.number)[1] === digit);
    if (!level.length) return '';
    return `<h3>${label}</h3>
    <ol class="course-directory catalog-directory">${level.map(course => `
      <li><span class="catalog-code">${course.number}</span>
        <div class="catalog-entry"><a href="${course.url}">${escape(course.title)}</a>
        ${progressMarkup(course.id, course.title)}</div>
        ${status(course.available)}
      </li>`).join('')}</ol>`;
  }).join('');
}
const subjectKeysForSchools = new Map(schools.map(school => [school.prefix, school]));
const subjectSections = subjectKeys.map(prefix => {
  const subjectCourses = directory.filter(course => String(course.number).startsWith(prefix));
  const school = subjectKeysForSchools.get(prefix);
  return `<section id="subject-${prefix}" class="course-group">
  <h2>${escape(subjects[prefix])}</h2>
${school ? `<p><a href="${schoolUrl(school)}">${escape(schoolTitle(school))}</a></p>` : ''}${prefix === '9' ? `
  <p><a href="/graduate-optics.html">Graduate Optics &amp; Precision Metrology study plan</a></p>` : ''}
${prefix === '2' ? '<p class="note">Related undergraduate course: <a href="/courses/biochemistry.html">3151 Biochemistry &amp; Molecular Biology</a>.</p>' : ''}
  ${subjectLevels(subjectCourses)}
</section>`;
}).join('');

writeFileSync(new URL('courses.html', dist), page('Courses', 'Browse Florida Future Foundation courses by subject and level.',
  `<section class="wrap page-heading">
  <h1>Courses</h1>
  <p class="lede">Browse by subject, then by undergraduate or graduate level. Your completion is saved in this browser.</p>
  <div class="link-row"><a class="action" href="/physics.html">View the Physics program</a><a href="/course-workspace.html">Open course workspace</a></div>
  <details class="catalog-numbering"><summary>How course numbers work</summary>
    <div class="assignment-body"><p>In <strong>9101</strong>, <strong>9</strong> means Physics, <strong>1</strong> means undergraduate, and <strong>01</strong> is the sequence number. <strong>9501</strong> is the first graduate Physics course. Graduate courses use <strong>5</strong> in the level digit.</p></div>
  </details>
  <nav aria-label="Jump to subject" class="reference-nav">${subjectKeys.map(prefix => `<a href="#subject-${prefix}">${escape(subjects[prefix])}</a>`).join('')}</nav>
</section>
<div class="wrap catalog">${subjectSections}</div>`, false, '<script src="/course-progress.js" defer></script>'));
writeFileSync(new URL('module-numbers.js', dist),
  '// Generated by scripts/build-course-catalog.mjs.\nconst moduleNumbers = ' + JSON.stringify(moduleNumbers) + ';\n');

const schoolOverviews = {
  'ai-cybersecurity': `
  <section class="box">
    <h2>Start here</h2>
    <p>Build a foundation in <a href="/courses/programming-fundamentals.html">programming</a>, <a href="/courses/probability.html">probability</a>, and <a href="/courses/operating-systems.html">operating systems</a>. The existing <a href="/courses/artificial-intelligence.html">4152 AI and Machine Learning overview</a> includes a test-out exam.</p>
    <p>For AI, start with 7101–7103 and move into statistical learning, generative models, and AI assurance. For cybersecurity, start with 7104–7106 and move into secure architecture, forensics, and incident response. The graduate capstone brings the two areas together.</p>
    <p>Reference frameworks from NIST include the <a href="https://www.nist.gov/itl/ai-risk-management-framework">AI Risk Management Framework</a> and the <a href="https://www.nist.gov/cyberframework">Cybersecurity Framework</a>.</p>
  </section>`,
  'game-design': `
  <section class="box">
    <h2>Start here</h2>
    <p>For game development, start with <a href="/courses/game-design-foundations.html">8101 Game Design Foundations</a> and <a href="/courses/game-programming.html">8102 Game Programming &amp; Prototyping</a>. For digital art, start with <a href="/courses/digital-illustration.html">8103 Digital Illustration &amp; Visual Development</a> and then study pixel art or real-time 3D.</p>
    <p>Both routes lead to the <a href="/courses/indie-game-studio.html">Indie Game Production Studio</a>. Build an original vertical slice, run playtests, and document how feedback changes the design. Graduate study extends that work into procedural systems, player research, and real-time art direction.</p>
    <p>Related courses include <a href="/courses/programming-fundamentals.html">Programming Fundamentals</a>, <a href="/courses/data-structures.html">Data Structures</a>, and <a href="/courses/photography.html">Photography &amp; Visual Documentation</a>.</p>
  </section>`,
};

const facultyCourses = {
  mathematics: {
    code: '1101', title: 'Calculus I', course: '/undergraduate.html#term-1',
    notes: '/lectures/calculus-i-week-01.html',
  },
  physics: {
    code: '9101', title: 'Classical Physics I · Mechanics', course: '/undergraduate.html#term-2',
    notes: '/lectures/classical-physics-i-week-01.html',
  },
};

const degreeCourses = new Map(directory.flatMap(course => [[course.id, course], [course.number, course]]));
const degreePlanLinks = {
  '/graduate.html': 'Graduate Quantum Gravity study plan',
  '/graduate-optics.html': 'Graduate Optics & Precision Metrology study plan',
  '#xenobiology': 'Four-year Xenobiology plan',
};

function degreeCourseLinks(references) {
  return references.map(reference => {
    if (Object.hasOwn(degreePlanLinks, reference)) {
      return `<a href="${reference}">${escape(degreePlanLinks[reference])}</a>`;
    }
    const course = degreeCourses.get(reference);
    if (!course) throw new Error('Unknown degree path course: ' + reference);
    return `<a href="${course.url}">${escape(course.title)}</a>${course.available ? '' : ' (outline)'}`;
  }).join(' · ');
}

function degreeLevel(level, label, programs) {
  return `<section class="course-group" aria-labelledby="${level}">
    <h2 id="${level}">${label}</h2>
    <div class="degree-grid">${programs.map(([title, core, concentrations]) => `
      <article class="catalog-card">
        <h3>${escape(title)}</h3>
        <p>${escape(core)}</p>
        <ul class="degree-concentrations">${concentrations.map(([name, summary, references]) => `
          <li>
            <h4>${escape(title)} - ${escape(name)}</h4>
            <p>${escape(summary)}</p>
            <p class="note">${degreeCourseLinks(references)}</p>
          </li>`).join('')}
        </ul>
      </article>`).join('')}
    </div>
  </section>`;
}

function xenobiologyPlan() {
  return `<section class="course-group" aria-labelledby="xenobiology">
    <h2 id="xenobiology">B.Sc. Biology - Xenobiology</h2>
    <p>This proposed four-year concentration uses xenobiology in the astrobiology sense: the study of environments where life might exist and how we would recognize evidence of it. Students use Earth life, geology, and chemistry as the basis for evaluating testable hypotheses about other worlds.</p>
    <ol class="degree-grid degree-years">${xenobiologyYears.map(([title, study, milestone, references], index) => `
      <li class="catalog-card">
        <h3>Year ${index + 1} · ${escape(title)}</h3>
        <p>${escape(study)}</p>
        <p><strong>Milestone.</strong> ${escape(milestone)}</p>
        <p class="note">${degreeCourseLinks(references)}</p>
      </li>`).join('')}
    </ol>
    <section class="box">
      <h3>Sample capstone · Can a spectrum distinguish life from chemistry?</h3>
      <p>Use published or simulated spectra to compare a candidate biosignature against plausible nonbiological explanations. Model measurement uncertainty, check how results change under different assumptions, and explain what additional data would help distinguish the alternatives.</p>
      <p><a href="https://astrobiology.nasa.gov/education/primer0/">NASA Astrobiology Primer</a> · <a href="https://astrobiology.nasa.gov/careers-employment-courses/">NASA directory of astrobiology programs</a></p>
    </section>
  </section>`;
}

function degreePage(school) {
  const {undergraduate, graduate} = degreePaths[school.id];
  const hasXenobiology = school.id === 'biology';
  return page('Degree Paths · ' + schoolTitle(school), 'Proposed degree paths and concentrations for the ' + schoolTitle(school) + '.', `
<div class="wrap breadcrumbs"><nav aria-label="Breadcrumb"><a href="/course-of-study.html#schools">Schools</a><a href="${schoolUrl(school)}">${escape(schoolTitle(school))}</a></nav></div>
<section class="wrap page-heading course-heading">
  <h1>Degree Paths</h1>
  <p class="lede">${escape(schoolTitle(school))}</p>
  <p>These proposed degree titles and concentrations are curriculum plans. F3 does not offer enrollment, academic credit, or degrees for these paths. Linked courses are study resources. Courses marked “outline” are under construction.</p>
  <nav class="reference-nav" aria-label="Jump to degree paths"><a href="#undergraduate">Undergraduate</a><a href="#graduate">Graduate</a>${hasXenobiology ? '<a href="#xenobiology">Xenobiology plan</a>' : ''}</nav>
</section>
<div class="wrap catalog">
  ${degreeLevel('undergraduate', 'Undergraduate', undergraduate)}
  ${hasXenobiology ? xenobiologyPlan() : ''}
  ${degreeLevel('graduate', 'Graduate', graduate)}
</div>`);
}

mkdirSync(new URL('schools/', dist), {recursive: true});
for (const school of schools) {
  const subjectCourses = directory.filter(course => String(course.number).startsWith(school.prefix));
  writeFileSync(new URL(degreeUrl(school).slice(1), dist), degreePage(school));
  const facultyUrl = '/schools/' + school.id + '-faculty.html';
  const facultyCourse = facultyCourses[school.id];
  const links = school.id === 'physics'
    ? '<div class="link-row"><a class="action" href="/physics.html">Physics program</a><a href="/graduate-optics.html">Graduate Optics &amp; Precision Metrology</a></div>'
    : school.id === 'chemistry'
      ? '<p>Related course: <a href="/courses/biochemistry.html">3151 Biochemistry &amp; Molecular Biology</a>.</p>'
      : '';
  writeFileSync(new URL('schools/' + school.id + '.html', dist), page(schoolTitle(school), school.description, `
<div class="wrap breadcrumbs"><nav aria-label="Breadcrumb"><a href="/course-of-study.html#schools">Schools</a></nav></div>
<section class="wrap page-heading course-heading">
  <h1>${escape(schoolTitle(school))}</h1>
  <p class="lede">${escape(school.description)}</p>
${links}
  <div class="link-row school-links"><a class="action" href="${degreeUrl(school)}">Degree Paths</a><a href="${facultyUrl}">View faculty</a></div>
</section>
<div class="wrap catalog">
  <aside class="box">
    <h2>Dedication</h2>
    <p>${escape(school.dedication)}</p>
    <a href="${escape(school.source)}">${escape(school.sourceLabel ?? 'About ' + school.name)}</a>
  </aside>${schoolOverviews[school.id] ?? ''}
  <section class="course-group">
    <h2>Courses</h2>
    ${subjectLevels(subjectCourses)}
  </section>
</div>`, false, '<script src="/course-progress.js" defer></script>'));

  writeFileSync(new URL(facultyUrl.slice(1), dist), page(schoolTitle(school) + ' Faculty',
    'Faculty directory for the ' + schoolTitle(school) + '.', `
<div class="wrap breadcrumbs"><nav aria-label="Breadcrumb"><a href="/course-of-study.html#schools">Schools</a><a href="${schoolUrl(school)}">${escape(schoolTitle(school))}</a></nav></div>
<section class="wrap page-heading course-heading">
  <h1>Faculty</h1>
  <p class="lede">${escape(schoolTitle(school))}</p>
</section>
<div class="wrap catalog">${facultyCourse ? `
  <article class="catalog-card shell-card">
    <h2>Anthony Arestia</h2>
    <p>Adjunct Instructor · ${escape(school.field)}</p>
    <h3>Teaching</h3>
    <p><a href="${facultyCourse.course}">${facultyCourse.code} · ${escape(facultyCourse.title)}</a></p>
    <a href="${facultyCourse.notes}">Week 1 lecture notes</a>
  </article>` : `
  <p>No faculty profiles have been published for this school yet.</p>`}
</div>`));
}

function particleSyllabus() {
  return `<div class="wrap catalog">
  <aside class="box">
    <h2>In memory of Alex Flournoy</h2>
    <p>Dedicated to the memory of Alex Flournoy, Colorado School of Mines teaching professor. We are grateful for the lectures and notes he shared, and for the care he took in making difficult physics accessible to students.</p>
    <a href="${flournoyMemorial}">Colorado School of Mines memorial</a>
  </aside>
  <section class="box">
    <h2>Course materials</h2>
    <p>Follow the Spring 2022 PHGN 423 sequence from symmetry and relativistic fields to gauge interactions, then use diagrams to calculate decays and scattering. The F3 problem sets pair an independent derivation with a Python or R check.</p>
    <p>Recommended preparation: undergraduate quantum mechanics, special relativity, and linear algebra.</p>
    <ul>
      <li><a href="${particleArchive}">Flournoy’s PHGN 423 syllabus, pre-lecture readings, notes, and videos</a></li>
      <li><a href="https://www.youtube.com/watch?v=onLIBOKxdwQ">Flournoy’s opening lecture</a></li>
      <li>Rainer F. Hauser’s companion notes based on the 2018 lectures: <a href="https://www.rainerhauser.ch/public/scripts/StandardModel1.pdf">Part 1</a> and <a href="https://www.rainerhauser.ch/public/scripts/StandardModel2.pdf">Part 2</a></li>
      <li><a href="/worksheets/particle/01/diagnostic.pdf">Open the F3 diagnostic PDF</a></li>
    </ul>
  </section>
  <section>
    <h2>Weekly study plan</h2>
${particlePhysics.weeks.map(({title, source}, index) => `
      <details>
        <summary><span class="term">Week ${index + 1}</span><span class="course-title">${escape(title)}</span><span class="toggle" aria-hidden="true"></span></summary>
        <div class="assignment-body">
          <p>Reading and lectures: <a href="${particleArchive}">PHGN 423 archive</a>, ${escape(source)}.</p>
          <p class="note">5 problems · Estimated time ${problemSets['particle-1'][index].minutes}</p>
          <a class="quiet" href="/worksheets/particle/01/week-${String(index + 1).padStart(2, '0')}.pdf">Open problem set PDF</a>
        </div>
      </details>`).join('')}
    <section class="box">
      <h3>Research project</h3>
      <p>Reproduce a tree-level scattering result in a scalar toy theory. Derive the momentum dependence, compute a numerical angular distribution, and compare the full propagator with its low-energy contact approximation. Include reproducible code and explain where the approximation breaks down.</p>
    </section>
  </section>
</div>`;
}

function mathematicsSyllabus(course, {preparation, outcomes, resource, weeks, diagnostic, project}) {
  const files = '/worksheets/mathematics/' + course.number + '/';
  return `<div class="wrap breadcrumbs"><nav aria-label="Breadcrumb"><a href="/schools/mathematics.html">Emmy Noether School of Mathematics</a></nav></div>
<section class="wrap page-heading course-heading">
  <p class="stats">${course.number} · Undergraduate Mathematics</p>
  <h1>${escape(course.title)}</h1>
  ${progressMarkup(course.id, course.title)}
  <p class="lede">${escape(course.description)}</p>
</section>
<div class="wrap catalog">
  <section class="box">
    <h2>Course guide</h2>
    <p><strong>Recommended preparation.</strong> ${escape(preparation)}</p>
    <p>By the end of the course, you should be able to:</p>
    <ul>${outcomes.map(outcome => `<li>${escape(outcome)}</li>`).join('')}</ul>
    <p>Reading and examples are available in <a href="${escape(resource[1])}">${escape(resource[0])}</a>. Use the weekly topics to locate the corresponding sections.</p>
  </section>
  <section class="box">
    <h2>Diagnostic and exams</h2>
    <ul>
      <li><a href="${files}diagnostic.pdf">Diagnostic PDF</a> · Before Week 1</li>
      <li><a href="${files}midterm.pdf">Midterm PDF</a> · After Week 7</li>
      <li><a href="${files}final.pdf">Final PDF</a> · After Week 14</li>
      <li><a href="/test-out.html?course=${course.id}">Comprehensive test-out exam</a> · Includes a grading rubric and review form</li>
    </ul>${project ? '\n    ' + diagnosticReview(course, diagnostic) : ''}
    <label class="check"><input type="checkbox" data-elective-completion="${course.id}">Mark course complete after final or test-out review</label>
    <p class="note" id="elective-save-status" role="status"></p>
  </section>
  <section>
    <h2>Weekly problem sets</h2>
    <p>Write the mathematical argument first, then use a computation or an independent check where requested. Mark each finished set to track progress.</p>
${weeks.map(({title, study}, index) => `
      <details>
        <summary><span class="term">Week ${index + 1}</span><span class="course-title">${escape(title)}</span><span class="toggle" aria-hidden="true"></span></summary>
        <div class="assignment-body">
          <p>${escape(study)}</p>
          <p class="note">5 problems · Estimated time ${problemSets['mathematics-' + course.number][index].minutes}</p>
          <a class="quiet" href="${files}week-${String(index + 1).padStart(2, '0')}.pdf">Open problem set PDF</a>
          <label class="check"><input type="checkbox" data-elective-week="${index + 1}">Mark Week ${index + 1} complete</label>
        </div>
      </details>`).join('')}
  </section>${project ? `
  <section class="box">
    <h2>Research project</h2>
    <h3>${escape(project.title)}</h3>
    <p>${escape(project.brief)}</p>
    <ol>${project.milestones.map(milestone => `<li>${escape(milestone)}</li>`).join('')}</ol>
    <p><strong>Assessment.</strong> ${escape(project.rubric)}</p>
  </section>` : ''}
</div>`;
}

function diagnosticReview(course, prompts) {
  return `<form class="submission" id="diagnostic-review-form" data-course="${escape(course.id)}" data-title="${escape(course.number + ' ' + course.title)}" data-prompts="${escape(JSON.stringify(prompts))}">
      <label for="diagnostic-solutions"><strong>Your numbered diagnostic solutions</strong></label>
      <textarea id="diagnostic-solutions" rows="6" required aria-describedby="diagnostic-help"></textarea>
      <p class="note" id="diagnostic-help">Prepare a review message, then paste and send it in the Graduate Thesis Work chat.</p>
      <button class="action" type="submit">Prepare for review</button>
      <output class="note submission-status" role="status"></output>
      <div class="handoff" hidden>
        <label for="diagnostic-message">Review message</label>
        <textarea id="diagnostic-message" rows="5" readonly></textarea>
        <button class="quiet copy" type="button">Copy review message</button>
        <a class="quiet chat-link" href="https://chatgpt.com/c/6b0b4f84-aeb0-83e9-9968-0cd95a440aa1" target="_blank" rel="noopener">Open review chat</a>
      </div>
    </form>`;
}
