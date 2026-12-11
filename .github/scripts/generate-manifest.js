const fs = require('fs');
const path = require('path');

const root = process.cwd();
const skipRootDirs = new Set(['node_modules']);
const skipInnerDirs = new Set(['node_modules', 'Quiz', 'Quizes', 'Practical', 'Practicals']);
const hiddenFiles = new Set(['note.md', 'node.md', 'teachersnode.md']);

const natSort = (a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });

function humanizeTitle(filename) {
  const lower = filename.toLowerCase();
  if (lower === 'overview.md') return 'Course Overview';
  if (lower === 'study.md' || lower === 'study.json') return 'Study Guide';
  if (lower === 'quiz.md' || lower === 'quiz.json') return 'Quiz Guide';
  if (lower === 'what-to-remember.md' || lower === 'what-to-remember.json') return 'What To Remember';
  if (lower === 'questions.json') return 'All Questions';
  if (lower === 'midterm-full.json') return 'Midterm — Full Guide';
  if (lower === 'midterm-shortcut.json') return 'Midterm — Shortcut';
  if (lower === 'final-full.json') return 'Final — Full Guide';
  if (lower === 'final-shortcut.json') return 'Final — Shortcut';
  const base = filename
    .replace(/\.(md|pdf|json|pptx|html)$/i, '')
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const normalized = /^[A-Z0-9\s]+$/.test(base) ? base.toLowerCase() : base;
  const expanded = normalized.replace(/^w0*(\d+)\b/i, (_, n) => 'Week ' + n.padStart(2, '0'));
  return expanded.replace(/\b\w/g, c => c.toUpperCase());
}

function rankFile(name) {
  const lower = name.toLowerCase();
  if (lower === 'overview.md') return 0;
  if (lower === 'midterm-full.json' || lower === 'final-full.json') return 0;
  if (lower === 'study.md' || lower === 'study.json' || lower === 'midterm-shortcut.json' || lower === 'final-shortcut.json') return 1;
  if (lower === 'quiz.md' || lower === 'quiz.json') return 2;
  if (lower === 'what-to-remember.md' || lower === 'what-to-remember.json') return 3;
  if (lower === 'questions.json') return 4;
  return 5;
}

function rankGroup(name) {
  const lower = String(name).toLowerCase();
  if (lower === 'course' || lower === 'general') return 0;
  if (lower === 'slides') return 2;
  if (lower === 'extra') return 3;
  return 1;
}

function walkAssets(dir, subjectRoot, assets) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || skipInnerDirs.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkAssets(full, subjectRoot, assets);
    } else if (/\.(md|mmd|html?)$/i.test(entry.name)) {
      assets.push(path.relative(subjectRoot, full).split(path.sep).join('/'));
    }
  }
}

function walkSubject(dir, subjectRoot, groupMap, assets) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || skipInnerDirs.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name.startsWith('_')) {
        walkAssets(full, subjectRoot, assets);
      } else {
        walkSubject(full, subjectRoot, groupMap, assets);
      }
    } else if (/\.(md|pdf|json|pptx|html)$/i.test(entry.name)) {
      if (hiddenFiles.has(entry.name.toLowerCase())) continue;
      const relFromSubject = path.relative(subjectRoot, full).split(path.sep).join('/');
      const segs = relFromSubject.split('/');
      const groupName = segs.length > 1 ? segs.slice(0, -1).join(' / ') : 'Course';
      if (!groupMap.has(groupName)) groupMap.set(groupName, []);
      const type = /\.pdf$/i.test(entry.name)
        ? 'pdf'
        : (/\.html$/i.test(entry.name) ? 'html' : (/\.pptx$/i.test(entry.name) ? 'pptx' : (/\.json$/i.test(entry.name) ? 'json' : 'md')));
      groupMap.get(groupName).push({
        title: humanizeTitle(entry.name),
        name: entry.name,
        path: relFromSubject,
        type
      });
    }
  }
}

const topEntries = fs.readdirSync(root, { withFileTypes: true })
  .filter(e => e.isDirectory() && !e.name.startsWith('.') && !e.name.startsWith('_') && !skipRootDirs.has(e.name))
  .sort((a, b) => natSort(a.name, b.name));

const subjects = [];
const subjectMarkerDirs = new Set([
  'slides', 'midterm', 'final', 'extra', 'quiz', 'quizes', 'practical', 'practicals', '_components'
]);

function buildSubject(subjectRoot, name, ancestors) {
  const groupMap = new Map();
  const assets = [];
  walkSubject(subjectRoot, subjectRoot, groupMap, assets);
  if (groupMap.size === 0) return;

  const groups = Array.from(groupMap.entries())
    .sort((a, b) => (rankGroup(a[0]) - rankGroup(b[0])) || natSort(a[0], b[0]))
    .map(([gName, files]) => ({
      name: gName,
      files: files.sort((a, b) => (rankFile(a.name) - rankFile(b.name)) || natSort(a.title, b.title))
    }));

  assets.sort(natSort);
  const year = ancestors[0] && /^\d{4}$/.test(ancestors[0]) ? ancestors[0] : '';
  const term = ancestors.slice(1).join(' / ');
  const entry = {
    name,
    path: [...ancestors, name].join('/'),
    folders: ancestors
  };
  if (year) entry.year = year;
  if (term) entry.term = term;
  entry.groups = groups;
  entry.assets = assets;
  subjects.push(entry);
}

function isSubjectDir(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    if (e.name.startsWith('.')) continue;
    if (e.isDirectory() && subjectMarkerDirs.has(e.name.toLowerCase())) return true;
    if (e.isFile() && /\.(md|pdf|json|pptx|html)$/i.test(e.name) && !hiddenFiles.has(e.name.toLowerCase())) {
      return true;
    }
  }
  return false;
}

function discoverSubjects(dir, ancestors) {
  const dirs = fs.readdirSync(dir, { withFileTypes: true })
    .filter(e => e.isDirectory() && !e.name.startsWith('.') && !e.name.startsWith('_') && !skipRootDirs.has(e.name))
    .sort((a, b) => {
      if (ancestors.length === 0) {
        const ay = /^\d{4}$/.test(a.name) ? 0 : 1;
        const by = /^\d{4}$/.test(b.name) ? 0 : 1;
        if (ay !== by) return ay - by;
        if (ay === 0) return natSort(b.name, a.name);
      }
      return natSort(a.name, b.name);
    });

  for (const d of dirs) {
    const full = path.join(dir, d.name);
    if (ancestors.length > 0 && isSubjectDir(full)) {
      buildSubject(full, d.name, ancestors);
    } else if (ancestors.length === 0 && !/^\d{4}$/.test(d.name) && isSubjectDir(full)) {
      buildSubject(full, d.name, []);
    } else {
      discoverSubjects(full, [...ancestors, d.name]);
    }
  }
}

discoverSubjects(root, []);

const manifest = {
  generatedAt: new Date().toISOString(),
  subjects
};

fs.writeFileSync(path.join(root, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');
console.log('Generated manifest.json with', subjects.length, 'subject(s).');
for (const s of subjects) {
  console.log(' -', s.name, '| groups:', s.groups.map(g => `${g.name}:${g.files.length}`).join(', '), '| assets:', s.assets.length);
}
