#!/usr/bin/env node
import { mkdir, readFile, realpath, stat, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { basename, join, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

export const lanes = Object.freeze({
  'dark-center': 'Dark Center / Karanlık Merkez',
  'light-center': 'Light Center / Aydınlık Merkez',
  'human-center': 'Human Center / İnsan Merkezi',
  'dark-light-human-center': 'Three Centers Together / Üç Merkez Birlikte',
  'free-center': 'Free / As Oneself · Serbest / Merkezsiz',
});
const keys = Object.keys(lanes);
const topicPattern = /^NA-\d{11}$/;
const roundPattern = /^rand-(?!0000)\d{4}$/;
const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const digest = v => createHash('sha256').update(v).digest('hex');
const fail = message => { throw new Error(message); };
const isSlug = v => typeof v === 'string' && slug.test(v);
const nonempty = v => typeof v === 'string' && v.trim().length > 0;
const parse = bytes => JSON.parse(bytes.toString('utf8'));
const json = data => JSON.stringify(data, null, 2) + '\n';
const writeNew = (p, v) => writeFile(p, v, { flag: 'wx' });
const nav = () => keys.map(key => '- [' + lanes[key] + '](' + key + '/README.md)').join('\n');
const roundName = n => 'rand-' + String(n).padStart(4, '0');

async function safeRead(dir, name) {
  if (typeof name !== 'string' || !/^[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*\.[A-Za-z0-9]+$/.test(name))
    fail('Invalid relative artifact path: ' + name);
  const base = await realpath(dir);
  const path = await realpath(join(base, name));
  if (!path.startsWith(base + sep)) fail('Artifact escapes round: ' + name);
  const metadata = await stat(path);
  if (!metadata.isFile() || metadata.size > 2 * 1024 * 1024) fail('Invalid artifact size/type: ' + name);
  const bytes = await readFile(path);
  if (!nonempty(bytes.toString('utf8'))) fail('Empty artifact: ' + name);
  return bytes;
}

function identity(topic, round) {
  if (!topicPattern.test(topic) || !roundPattern.test(round)) fail('Expected NA-<11 digits> and rand-<four digits>');
  return Number(round.slice(5));
}

function pinnedPrevious(url, topic, round) {
  const u = new URL(url);
  const prefix = '/human-centered-computing/nextagora/blob/';
  const suffix = '/' + topic + '/rands/' + round + '/HANDOFF.json';
  if (u.origin !== 'https://github.com' || u.username || u.password || u.search || u.hash
      || !u.pathname.startsWith(prefix) || !u.pathname.endsWith(suffix))
    fail('Previous packet must be a pinned NextAgora GitHub blob URL for this topic and round');
  const commit = u.pathname.slice(prefix.length, -suffix.length);
  if (!/^[a-f0-9]{40}$/.test(commit)) fail('Previous packet URL must name a full Git commit, not a branch');
  return u.href;
}

function initialManifest(topic, round, previous) {
  return {
    schemaVersion: 1, topic, round, status: 'open',
    mode: 'multi-model', commonInput: 'INPUT.md', prior: previous, participants: [], providerAttempts: [],
    contributions: [],
    lanes: Object.fromEntries(keys.map(k => [k, { status: 'no-verified-contribution' }])),
    closure: null,
  };
}

export async function init({ root, topic, round, input, previousUrl }) {
  const n = identity(topic, round);
  const inputText = await readFile(input);
  if (!nonempty(inputText.toString('utf8')) || inputText.length > 2 * 1024 * 1024)
    fail('A nonempty common input under 2 MiB is required');
  const parent = join(root, topic, 'rands');
  let prior = null;
  if (n > 1) {
    const number = roundName(n - 1);
    if (!previousUrl) fail('Later rounds need the prior immutable packet URL');
    const dir = join(parent, number);
    const expected = await buildPacket(dir);
    const actual = parse(await safeRead(dir, 'HANDOFF.json'));
    if (json(actual) !== json(expected)) fail('Prior packet differs from validated closed artifacts');
    if (actual.topic !== topic || actual.round !== number || actual.recipientScope !== 'approved-public')
      fail('Prior packet is not approved for public handoff for the same topic and previous round');
    prior = { url: pinnedPrevious(previousUrl, topic, number), sha256: digest(await safeRead(dir, 'HANDOFF.json')) };
  } else if (previousUrl) fail('The first round cannot have a previous packet');
  const dir = join(parent, round);
  await mkdir(parent, { recursive: true });
  await mkdir(dir);
  await mkdir(join(dir, 'evidence', 'reference'), { recursive: true });
  const files = [
    ['ROUND.json', json(initialManifest(topic, round, prior))], ['INPUT.md', inputText],
    ['README.md', '# ' + topic + ' · ' + round + '\n\n[Common input](INPUT.md) · [Views](VIEWS.md) · [Outcome](RESOLVE.md) · [Prior round](PREVIOUS-ROUND-RESULTS.md)\n\n' + nav() + '\n'],
    ['VIEWS.md', '# Views\n\n' + nav() + '\n\n[No verified choice](unassigned/README.md)\n'],
    ['RESOLVE.md', '# Outcome · open\n\nNo synthesis or human closure recorded yet.\n'],
    ['PREVIOUS-ROUND-RESULTS.md', prior ? '# Prior packet\n\n[Pinned public handoff](' + prior.url + ')\n\nSHA-256: ' + prior.sha256 + '\n' : '# Prior packet\n\nFirst round: no prior packet.\n'],
    ['evidence/reference/README.md', '# Evidence references\n\nRecord permitted sources and exact revisions here.\n'],
  ];
  for (const dirName of [...keys, 'unassigned']) {
    await mkdir(join(dir, dirName));
    const name = lanes[dirName] ?? 'No verified choice / Seçim kaydı yok';
    files.push([dirName + '/README.md', '# ' + name + '\n\nNo verified contribution. Humans can explicitly choose one track and contribute without using AI. An unrecorded choice is never treated as Free.\n']);
  }
  await Promise.all(files.map(([name, contents]) => writeNew(join(dir, name), contents)));
  return dir;
}

export async function validate(dir) {
  const m = parse(await safeRead(dir, 'ROUND.json'));
  const n = identity(m.topic, m.round);
  if (basename(dir) !== m.round || basename(resolve(dir, '..', '..')) !== m.topic)
    fail('Round path and manifest identity disagree');
  if (m.schemaVersion !== 1 || !['open', 'closed', 'stopped'].includes(m.status)
      || !['multi-model', 'human-only'].includes(m.mode) || m.commonInput !== 'INPUT.md')
    fail('Invalid round state, mode or schema');
  const priorDoc = (await safeRead(dir, 'PREVIOUS-ROUND-RESULTS.md')).toString('utf8');
  if (n === 1 && m.prior !== null) fail('An opening round cannot have a prior packet');
  if (n > 1) {
    if (!m.prior || !/^[a-f0-9]{64}$/.test(m.prior.sha256)) fail('Prior packet SHA-256 required');
    pinnedPrevious(m.prior.url, m.topic, roundName(n - 1));
    if (!priorDoc.includes(m.prior.url) || !priorDoc.includes(m.prior.sha256))
      fail('Prior round record must show the same packet URL and SHA-256');
    const priorDir = resolve(dir, '..', roundName(n - 1));
    const priorBytes = await safeRead(priorDir, 'HANDOFF.json');
    if (digest(priorBytes) !== m.prior.sha256 || json(parse(priorBytes)) !== json(await buildPacket(priorDir)))
      fail('Previous packet no longer matches the pinned local record');
  }
  const artifactNames = ['README.md', 'INPUT.md', 'VIEWS.md', 'RESOLVE.md', 'PREVIOUS-ROUND-RESULTS.md',
    'evidence/reference/README.md', ...keys.map(k => k + '/README.md'), 'unassigned/README.md'];
  if (!m.lanes || Object.keys(m.lanes).length !== keys.length || !keys.every(k => Object.hasOwn(m.lanes, k)))
    fail('Exactly the five standard lanes are required');
  const inputSha256 = digest(await safeRead(dir, m.commonInput));
  if (!Array.isArray(m.participants) || !Array.isArray(m.contributions))
    fail('Participant and contribution lists are required');
  const roster = new Map(), ids = new Map(), seenFiles = new Set(), humanLanes = new Map();
  for (const p of m.participants) {
    if (!isSlug(p.id) || roster.has(p.id) || !['human', 'ai'].includes(p.role)
        || (p.role === 'human' && !nonempty(p.attribution))
        || (p.role === 'ai' && (!isSlug(p.provider) || !nonempty(p.model) || !nonempty(p.attribution))))
      fail('Invalid or duplicate participant record');
    if (m.mode === 'human-only' && p.role === 'ai') fail('AI is not permitted in a human-only round');
    roster.set(p.id, p);
  }
  for (const c of m.contributions) {
    const p = roster.get(c.participant);
    if (!p || !isSlug(c.id) || ids.has(c.id) || !['opening', 'reply'].includes(c.phase)
        || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/.test(c.recordedAt)
        || Number.isNaN(Date.parse(c.recordedAt)) || c.inputSha256 !== inputSha256)
      fail('Contribution roster, time, phase or common input mismatch');
    const dirName = c.lane ?? 'unassigned';
    if ((c.lane !== null && (!keys.includes(c.lane) || c.selection !== 'explicit'))
        || (c.lane === null && (c.selection !== 'not-recorded' || !nonempty(c.selectionReason))))
      fail('Explicit lane choice is required; use unassigned for no verified choice');
    if (p.role === 'human' && c.lane !== null) {
      if (humanLanes.has(p.id) && humanLanes.get(p.id) !== c.lane) fail('A human may choose one track per round');
      humanLanes.set(p.id, c.lane);
    }
    const file = dirName + '/' + c.id + '.md';
    if (c.file !== file || seenFiles.has(file)) fail('Contribution file must be unique in its own lane');
    if (p.role === 'ai' && !nonempty(c.provenance)) fail('AI contribution requires provenance');
    seenFiles.add(file);
    artifactNames.push(file);
    ids.set(c.id, c);
  }
  for (const c of ids.values()) {
    if (c.phase === 'opening') {
      if (c.replyTo != null) fail('Opening statements must not depend on peer replies');
      continue;
    }
    const target = ids.get(c.replyTo);
    if ([...ids.values()].some(x => x.phase === 'opening' && x.lane === c.lane
        && Date.parse(x.recordedAt) > Date.parse(c.recordedAt)))
      fail('Freeze all openings in a lane before exchanging replies');
    if (!target || target.phase !== 'opening' || target.lane !== c.lane
        || target.participant === c.participant || Date.parse(target.recordedAt) > Date.parse(c.recordedAt))
      fail('Reply must refer to an earlier opening by a different participant in the same lane');
  }
  if (!Array.isArray(m.providerAttempts)) fail('Provider attempt register is required');
  for (const attempt of m.providerAttempts) {
    if (m.mode === 'human-only' || !isSlug(attempt.provider) || !keys.includes(attempt.lane)
        || !['requested', 'pending', 'unavailable', 'response-recorded'].includes(attempt.status)
        || !nonempty(attempt.note)) fail('Invalid provider attempt record');
    if (attempt.status === 'response-recorded' && ![...ids.values()].some(c =>
      c.lane === attempt.lane && roster.get(c.participant).provider === attempt.provider))
      fail('A provider response can be marked recorded only with a contribution artifact');
  }
  const gaps = [];
  for (const k of keys) {
    const entries = [...ids.values()].filter(c => c.lane === k);
    const status = entries.length ? 'recorded' : 'no-verified-contribution';
    if (m.lanes[k]?.status !== status) fail('Lane coverage must match contributions: ' + k);
    if (!entries.length) { gaps.push(k + ': no verified contribution'); continue; }
    if (m.mode === 'multi-model') {
      const openings = new Set(entries.filter(c => c.phase === 'opening' && roster.get(c.participant).role === 'ai')
        .map(c => roster.get(c.participant).provider));
      const independentReply = entries.some(c => {
        const p = roster.get(c.participant), target = ids.get(c.replyTo);
        if (c.phase !== 'reply' || !target || p.role !== 'ai') return false;
        const other = roster.get(target.participant);
        return other.role === 'ai' && p.provider !== other.provider && openings.has(p.provider);
      });
      if (openings.size < 2 || !independentReply)
        gaps.push(k + ': needs two confirmed provider openings and a cross-provider reply');
    }
  }
  if (m.status !== 'open') {
    const c = m.closure;
    if (!c || !nonempty(c.humanDecisionReference) || !nonempty(c.summary) || c.report !== 'RESOLVE.md'
        || !['not-for-transfer', 'approved-public'].includes(c.recipientScope)
        || !Array.isArray(c.nextQuestions) || !c.nextQuestions.every(nonempty)
        || !Array.isArray(c.dissent) || !c.dissent.every(nonempty))
      fail('Record a closure report, dissent, next questions and a human decision reference');
    if (m.status === 'closed' && gaps.length) fail('Cannot close a round with missing coverage: ' + gaps.join('; '));
    if (m.status === 'stopped' && c.recipientScope !== 'not-for-transfer') fail('Stopped rounds cannot advance');
    if (m.status === 'closed' && c.nextQuestions.length === 0 && c.recipientScope === 'approved-public')
      fail('A transferable closure requires a substantive next question');
  } else if (m.closure !== null) fail('Open rounds cannot have a closure decision');
  const artifacts = {};
  for (const file of artifactNames) artifacts[file] = digest(await safeRead(dir, file));
  return { manifest: m, inputSha256, gaps, artifacts };
}

export async function buildPacket(dir) {
  const result = await validate(dir);
  const m = result.manifest;
  if (m.status !== 'closed' || m.closure.recipientScope !== 'approved-public')
    fail('Only an explicitly approved, completed round can create a public handoff packet');
  return {
    schemaVersion: 1, topic: m.topic, round: m.round, recipientScope: m.closure.recipientScope,
    manifestSha256: digest(await safeRead(dir, 'ROUND.json')), prior: m.prior, artifacts: result.artifacts, report: m.closure.report,
  };
}

export async function cli(args) {
  if (args[0] === 'init' && [5, 6].includes(args.length)) {
    const [, root, topic, round, input, previousUrl] = args;
    return init({ root, topic, round, input, previousUrl });
  }
  if (args[0] === 'check' && args.length === 2) {
    const r = await validate(args[1]);
    return json({ inputSha256: r.inputSha256, gaps: r.gaps });
  }
  if (args[0] === 'packet' && args.length === 2) {
    const path = join(args[1], 'HANDOFF.json');
    await writeNew(path, json(await buildPacket(args[1])));
    return path;
  }
  fail('Usage: five-track-round.mjs init ROOT TOPIC ROUND COMMON_INPUT [PRIOR_PINNED_URL] | check ROUND_DIR | packet ROUND_DIR');
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try { console.log(await cli(process.argv.slice(2))); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
