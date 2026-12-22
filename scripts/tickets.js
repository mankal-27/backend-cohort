#!/usr/bin/env node
// Jira-style tickets for the cohort. Each ticket is a Markdown file in tickets/<week>/.
// Usage: npm run ticket -- <command>   (see `npm run ticket -- help`)
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const TICKETS = path.join(ROOT, 'tickets');
const SEED = path.join(__dirname, 'tickets-seed.json');
const STATUSES = ['To Do', 'In Progress', 'In Review', 'Done', 'Blocked'];
const today = () => {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
};

// ---------- reading and writing ticket files ----------

function parse(file) {
  const text = fs.readFileSync(file, 'utf8');
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  const meta = {};
  if (m) for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  const boxes = (text.match(/^- \[[ x]\] /gm) || []);
  const acSection = (text.split('## Acceptance criteria')[1] || '').split('\n## ')[0];
  const acOpen = (acSection.match(/^- \[ \] .*/gm) || []).map((s) => s.slice(6));
  return { file, text, meta, boxes: boxes.length, ticked: boxes.filter((b) => b.includes('[x]')).length, acOpen };
}

function all() {
  if (!fs.existsSync(TICKETS)) return [];
  const out = [];
  for (const dir of fs.readdirSync(TICKETS).sort(byWeek)) {
    const full = path.join(TICKETS, dir);
    if (!fs.statSync(full).isDirectory()) continue;
    for (const f of fs.readdirSync(full).filter((f) => /^BC-\d+.*\.md$/.test(f))) out.push(parse(path.join(full, f)));
  }
  return out.sort((a, b) => num(a.meta.key) - num(b.meta.key));
}
const num = (key) => Number(String(key).replace(/\D/g, ''));
function byWeek(a, b) { return (Number(a.replace(/\D/g, '')) || 0) - (Number(b.replace(/\D/g, '')) || 0); }

function find(key) {
  if (!key) die('Give a ticket key, for example: BC-133');
  const k = key.toUpperCase().startsWith('BC-') ? key.toUpperCase() : 'BC-' + key;
  const t = all().find((x) => x.meta.key === k);
  if (!t) die(`No ticket ${k}. Run: npm run board`);
  return t;
}

function setStatus(t, status, note) {
  let text = t.text.replace(/^status: .*$/m, 'status: ' + status);
  const line = `- ${today()}: ${note || 'Moved to ' + status}`;
  text = text.includes('## Activity') ? text.replace(/## Activity\n/, `## Activity\n${line}\n`) : text + `\n## Activity\n${line}\n`;
  fs.writeFileSync(t.file, text);
  return parse(t.file);
}

function die(msg) { console.error(msg); process.exit(1); }

// ---------- creating tickets from the course ----------

const slug = (s) => s.toLowerCase().replace(/[`'"():,]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48);
const round15 = (m) => Math.max(15, Math.round(m / 15) * 15);
const fmtMin = (m) => (m >= 60 ? (m / 60).toFixed(m % 60 ? 1 : 0) + 'h' : m + 'm');

function ticketsFor(mod) {
  const isClass = mod.id[0] === 'c';
  const base = isClass ? Number(mod.id.slice(1).replace('.', '')) * 10 : Number(mod.id.slice(1)) * 100;
  const epic = `${mod.code}: ${mod.title}`;
  const folder = mod.as.folder;
  const steps = mod.as.steps;
  const buildMin = Math.max(isClass ? 30 : 60, round15((mod.hours * 60 * (isClass ? 0.55 : 0.6)) / steps.length));
  const owner = assignCriteria(steps, mod.as.accept);
  const reads = mod.read.slice(0, 3).map(([t, u]) => `- [${t}](${u})`).join('\n');
  const list = [];
  let n = base + 1;

  list.push({
    key: 'BC-' + n++, type: 'Story', priority: 'High', estimate: mod.lesson ? '1h' : '1.5h',
    title: mod.lesson ? `Study the lesson: ${mod.code}` : `Study the material: ${mod.code}`,
    description: `Learn the concepts behind ${epic} before writing code.\n\n` +
      (mod.lesson ? 'Read the lesson in the cohort tracker, one section at a time, and answer each "Check yourself" question before revealing it.'
        : 'Work through the official reading list below, in order. Note one question per reading to ask in review.'),
    ac: [...mod.obj.map((o) => 'I can: ' + o.charAt(0).toLowerCase() + o.slice(1)),
      ...(mod.lesson ? mod.lesson.filter((h) => h !== 'Summary').map((h) => 'Section read: ' + h) : [])],
    read: mod.read.map(([t, u]) => `- [${t}](${u})`).join('\n'),
  });

  steps.forEach((step, i) => {
    list.push({
      key: 'BC-' + n++, type: 'Task', priority: i === 0 ? 'High' : 'Medium', estimate: fmtMin(buildMin),
      title: titleOf(step),
      description: `Part of ${epic}.\n\n**Do this:** ${step}\n\n**Assignment goal:** ${mod.as.brief}\n\nWork in \`${folder}\`. Write the code yourself; use \`check\` in Claude Code when you want feedback.`,
      ac: [...mod.as.accept.filter((_, j) => owner[j] === i),
        'The code for this step is in `' + folder + '` and runs without errors',
        'Edge cases and errors are handled, not just the happy path',
        'Any number or output this step produces is recorded in the README "My results" section'],
      read: reads,
    });
  });

  list.push({
    key: 'BC-' + n++, type: 'Task', priority: 'Medium', estimate: '30m',
    title: 'Interview check: answer in your own words',
    description: `Answer the ${epic} interview questions in \`${folder}/README.md\`, without looking at notes first. Then compare with the docs and fix anything wrong.`,
    ac: mod.q.map((q) => 'Answered: ' + q),
    read: reads,
  });

  list.push({
    key: 'BC-' + n++, type: 'Story', priority: 'High', estimate: '30m',
    title: `Review and close ${mod.code}`,
    description: `Final review of ${epic}. Every item in the class "Done when" list must be true before this ticket is Done.\n\nType \`review ${mod.id.slice(1)}\` in Claude Code, fix what it finds, then mark the class done and push.`,
    ac: [...mod.as.accept, 'Stretch goal attempted (optional): ' + (mod.as.stretch[0] || 'none'),
      '`npm test` passes', '`npm run done -- ' + (isClass ? mod.id.slice(1) : mod.id) + '` run and pushed'],
    read: '',
  });

  return list.map((t) => ({ ...t, epic, week: mod.week, folder, classId: isClass ? mod.id.slice(1) : mod.id }));
}

const STOP = new Set('the and with your that this from then into each when have does what will about using after before than every show shows only their there which'.split(' '));
const words = (s) => new Set(s.toLowerCase().match(/[a-z0-9_.]+/g).filter((w) => w.length > 3 && !STOP.has(w)));
// Give each "Done when" item to the step whose wording it overlaps most (needs 2+ shared words).
function assignCriteria(steps, accept) {
  const sw = steps.map(words);
  return accept.map((a) => {
    const aw = words(a);
    let best = -1, score = 1;
    sw.forEach((w, i) => { const n = [...aw].filter((x) => w.has(x)).length; if (n > score) { score = n; best = i; } });
    return best;
  });
}
function titleOf(step) {
  const t = step.replace(/\s+/g, ' ').trim();
  if (t.length <= 72) return t;
  const cut = t.slice(0, 72);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:(]$/, '') + '…';
}

function render(t, status, activity) {
  const box = (s) => `- [${status === 'Done' ? 'x' : ' '}] ${s}`;
  return `---
key: ${t.key}
title: ${t.title}
epic: ${t.epic}
type: ${t.type}
status: ${status}
priority: ${t.priority}
estimate: ${t.estimate}
week: ${t.week}
folder: ${t.folder}
---

# ${t.key}: ${t.title}

**Epic:** ${t.epic} · **Type:** ${t.type} · **Priority:** ${t.priority} · **Estimate:** ${t.estimate}

## Description

${t.description}

## Acceptance criteria

${t.ac.map(box).join('\n')}
${t.read ? `\n## Read first (official docs)\n\n${t.read}\n` : ''}
## Definition of done

${box('Every acceptance criterion above is ticked')}
${box('`check` in Claude Code reports no bugs')}
${box(`Pushed: \`npm run push -- "<what you did>"\` (tags the commit [${t.key}])`)}

## Activity
${activity.map((a) => `- ${a}`).join('\n')}
`;
}

function init(opts) {
  const seed = JSON.parse(fs.readFileSync(SEED, 'utf8'));
  const statuses = opts.statuses || {};
  let made = 0, kept = 0;
  for (const mod of seed) {
    for (const t of ticketsFor(mod)) {
      const dir = path.join(TICKETS, 'week-' + String(t.week).padStart(2, '0'));
      fs.mkdirSync(dir, { recursive: true });
      if (fs.readdirSync(dir).some((f) => f.startsWith(t.key + '-') || f === t.key + '.md')) { kept++; continue; }
      const done = fs.existsSync(path.join(ROOT, t.folder, 'DONE'));
      const status = statuses[t.key] || (done ? 'Done' : 'To Do');
      const act = [`${today()}: Created`];
      if (status !== 'To Do') act.unshift(`${today()}: Imported as ${status}${done ? ' (class already marked done)' : ''}`);
      fs.writeFileSync(path.join(dir, `${t.key}-${slug(t.title)}.md`), render(t, status, act));
      made++;
    }
  }
  console.log(`Tickets created: ${made}. Already existed (left alone): ${kept}.`);
  board({});
}

// ---------- views ----------

function board(opts) {
  const ts = all();
  if (!ts.length) die('No tickets yet. Run: npm run ticket -- init');
  writeBoardMd(ts);
  const active = new Set(ts.filter((t) => t.meta.status !== 'Done').map((t) => t.meta.epic));
  const epics = opts.all ? [...new Set(ts.map((t) => t.meta.epic))] : [...active].slice(0, 2);
  const done = ts.filter((t) => t.meta.status === 'Done').length;
  console.log(`\nBACKEND COHORT BOARD   ${done}/${ts.length} done   (full board: tickets/BOARD.md)\n`);
  for (const epic of epics) {
    const mine = ts.filter((t) => t.meta.epic === epic);
    console.log(`== ${epic}`);
    for (const s of STATUSES) {
      const col = mine.filter((t) => t.meta.status === s);
      if (!col.length) continue;
      console.log(`  ${s.toUpperCase()}`);
      for (const t of col) console.log(`    ${t.meta.key.padEnd(7)} ${t.meta.title.slice(0, 58).padEnd(58)} ${t.meta.estimate.padStart(4)}  ${t.ticked}/${t.boxes}`);
    }
    console.log('');
  }
  const inProg = ts.filter((t) => t.meta.status === 'In Progress');
  if (inProg.length) console.log('Working on: ' + inProg.map((t) => t.meta.key).join(', '));
  else { const n = nextTicket(ts); if (n) console.log(`Next up: ${n.meta.key} ${n.meta.title}   ->  npm run ticket -- start ${n.meta.key}`); }
}

function writeBoardMd(ts) {
  const lines = ['# Backend cohort board', '', `_Generated by \`npm run board\` on ${today()}. Edit ticket files, not this file._`, ''];
  for (const s of ['In Progress', 'In Review', 'Blocked']) {
    const col = ts.filter((t) => t.meta.status === s);
    if (col.length) lines.push(`## ${s}`, '', ...col.map((t) => `- [${t.meta.key}](${path.relative(TICKETS, t.file)}) ${t.meta.title} (${t.ticked}/${t.boxes})`), '');
  }
  lines.push('## All tickets by epic', '');
  for (const epic of [...new Set(ts.map((t) => t.meta.epic))]) {
    const mine = ts.filter((t) => t.meta.epic === epic);
    const d = mine.filter((t) => t.meta.status === 'Done').length;
    lines.push(`### ${epic} (${d}/${mine.length} done)`, '', '| Key | Ticket | Status | Est. | Checks |', '| --- | --- | --- | --- | --- |');
    for (const t of mine) lines.push(`| [${t.meta.key}](${path.relative(TICKETS, t.file)}) | ${t.meta.title} | ${t.meta.status} | ${t.meta.estimate} | ${t.ticked}/${t.boxes} |`);
    lines.push('');
  }
  fs.writeFileSync(path.join(TICKETS, 'BOARD.md'), lines.join('\n'));
}

function nextTicket(ts) { return ts.find((t) => t.meta.status === 'To Do'); }

// ---------- commands ----------

const cmds = {
  help() {
    console.log(`Ticket commands (npm run ticket -- <command>):
  board [--all]          Kanban view of the current epics (npm run board)
  next                   The next To Do ticket
  show BC-133            Print a ticket
  start BC-133           To Do -> In Progress
  review BC-133          In Progress -> In Review (then type "check" in Claude Code)
  tick BC-133 [2|1,3|1-4|all]    List checkboxes, or tick them by number
  untick BC-133 2        Untick a checkbox
  done BC-133 [--force]  -> Done (refuses while acceptance criteria are unticked)
  block BC-133 "why"     -> Blocked, with the reason
  reopen BC-133          -> In Progress
  list [status]          e.g. list "In Progress"
  init                   Create tickets for the course (never overwrites existing ones)`);
  },
  init() { init({ statuses: parseStatusArgs(process.argv.slice(3)) }); },
  board() { board({ all: process.argv.includes('--all') }); },
  next() {
    const t = nextTicket(all());
    if (!t) return console.log('Nothing left To Do.');
    console.log(`${t.meta.key}: ${t.meta.title}\n${path.relative(ROOT, t.file)}\nStart it: npm run ticket -- start ${t.meta.key}`);
  },
  show(key) { console.log(find(key).text); },
  start(key) {
    const t = find(key);
    const others = all().filter((x) => x.meta.status === 'In Progress' && x.meta.key !== t.meta.key);
    if (others.length) console.log(`Note: also In Progress: ${others.map((x) => x.meta.key).join(', ')}. Finishing one at a time is faster.`);
    setStatus(t, 'In Progress', 'Started');
    console.log(`${t.meta.key} is In Progress: ${t.meta.title}\nOpen: ${path.relative(ROOT, t.file)}\nYour pushes will be tagged [${t.meta.key}].`);
  },
  review(key) {
    const t = setStatus(find(key), 'In Review', 'Ready for review');
    console.log(`${t.meta.key} is In Review. In Claude Code, type: check  (or: review ${t.meta.key})`);
  },
  done(key) {
    const t = find(key);
    if (t.acOpen.length && !process.argv.includes('--force')) {
      console.log(`${t.meta.key} still has ${t.acOpen.length} unticked acceptance criteria:`);
      t.acOpen.forEach((a) => console.log('  - [ ] ' + a));
      die('Tick them in the ticket file ( - [x] ), or use --force if they truly do not apply.');
    }
    setStatus(t, 'Done', 'Done');
    console.log(`${t.meta.key} is Done.`);
    const n = nextTicket(all());
    if (n) console.log(`Next up: ${n.meta.key} ${n.meta.title}   ->  npm run ticket -- start ${n.meta.key}`);
  },
  tick(key) { tickCmd(key, true); },
  untick(key) { tickCmd(key, false); },
  block(key) {
    const why = process.argv.slice(4).join(' ') || 'no reason given';
    setStatus(find(key), 'Blocked', 'Blocked: ' + why);
    console.log(`${key.toUpperCase()} is Blocked: ${why}`);
  },
  reopen(key) { setStatus(find(key), 'In Progress', 'Reopened'); console.log(`${key.toUpperCase()} is In Progress again.`); },
  list(status) {
    for (const t of all().filter((t) => !status || t.meta.status.toLowerCase() === status.toLowerCase()))
      console.log(`${t.meta.key.padEnd(7)} ${t.meta.status.padEnd(12)} ${t.meta.title}`);
  },
};

// List a ticket's checkboxes with numbers, or tick/untick the given numbers ("2", "1,3", "1-4", "all").
function tickCmd(key, on) {
  const t = find(key);
  const lines = t.text.split('\n');
  const idx = lines.map((l, i) => (/^- \[[ x]\] /.test(l) ? i : -1)).filter((i) => i >= 0);
  const spec = process.argv[4];
  if (!spec) {
    console.log(`${t.meta.key}: ${t.meta.title}`);
    idx.forEach((i, n) => console.log(`  ${String(n + 1).padStart(2)}. ${lines[i]}`));
    console.log(`\nTick:   npm run ticket -- tick ${t.meta.key} 2      (or 1,3  or 1-4  or all)`);
    console.log(`Untick: npm run ticket -- untick ${t.meta.key} 2`);
    return;
  }
  const pick = new Set();
  for (const part of spec.split(',')) {
    if (part === 'all') idx.forEach((_, n) => pick.add(n + 1));
    else if (/^\d+-\d+$/.test(part)) { const [a, b] = part.split('-').map(Number); for (let n = a; n <= b; n++) pick.add(n); }
    else if (/^\d+$/.test(part)) pick.add(Number(part));
    else die(`Don't understand "${part}". Use numbers like 2, 1,3, 1-4 or all.`);
  }
  const changed = [];
  for (const n of pick) {
    const i = idx[n - 1];
    if (i === undefined) die(`${t.meta.key} has only ${idx.length} checkboxes. Run: npm run ticket -- tick ${t.meta.key}`);
    lines[i] = lines[i].replace(/^- \[[ x]\] /, on ? '- [x] ' : '- [ ] ');
    changed.push(lines[i].slice(6));
  }
  fs.writeFileSync(t.file, lines.join('\n'));
  const u = parse(t.file);
  changed.forEach((c) => console.log(`  ${on ? '[x]' : '[ ]'} ${c}`));
  console.log(`${t.meta.key}: ${u.ticked}/${u.boxes} ticked${u.acOpen.length ? `, ${u.acOpen.length} acceptance criteria still open` : ', all acceptance criteria ticked'}.`);
}

function parseStatusArgs(args) {
  const out = {};
  for (const a of args) { const m = a.match(/^(BC-\d+)=(.+)$/i); if (m) out[m[1].toUpperCase()] = m[2]; }
  return out;
}

function inProgressKeys() { return all().filter((t) => t.meta.status === 'In Progress').map((t) => t.meta.key); }

module.exports = { inProgressKeys };

if (require.main === module) {
  const [cmd, arg] = process.argv.slice(2);
  (cmds[cmd] || cmds.help)(arg);
}
