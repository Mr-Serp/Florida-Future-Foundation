const diagnosticForm = document.querySelector('#diagnostic-review-form');
const diagnosticSolutions = diagnosticForm.querySelector('#diagnostic-solutions');
const diagnosticMessage = diagnosticForm.querySelector('#diagnostic-message');
const diagnosticHandoff = diagnosticForm.querySelector('.handoff');
const diagnosticStatus = diagnosticForm.querySelector('.submission-status');
const copyDiagnostic = diagnosticForm.querySelector('.copy');
const diagnosticDraftKey = 'phynxt-diagnostic-draft-v1-' + diagnosticForm.dataset.course;

try {
  diagnosticSolutions.value = window.phynxtStore.getItem(diagnosticDraftKey) || '';
} catch {
  diagnosticStatus.textContent = 'Draft storage is unavailable in this browser.';
}

diagnosticSolutions.addEventListener('input', () => {
  diagnosticSolutions.setCustomValidity('');
  diagnosticHandoff.hidden = true;
  diagnosticStatus.textContent = '';
  try {
    window.phynxtStore.setItem(diagnosticDraftKey, diagnosticSolutions.value);
  } catch {
    diagnosticStatus.textContent = 'This draft could not be saved in this browser.';
  }
});

diagnosticForm.addEventListener('submit', event => {
  event.preventDefault();
  const solutions = diagnosticSolutions.value.trim();
  if (!solutions) {
    diagnosticSolutions.setCustomValidity('Enter your numbered solutions before preparing them for review.');
    diagnosticSolutions.reportValidity();
    return;
  }

  const questions = JSON.parse(diagnosticForm.dataset.prompts)
    .map((prompt, index) => (index + 1) + '. ' + prompt).join('\n');
  diagnosticMessage.value = [
    'Please review my Florida Future Foundation diagnostic for ' + diagnosticForm.dataset.title + '.',
    'Check each answer, explain how to correct the first error in each solution, and suggest a targeted follow-up exercise.',
    '\nDiagnostic questions\n' + questions,
    '\nMy solutions\n' + solutions,
  ].join('\n');
  diagnosticHandoff.hidden = false;
  diagnosticStatus.textContent = 'Review message ready. Copy it, then paste and send it in the review chat.';
  copyDiagnostic.focus();
});

copyDiagnostic.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(diagnosticMessage.value);
    diagnosticStatus.textContent = 'Copied. Paste and send the message in the review chat.';
  } catch {
    diagnosticMessage.focus();
    diagnosticMessage.select();
    diagnosticStatus.textContent = 'Copy the selected message, then paste and send it in the review chat.';
  }
});

window.addEventListener('phynxt-state', () => {
  diagnosticSolutions.value = window.phynxtStore.getItem(diagnosticDraftKey) || '';
  diagnosticHandoff.hidden = true;
  diagnosticStatus.textContent = '';
});
