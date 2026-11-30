const graduateCourses = [
  {
    title: 'Advanced Quantum Mechanics',
    topics: ['Weeks 1–4 · Operators, spectral decomposition, time evolution, angular momentum and spin.',
      'Weeks 5–9 · Symmetries, approximation methods, degenerate and time-dependent perturbation theory.',
      'Weeks 10–14 · Scattering, the Born approximation, density matrices and review.'],
    milestone: 'Solve a degenerate perturbation problem and derive the first Born approximation for a simple potential.',
    resources: [['MIT 8.321 · Lecture notes, assignments and exams', 'https://ocw.mit.edu/courses/8-321-quantum-theory-i-fall-2017/']],
    diagnostic: [
      'For H = ℏ(ωz σz + ωx σx)/2, find the eigenvalues and spectral projectors. Starting in the +z spin state, derive the probability of measuring −z at time t. Check the limits ωx = 0 and ωz = 0.',
      'Let H₀ = diag(0, 0, Δ), with Δ > 0. In H = H₀ + λV let V₁₂ = V₂₁ = g, V₂₃ = V₃₂ = h and all other entries vanish. Find the first-order splitting, then set g = 0 and determine the leading splitting.',
      'Diagonalize the three-level Hamiltonian numerically for several small λ. Compare with perturbation theory and explain why the leading splitting changes order when g = 0.'
    ]
  },
  {
    title: 'Classical Mechanics and Field Theory',
    diagnostic: ["For a particle of mass m on a line with L = mẋ²/2 − V(x), derive the Euler–Lagrange equation and Hamilton’s equations. State the condition on the velocity Hessian that makes the Legendre transform possible.", "For two particles interacting through a potential V(x₁ − x₂), use a simultaneous spatial translation to derive the Noether charge. Check its conservation directly from the equations of motion."],
    topics: ['Weeks 1–4 · Variational principles, canonical transformations and Hamiltonian mechanics.',
      'Weeks 5–9 · Classical fields, Lorentz covariance and Noether currents.',
      'Weeks 10–14 · Maxwell theory, constraints, gauge redundancy and stress tensors.'],
    milestone: 'Derive Maxwell’s equations and stress tensor from the action. Identify the gauge constraint in the Hamiltonian formulation.',
    resources: [['Tong · Classical Dynamics', 'https://www.damtp.cam.ac.uk/user/tong/dynamics.html'],
      ['Tong · Quantum Field Theory, classical field theory chapter', 'https://www.damtp.cam.ac.uk/user/tong/qft.html']]
  },
  {
    title: 'General Relativity',
    diagnostic: ["For the metric ds² = −f(r)dt² + dr²/f(r) + r²dΩ², derive Γʳₜₜ and Γᵗₜᵣ. Use them to write the radial timelike geodesic equation for fixed angular coordinates.", "For f(r) = 1 − 2M/r + Q²/r² in geometrized units with M > 0, find the horizon radii, state when real positive horizons exist, and describe what happens at extremality. Treat Q = 0 separately."],
    topics: ['Weeks 1–4 · Lorentz geometry, equivalence, tensors, and covariant differentiation.',
      'Weeks 5–9 · Curvature, symmetries, Einstein’s equations, and Schwarzschild motion.',
      'Weeks 10–14 · Horizons, Kerr geometry, black-hole thermodynamics, and FLRW cosmology. The final week introduces Einstein–Maxwell theory.'],
    milestone: 'Derive Reissner–Nordström from the Einstein–Maxwell action. Check the neutral and extremal limits and record your conventions for the research project.',
    resources: [['Tong · General Relativity', 'https://www.damtp.cam.ac.uk/user/tong/gr.html']]
  },
  {
    title: 'Quantum Field Theory I',
    diagnostic: ["Using signature (+, −, −, −), derive the Klein–Gordon equation and canonical momentum from the free real scalar Lagrangian. Find the plane-wave dispersion relation.", "Using [a, a†] = 1 for a single harmonic oscillator, derive the time dependence of a(t) and compute the vacuum two-point function ⟨0|x(t)x(0)|0⟩. Explain how this oscillator appears in a free scalar field."],
    topics: ['Weeks 1–4 · Free scalar and spinor fields, canonical quantization and propagators.',
      'Weeks 5–9 · Interacting fields, Wick’s theorem, Feynman rules and path integrals.',
      'Weeks 10–14 · Gauge fields, tree-level QED and the Ward identity.'],
    milestone: 'Compute a tree-level QED scattering amplitude and verify the relevant Ward identity.',
    resources: [['Tong · Quantum Field Theory', 'https://davidtong.org/teaching/quantum-field-theory/']]
  },
  {
    title: 'Statistical Mechanics and Renormalization Group',
    diagnostic: ["For N distinguishable, noninteracting two-level systems with energies 0 and ε, derive the canonical partition function, mean energy and heat capacity. Check their low- and high-temperature limits.", "For a Gaussian scalar field in d Euclidean dimensions, derive the engineering dimension of the field from its kinetic term. Use it to classify the mass and quartic couplings at the Gaussian fixed point."],
    topics: ['Weeks 1–4 · Ensembles, partition functions and quantum statistics.',
      'Weeks 5–9 · Phase transitions, correlation functions and scaling.',
      'Weeks 10–14 · Wilsonian coarse-graining, fixed points and universality.'],
    milestone: 'Classify operators near the Gaussian fixed point and explain how their coefficients scale with energy.',
    resources: [['MIT 8.333 · Statistical Mechanics I', 'https://ocw.mit.edu/courses/8-333-statistical-mechanics-i-statistical-mechanics-of-particles-fall-2013/'],
      ['Tong · Statistical Field Theory', 'https://davidtong.org/teaching/statistical-field-theory/']]
  },
  {
    title: 'Quantum Field Theory II and Effective Field Theory',
    diagnostic: ["A real heavy scalar Φ of mass M couples to a light real scalar φ through ℒᵢₙₜ = −gΦφ²/2. Using signature (+, −, −, −), solve the heavy field equation at leading order in derivatives and substitute back into the action to find the leading local φ⁴ term.", "Expand the heavy propagator at small external momentum. Identify the scaling of the first derivative correction and state when the expansion is controlled."],
    topics: ['Weeks 1–4 · Loop integrals, regularization and renormalization.',
      'Weeks 5–9 · Yang–Mills theory, gauge fixing and running couplings.',
      'Weeks 10–14 · Power counting, matching, operator bases and field redefinitions.'],
    milestone: 'Match a heavy-field model onto its low-energy EFT and reproduce a low-energy amplitude.',
    resources: [['Tong · Gauge Theory', 'https://davidtong.org/teaching/gauge-theory/'],
      ['Donoghue · General relativity as an effective field theory', 'https://arxiv.org/abs/gr-qc/9405057']]
  },
  {
    title: 'Quantum Fields in Curved Spacetime',
    diagnostic: ["For a free, minimally coupled real scalar on spatially flat FLRW with ds² = −dt² + a(t)²d𝐱², derive the spatial Fourier mode equation. Check the result as a(t) becomes constant.", "For a single bosonic mode with b = αa + βa†, derive the commutator condition on α and β and find the b-particle number in the a-vacuum. Explain how the example motivates vacuum ambiguity."],
    topics: ['Weeks 1–4 · Free fields on curved backgrounds, mode expansions and vacuum ambiguity.',
      'Weeks 5–9 · Bogoliubov transformations, the Unruh effect and Hawking radiation.',
      'Weeks 10–14 · Black-hole thermodynamics, stress-tensor renormalization and semiclassical backreaction.'],
    milestone: 'Derive a thermal particle spectrum in an Unruh or Hawking setup and defend the assumptions in your derivation.',
    resources: [['Hollands & Wald · Quantum fields in curved spacetime', 'https://arxiv.org/abs/1401.2026'],
      ['Harlow · Black holes and quantum information', 'https://arxiv.org/abs/1409.1231']]
  },
  {
    title: 'Quantum Gravity Research Seminar',
    diagnostic: ["In four dimensions with ℏ = c = 1 and a canonically normalized Maxwell field, find the mass dimension of the coefficient of Cμνρσ Fμν Fρσ. Explain how background curvature enters the estimate of its size relative to the Maxwell term.", "For the Reissner–Nordström metric function f₀ = 1 − 2M/r + Q²/r² in geometrized units, add a small smooth correction εδf(r; M,Q). At fixed Q ≠ 0, expand the double-root conditions to first order and express the extremal mass shift in terms of δf evaluated on the unperturbed extremal solution. State the asymptotic mass and charge conventions you need to interpret the result."],
    topics: ['Weeks 1–4 · Gravitational EFT, benchmark paper and operator conventions.',
      'Weeks 5–9 · Reproduce the extremality shift and check the result under field redefinitions.',
      'Weeks 10–14 · Evaluate an extension, document your calculation and prepare the defense.'],
    milestone: 'Submit a thesis-style manuscript and reproducible derivation notebook. Give a 20-minute oral defense.',
    resources: [['Cheung, Liu & Remmen · Black-hole entropy and extremality', 'https://arxiv.org/abs/1801.08546'],
      ['Donoghue · Leading quantum corrections', 'https://arxiv.org/abs/gr-qc/9405057']]
  }
];

function worksheetPreview(prompt) {
  return worksheetMath[prompt] ?? prompt;
}

const isUndergraduate = document.body.dataset.track === 'undergraduate';
const courses = isUndergraduate ? undergraduateCourses : graduateCourses;
const courseLabel = isUndergraduate ? 'Course' : 'Term';
const track = isUndergraduate ? 'undergraduate' : 'graduate';
const storageKey = moduleCompletionKeys[track];
const storageNote = document.querySelector('#storage-note');
let completed = new Set();
try {
  const saved = JSON.parse(window.phynxtStore.getItem(storageKey) || '[]');
  if (Array.isArray(saved)) {
    completed = new Set(saved.filter(term => Number.isInteger(term) && term >= 1 && term <= courses.length));
  }
} catch {
  storageNote.textContent = 'Saved progress could not be loaded.';
}

const courseList = document.querySelector('#courses');
const expand = document.querySelector('#expand');
const resume = document.querySelector('#continue');

// Add each published recording's URL here alongside its lecture notes.
const lecturesByCourse = {
  1101: [
    {week: 1, title: 'Limits and secant slopes', notes: 'lectures/calculus-i-week-01.html'},
  ],
  9101: [
    {week: 1, title: 'Units, dimensions, and vectors', notes: 'lectures/classical-physics-i-week-01.html'},
  ],
};

function courseLectures(lectures) {
  if (!lectures) return '';
  return `<section class="box">
    <h3>Lectures with Professor Arestia</h3>
    <ul>${lectures.map(({week, title, notes, video}) => `<li>Week ${week} · ${title}
      <div class="link-row"><a href="${notes}">Lecture notes</a>
        ${video ? `<a href="${video}">Watch lecture</a>` : '<span class="note">Video pending</span>'}
      </div></li>`).join('')}</ul>
  </section>`;
}

const rows = courses.map(({title, topics, milestone, resources, diagnostic}, index) => {
  const term = index + 1;
  const code = moduleNumbers[track][index];
  const courseId = track + '-' + term;
  const readingPlan = readingPlans[courseId];
  const sets = weeklyProblemSets[courseId];
  const weekKey = weeklyProgressKey(track, term);
  const worksheetDirectory = 'worksheets/' + track + '/' + String(term).padStart(2, '0');
  const row = document.createElement('details');
  row.id = 'term-' + term;
  const {midterm, final, project} = courseAssessments[index];
  const questions = diagnostic.map((problem, i) => (i + 1) + '. ' + problem).join('\n');
  row.innerHTML = `
    <summary><span class="term">${code}</span><span class="course-title">${title}<span class="done" hidden>✓ Complete</span>
      <span class="summary-percentage">${courseProgress(courseId)}% complete</span></span><span class="toggle" aria-hidden="true"></span></summary>
    <div class="course">
      ${courseLectures(lecturesByCourse[code])}
      <h3>Study plan</h3><ul>${topics.map(topic => `<li>${topic}</li>`).join('')}</ul>
      ${readingPlan?.dedication ? `<aside class="box"><h3>In memory of Alex Flournoy</h3><p>${flournoyDedication}</p><a href="${flournoyMines}">Colorado School of Mines memorial</a></aside>` : ''}
      ${readingPlan ? `<p>${readingPlan.intro}</p>` : ''}
      <h3>Resources</h3><ul>${[...(readingPlan?.resources ?? []), ...resources].map(([name, url]) => `<li><a href="${url}" target="_blank" rel="noopener">${name}</a></li>`).join('')}</ul>
      <h3>${!isUndergraduate && term === 1 ? 'Week 1 diagnostic' : 'Course diagnostic'}</h3>
      <p class="worksheet-link"><a class="quiet" href="${worksheetDirectory}/diagnostic.pdf" target="_blank" rel="noopener">Open diagnostic PDF</a></p>
      <ol>${diagnostic.map(problem => `<li>${worksheetPreview(problem)}</li>`).join('')}</ol>
      <form class="submission">
        <label for="answer-${term}">Your numbered solutions</label>
        <textarea id="answer-${term}" rows="6" required aria-describedby="submission-help-${term}" placeholder="Include your derivation and any checks you tried."></textarea>
        <p id="submission-help-${term}" class="note">Prepare a review message, then paste and send it in the Graduate Thesis Work chat.</p>
        <button class="action" type="submit">Prepare for review</button>
        <output class="note submission-status" role="status"></output>
        <div class="handoff" hidden>
          <label for="review-${term}">Review message</label>
          <textarea id="review-${term}" rows="5" readonly></textarea>
          <button class="quiet copy" type="button">Copy review message</button>
          <a class="quiet chat-link" href="https://chatgpt.com/c/6b0b4f84-aeb0-83e9-9968-0cd95a440aa1" target="_blank" rel="noopener">Open review chat</a>
        </div>
      </form>
      <h3>Weekly problem sets</h3>
      <p class="note">Progress counts 14 weekly problem sets and the course completion checkbox. Marking the course complete after review sets progress to 100%.</p>
      <p>Each set has five problems. Use Python or R where requested, and include your working and checks.</p>
      <div class="assignment-list">
        ${sets.map(({title, minutes, problems}, week) => `
          <details>
            <summary><span class="assignment-heading">Week ${week + 1} · ${title}</span><span class="toggle" aria-hidden="true"></span></summary>
            <div class="assignment-body">
              ${readingPlan?.reading[week] ? `<p class="note"><strong>Reading.</strong> ${readingPlan.reading[week]}</p>` : ''}
              <p class="worksheet-link"><a class="quiet" href="${worksheetDirectory}/week-${String(week + 1).padStart(2, '0')}.pdf" target="_blank" rel="noopener">Open Week ${week + 1} PDF</a></p>
              <p class="note">5 problems · Estimated time ${minutes}</p>
              <ol>${problems.map(([label, prompt]) => `<li><strong>${label}.</strong> ${worksheetPreview(prompt)}</li>`).join('')}</ol>
              <label class="check"><input type="checkbox" data-week="${week + 1}">Mark Week ${week + 1} complete</label>
            </div>
          </details>`).join('')}
      </div>
      <h3>Exams and research project</h3>
      <p><a class="quiet" href="test-out.html?course=${track}-${term}">Open comprehensive test-out exam</a></p>
      ${[['Midterm · Week 7', midterm], ['Final · Week 14', final]].map(([label, prompts]) => `
        <details class="assessment">
          <summary><span class="assignment-heading">${label}</span><span class="toggle" aria-hidden="true"></span></summary>
          <div class="assignment-body"><p>${!isUndergraduate && term === 8 && label.startsWith('Final') ? 'Take-home assessment. Cite your benchmark and include your verification.' : 'Allow about 90 minutes. Use your own code and show your reasoning.'}</p><ol>${prompts.map(prompt => `<li>${prompt}</li>`).join('')}</ol></div>
        </details>`).join('')}
      <details class="assessment">
        <summary><span class="assignment-heading">Research project · ${project[0]}</span><span class="toggle" aria-hidden="true"></span></summary>
        <div class="assignment-body">
          <p>${project[1]}</p>
          <p><strong>Checkpoints.</strong> Write a question and choose a benchmark by Week 4. Run a first comparison by Week 10. Finish the report by Week 14.</p>
          <p><strong>Deliverables.</strong> Submit a report with your derivation, a reproducible Python or R notebook or script, labeled figures, and an explanation of numerical error and model limitations.</p>
        </div>
      </details>
      <h3>Term milestone</h3><p>${milestone}</p>
      <label class="check"><input type="checkbox" data-module-completion aria-label="Mark course ${code} complete">Mark course complete</label>
    </div>`;
  const form = row.querySelector('.submission');
  const answer = row.querySelector('#answer-' + term);
  const review = row.querySelector('#review-' + term);
  const handoff = row.querySelector('.handoff');
  const status = row.querySelector('.submission-status');
  const draftKey = (isUndergraduate
    ? 'quantum-gravity-undergraduate-diagnostic-v1-'
    : 'quantum-gravity-diagnostic-v1-') + term;
  try {
    answer.value = window.phynxtStore.getItem(draftKey) || '';
  } catch {
    status.textContent = 'Draft storage is unavailable in this browser.';
  }
  window.addEventListener('phynxt-state', () => {
    answer.value = window.phynxtStore.getItem(draftKey) || '';
    handoff.hidden = true;
    status.textContent = '';
  });
  answer.addEventListener('input', () => {
    answer.setCustomValidity('');
    handoff.hidden = true;
    status.textContent = '';
    try {
      window.phynxtStore.setItem(draftKey, answer.value);
    } catch {
      status.textContent = 'This draft could not be saved in this browser.';
    }
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const solution = answer.value.trim();
    if (!solution) {
      answer.setCustomValidity('Enter your solutions before preparing them for review.');
      answer.reportValidity();
      return;
    }
    review.value = `Please review my Florida Future Foundation Physics diagnostic for the ${isUndergraduate ? 'undergraduate' : 'graduate'} track, ${courseLabel} ${term}, ${title}. Check each answer, identify the first incorrect step in any derivation, explain how to correct it, and suggest one targeted follow-up exercise.

Diagnostic questions
${questions}

My solutions
${solution}`;
    handoff.hidden = false;
    status.textContent = 'Review message ready. Copy it, open the chat, and paste and send it.';
    row.querySelector('.copy').focus();
  });
  row.querySelector('.copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(review.value);
      status.textContent = 'Copied. Paste and send the message in the review chat.';
    } catch {
      review.focus();
      review.select();
      status.textContent = 'Copy the selected message, then paste and send it in the review chat.';
    }
  });
  const checkbox = row.querySelector('[data-module-completion]');
  const badge = row.querySelector('.done');
  const percentage = row.querySelector('.summary-percentage');
  const weekChecks = [...row.querySelectorAll('[data-week]')];
  function refreshCourse() {
    checkbox.checked = completed.has(term);
    badge.hidden = !checkbox.checked;
    percentage.textContent = courseProgress(courseId) + '% complete';
    const weeks = readCourseWeeks(track, term);
    for (const check of weekChecks) check.checked = weeks.has(Number(check.dataset.week));
  }
  refreshCourse();
  for (const check of weekChecks) {
    check.addEventListener('change', () => {
      const week = Number(check.dataset.week);
      const weeks = readCourseWeeks(track, term);
      if (check.checked) weeks.add(week);
      else weeks.delete(week);
      storageNote.textContent = saveProgressList(weekKey, weeks)
        ? 'See the account saving status above.' : 'Progress could not be saved in this browser.';
      refreshCourse();
    });
  }
  checkbox.addEventListener('change', () => {
    const nextCompleted = readProgressList(storageKey);
    if (checkbox.checked) nextCompleted.add(term);
    else nextCompleted.delete(term);
    storageNote.textContent = saveProgressList(storageKey, nextCompleted)
      ? 'See the account saving status above.' : 'Progress could not be saved in this browser.';
    completed = readProgressList(storageKey);
    refreshCourse();
    updateProgress();
  });
  row.addEventListener('refresh-course', refreshCourse);
  if (isUndergraduate && index % 2 === 0) {
    const heading = document.createElement('h3');
    heading.className = 'semester';
    heading.textContent = 'Semester ' + (index / 2 + 1);
    courseList.append(heading);
  }
  courseList.append(row);
  return row;
});

function updateProgress() {
  document.querySelector('#progress').value = completed.size;
  document.querySelector('#progress-text').textContent = `${completed.size} of ${courses.length} courses complete`;
  const next = rows.findIndex((_, index) => !completed.has(index + 1)) + 1;
  if (next) {
    resume.href = '#term-' + next;
    resume.textContent = (completed.size ? 'Continue to ' : 'Start ') + courseLabel + ' ' + next;
  } else {
    resume.href = isUndergraduate ? 'graduate.html#curriculum' : '#research';
    resume.textContent = isUndergraduate ? 'Open graduate curriculum' : 'Review research track';
  }
}

function openLinkedCourse() {
  const target = rows.find(row => '#' + row.id === location.hash);
  if (target) target.open = true;
}

expand.addEventListener('click', () => {
  const shouldOpen = !rows.every(row => row.open);
  rows.forEach(row => { row.open = shouldOpen; });
});
rows.forEach(row => row.addEventListener('toggle', () => {
  expand.textContent = rows.every(course => course.open) ? 'Collapse all' : 'Expand all';
}));
resume.addEventListener('click', () => {
  const target = rows.find(row => '#' + row.id === resume.hash);
  if (target) target.open = true;
});
function refreshProgress() {
  completed = new Set([...readProgressList(storageKey)].filter(term => Number.isInteger(term) && term >= 1 && term <= courses.length));
  rows.forEach(row => row.dispatchEvent(new Event('refresh-course')));
  updateProgress();
}
window.addEventListener('hashchange', openLinkedCourse);
window.addEventListener('pageshow', refreshProgress);
window.addEventListener('storage', refreshProgress);
updateProgress();
openLinkedCourse();
