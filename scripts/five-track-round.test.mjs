import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { lanes, init, validate, cli } from './five-track-round.mjs';

const topic = 'NA-00000000991';
const url = 'https://github.com/human-centered-computing/nextagora/blob/' +
  'a'.repeat(40) + '/' + topic + '/rands/rand-0001/HANDOFF.json';
const keys = Object.keys(lanes);
const options = (root, round = 'rand-0001', previousUrl) =>
  ({ root, round, topic, previousUrl, input: join(root, 'fixture.md') });
const load = async dir => JSON.parse(await readFile(join(dir, 'ROUND.json'), 'utf8'));
const persist = (dir, v) => writeFile(join(dir, 'ROUND.json'), JSON.stringify(v, null, 2) + '\n');
function fixture(title, run) {
  test(title, async () => {
    const root = await mkdtemp(join(tmpdir(), 'nextagora-five-track-'));
    try {
      await writeFile(join(root, 'fixture.md'), '# Synthetic discussion only\n');
      const dir = await init(options(root));
      await run(root, dir);
    } finally { await rm(root, { recursive: true, force: true }); }
  });
}
async function add(dir, m, lane, participant, id, extra = {}) {
  const file = (lane ?? 'unassigned') + '/' + id + '.md';
  const inputSha256 = (await validate(dir)).inputSha256;
  await writeFile(join(dir, file), 'Synthetic contribution only.\n');
  m.contributions.push({ id, lane, participant, file, phase: 'opening', inputSha256,
    selection: 'explicit', recordedAt: '2026-01-01T00:00:00Z', ...extra });
  if (lane) m.lanes[lane].status = 'recorded';
}
const closure = {
  humanDecisionReference: 'synthetic authorization',
  summary: 'The synthetic round has a tested opening and objections.',
  report: 'RESOLVE.md', dissent: ['A synthetic unresolved tradeoff'],
  nextQuestions: ['What should the next synthetic round test?'], recipientScope: 'approved-public',
};

fixture('Five lanes are scaffolded and existing rounds are never overwritten', async (root, dir) => {
  const r = await validate(dir);
  assert.equal(r.gaps.length, 5);
  assert.equal(r.manifest.prior, null);
  for (const k of keys) assert.ok((await readFile(join(dir, k, 'README.md'), 'utf8')).includes(lanes[k]));
  await assert.rejects(init(options(root)), /EEXIST/);
  await assert.rejects(cli(['packet',dir]), /approved, completed/);
});

fixture('Humans can explicitly select Free and join a human-only round', async (_, dir) => {
  const m = await load(dir);
  m.mode = 'human-only';
  m.participants = [{ id:'synthetic-human', role:'human', attribution:'Synthetic participant' }];
  await add(dir, m, 'free-center', 'synthetic-human', 'human-0001');
  await add(dir, m, null, 'synthetic-human', 'human-0002',
    { selection: 'not-recorded', selectionReason: 'No selection captured' });
  await persist(dir, m);
  assert.equal((await validate(dir)).gaps.length, 4);
  await add(dir, m, 'dark-center', 'synthetic-human', 'human-0003');
  await persist(dir, m);
  await assert.rejects(validate(dir), /one track per round/);
  m.contributions.pop();
  m.lanes['dark-center'].status = 'no-verified-contribution';
  m.participants.push({id:'synthetic-ai',role:'ai',provider:'provider-a',model:'test',attribution:'Fixture'});
  await persist(dir, m);
  await assert.rejects(validate(dir), /human-only/);
});

fixture('Free cannot be inferred and a changed common input invalidates prior responses', async (_, dir) => {
  const m = await load(dir);
  m.participants = [{id:'h-human',role:'human',attribution:'Fixture human'}];
  await add(dir, m, 'free-center', 'h-human', 'human-0001', {selection:'not-recorded'});
  await persist(dir, m);
  await assert.rejects(validate(dir), /Explicit lane/);
  m.contributions[0].selection = 'explicit';
  await persist(dir, m);
  await writeFile(join(dir, 'INPUT.md'), '# Modified brief\n');
  await assert.rejects(validate(dir), /common input mismatch/);
});

fixture('Pending providers are not responses, and incomplete rounds cannot close', async (_, dir) => {
  const m = await load(dir);
  m.providerAttempts.push({provider:'provider-a',lane:keys[0],status:'pending',note:'Synthetic waiting'});
  await persist(dir, m);
  assert.equal((await validate(dir)).gaps.length, 5);
  m.providerAttempts[0].status = 'response-recorded';
  await persist(dir, m);
  await assert.rejects(validate(dir), /requires|only with a contribution/);
  m.providerAttempts[0].status = 'unavailable';
  m.status = 'closed'; m.closure = closure;
  await persist(dir, m);
  await assert.rejects(validate(dir), /missing coverage/);
});

fixture('A complete round with independent opening and reply per lane hands off only to its successor', async (root, dir) => {
  const m = await load(dir);
  m.participants = ['a','b'].map(name=>({id:'participant-'+name,role:'ai',provider:'provider-'+name,model:'synthetic',attribution:'Synthetic fixture '+name}));
  for (let i = 0; i < keys.length; i++) {
    await add(dir,m,keys[i],'participant-a','ai-000'+(i*3+1),{provenance:'Synthetic provider receipt A'});
    await add(dir,m,keys[i],'participant-b','ai-000'+(i*3+2),{provenance:'Synthetic provider receipt B'});
    await add(dir,m,keys[i],'participant-a','ai-000'+(i*3+3),{provenance:'Synthetic response A',phase:'reply',replyTo:'ai-000'+(i*3+2),recordedAt:'2026-01-01T00:01:00Z'});
  }
  m.closure = closure; m.status = 'closed';
  await persist(dir,m);
  assert.equal((await validate(dir)).gaps.length,0);
  await writeFile(join(dir,'RESOLVE.md'),'# Closed synthetic fixture\n');
  assert.ok((await cli(['packet',dir])).endsWith('HANDOFF.json'));
  await assert.rejects(init(options(root,'rand-0002',url.replace('a'.repeat(40),'main'))), /full Git commit/);
  const r2 = await init(options(root,'rand-0002',url));
  assert.equal((await validate(r2)).manifest.prior.url,url);
  await writeFile(join(dir,'RESOLVE.md'),'# Tampered synthetic fixture\n');
  await assert.rejects(validate(r2), /Previous packet/);
});

fixture('An explicitly stopped round cannot create a public packet or start a next round', async (root,dir) => {
  await assert.rejects(init(options(root,'rand-0002')), /immutable packet URL/);
  const m = await load(dir);
  m.status = 'stopped'; m.closure = {...closure,recipientScope:'not-for-transfer',nextQuestions:[]};
  await persist(dir,m);
  assert.equal((await validate(dir)).gaps.length,5);
  await assert.rejects(cli(['packet',dir]), /approved, completed/);
});
