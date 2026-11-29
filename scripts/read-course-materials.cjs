// Read the same prompts rendered by the site, without starting the browser UI.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const dist = path.join(__dirname, '..', 'dist');
const read = name => fs.readFileSync(path.join(dist, name), 'utf8');
const courseDefinitions = read('curriculum.js').split('const isUndergraduate')[0];

const materials = {};
for (const track of ['undergraduate', 'graduate']) {
  const script = track === 'graduate' ? 'assignments.js' : 'undergraduate.js';
  const courses = track === 'graduate' ? 'graduateCourses' : 'undergraduateCourses';
  const context = vm.createContext({});
  vm.runInContext(read(script) + '\n' + courseDefinitions, context);
  materials[track] = vm.runInContext(
    courses + '.map(({title, diagnostic}, index) => ({title, diagnostic, weeks: weeklyAssignments[index], assessment: courseAssessments[index]}))',
    context,
  );
}
process.stdout.write(JSON.stringify(materials));
