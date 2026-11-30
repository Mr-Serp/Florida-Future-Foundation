const examId = new URLSearchParams(location.search).get('course');
const isModule = Object.hasOwn(moduleExams, examId);
const currentExam = isModule ? moduleExams[examId] : Object.hasOwn(catalogExams, examId) ? catalogExams[examId] : null;
const heading = document.querySelector('#exam-title');

if (!currentExam) {
  document.querySelector('#exam-missing').hidden = false;
} else {
  initializeExam(currentExam);
}

function initializeExam({title, placement, back, prompts}) {
  document.title = title + ' Test-out Exam · Florida Future Foundation';
  heading.textContent = title;
  const track = document.querySelector('#exam-placement');
  track.textContent = placement ? 'Comprehensive test-out exam · ' + placement : 'Comprehensive test-out exam';
  const returnLink = document.querySelector('#back-to-course');
  returnLink.href = back;
  returnLink.hidden = false;
  const questions = document.querySelector('#exam-questions');
  prompts.forEach(prompt => {
    const item = document.createElement('li');
    if (Object.hasOwn(worksheetMath, prompt)) item.innerHTML = worksheetMath[prompt];
    else item.textContent = prompt;
    questions.append(item);
  });

  document.querySelector('#exam').hidden = false;
  const completion = document.querySelector('#module-completion');
  completion.hidden = !isModule && examId === 'quantum-gravity';
  if (!isModule) completion.textContent = 'After review, return to the course page to record a reviewed test-out pass.';
  document.querySelector('#print-exam').addEventListener('click', () => window.print());

  const form = document.querySelector('#exam-review-form');
  const solution = document.querySelector('#exam-solutions');
  const review = document.querySelector('#exam-review');
  const handoff = document.querySelector('#exam-handoff');
  const copy = document.querySelector('#copy-exam');
  const status = document.querySelector('#exam-status');
  const draftKey = 'phynxt-test-out-draft-v1-' + examId;
  try {
    solution.value = window.phynxtStore.getItem(draftKey) || '';
  } catch {
    status.textContent = 'Draft storage is unavailable in this browser.';
  }
  window.addEventListener('phynxt-state', () => {
    solution.value = window.phynxtStore.getItem(draftKey) || '';
    handoff.hidden = true;
    status.textContent = '';
  });
  solution.addEventListener('input', () => {
    solution.setCustomValidity('');
    handoff.hidden = true;
    status.textContent = '';
    try {
      window.phynxtStore.setItem(draftKey, solution.value);
    } catch {
      status.textContent = 'This draft could not be saved in this browser.';
    }
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const answer = solution.value.trim();
    if (!answer) {
      solution.setCustomValidity('Enter your numbered solutions before preparing them for review.');
      solution.reportValidity();
      return;
    }
    const labeledQuestions = prompts.map((question, index) => (index + 1) + '. ' + question).join('\n');
    review.value = `Please review my Florida Future Foundation comprehensive test-out exam for ${title}${placement ? ' (' + placement + ')' : ''}. Score each question out of 20: 8 for the result or proposal, 8 for reasoning, and 4 for a relevant check, limitation, or interpretation. Explain any deductions, total the score out of 100, and state whether it meets the 80/100 benchmark. Suggest targeted work for any gaps.

Questions
${labeledQuestions}

My solutions
${answer}`;
    handoff.hidden = false;
    status.textContent = 'Review message ready. Copy it, then paste and send it in the review chat.';
    copy.focus();
  });
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(review.value);
      status.textContent = 'Copied. Paste and send the message in the review chat.';
    } catch {
      review.focus();
      review.select();
      status.textContent = 'Copy the selected message, then paste and send it in the review chat.';
    }
  });
}
