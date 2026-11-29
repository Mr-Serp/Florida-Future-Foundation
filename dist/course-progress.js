const moduleCompletionKeys = {
  undergraduate: 'quantum-gravity-undergraduate-completed-v1',
  graduate: 'quantum-gravity-completed-terms-v1',
};
const electiveCompletionKey = 'phynxt-electives-completed-v1';

function readProgressList(key) {
  try {
    const value = JSON.parse(window.phynxtStore.getItem(key) || '[]');
    return new Set(Array.isArray(value) ? value : []);
  } catch {
    return new Set();
  }
}

function saveProgressList(key, values) {
  try {
    window.phynxtStore.setItem(key, JSON.stringify([...values]));
    return true;
  } catch {
    return false;
  }
}

// For revised courses, each slot identifies the matching original problem set.
const previousWeekByCurrentWeek = {
  'undergraduate-11': [null, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, null, 14, null],
  'undergraduate-12': [1, 5, 3, 4, 6, 7, 8, 9, 2, 11, null, 13, null, null],
  'undergraduate-14': [1, 2, 14, null, 6, 5, null, 11, 12, 3, 4, 10, 13, 9],
  'graduate-3': [null, null, 1, null, 2, null, null, null, 5, 7, null, null, null, 11],
};

function weeklyProgressKey(level, term) {
  const id = level + '-' + term;
  const version = Object.hasOwn(previousWeekByCurrentWeek, id) ? 'v2' : 'v1';
  return 'phynxt-weekly-completed-' + version + '-' + id;
}

function readCourseWeeks(level, term) {
  const id = level + '-' + term;
  const key = weeklyProgressKey(level, term);
  const previous = previousWeekByCurrentWeek[id];
  if (previous) {
    try {
      if (window.phynxtStore.getItem(key) === null) {
        const oldWeeks = readProgressList('phynxt-weekly-completed-v1-' + id);
        return new Set(previous.flatMap((week, index) => oldWeeks.has(week) && week !== null ? [index + 1] : []));
      }
    } catch {
      return new Set();
    }
  }
  return readProgressList(key);
}

function courseProgress(id) {
  const module = /^(undergraduate|graduate)-(\d+)$/.exec(id);
  if (!module) {
    if (readProgressList(electiveCompletionKey).has(id)) return 100;
    return percentFromWeeks(readProgressList(electiveWeekKey(id)));
  }
  const [, level, term] = module;
  if (readProgressList(moduleCompletionKeys[level]).has(Number(term))) return 100;
  return percentFromWeeks(readCourseWeeks(level, term));
}

function electiveWeekKey(id) {
  return 'phynxt-elective-weeks-v1-' + id;
}

function percentFromWeeks(weeks) {
  const count = [...weeks].filter(n => Number.isInteger(n) && n >= 1 && n <= 14).length;
  return Math.round(count / 15 * 100);
}

function renderProgress(element, value) {
  element.querySelector('progress').value = value;
  element.querySelector('.percentage').textContent = value + '% complete';
}

function refreshCatalogProgress() {
  document.querySelectorAll('[data-course-progress]').forEach(element => {
    renderProgress(element, courseProgress(element.dataset.courseProgress));
  });
}

refreshCatalogProgress();
window.addEventListener('pageshow', refreshCatalogProgress);
window.addEventListener('storage', refreshCatalogProgress);

const electiveCheck = document.querySelector('[data-elective-completion]');
if (electiveCheck) {
  const id = electiveCheck.dataset.electiveCompletion;
  const weekChecks = document.querySelectorAll('[data-elective-week]');
  const weekKey = electiveWeekKey(id);
  function refreshCourseChecks() {
    electiveCheck.checked = readProgressList(electiveCompletionKey).has(id);
    const weeks = readProgressList(weekKey);
    weekChecks.forEach(check => { check.checked = weeks.has(Number(check.dataset.electiveWeek)); });
  }
  refreshCourseChecks();
  window.addEventListener('pageshow', refreshCourseChecks);
  window.addEventListener('storage', refreshCourseChecks);
  weekChecks.forEach(check => {
    check.addEventListener('change', () => {
      const weeks = readProgressList(weekKey);
      const week = Number(check.dataset.electiveWeek);
      if (check.checked) weeks.add(week);
      else weeks.delete(week);
      const saved = saveProgressList(weekKey, weeks);
      document.querySelector('#elective-save-status').textContent = saved ? '' : 'Progress could not be saved in this browser.';
      refreshCourseChecks();
      refreshCatalogProgress();
    });
  });
  electiveCheck.addEventListener('change', () => {
    const passes = readProgressList(electiveCompletionKey);
    if (electiveCheck.checked) passes.add(id);
    else passes.delete(id);
    if (saveProgressList(electiveCompletionKey, passes)) {
      document.querySelector('#elective-save-status').textContent = '';
      refreshCatalogProgress();
    } else {
      electiveCheck.checked = !electiveCheck.checked;
      document.querySelector('#elective-save-status').textContent = 'Progress could not be saved in this browser.';
    }
  });
}
