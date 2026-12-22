import assert from 'node:assert/strict';
import { test } from 'node:test';
import {documentDigest, citationMetadataDigest, validateCitationParity} from './check-citation-parity.mjs';

function fixture() {
  const docs = {en:'fixture EN',tr:'fixture TR',de:'fixture DE',fr:'fixture FR'};
  const editions = Object.fromEntries(Object.entries(docs).map(([locale,doc])=> {
    const packet = {documentSha256:documentDigest(doc), sources:[
      {id:'s1',doi:'10.1234/fake',url:'https://doi.org/10.1234/fake'},
      {id:'s2',doi:null,url:'https://example.invalid/fixture'}],
      claims:[{id:'c1',sourceIds:['s1']},{id:'c2',sourceIds:['s2']}]};
    packet.humanRelevance={status:'verified',locale,editionSha256:documentDigest(doc),
      canonicalSha256:documentDigest(docs.en),metadataSha256:citationMetadataDigest(packet),decisionRef:'fixture:decision-1'};
    return [locale,packet];
  }));
  return [{schemaVersion:1,requiredLocales:['en','tr','de'],editions},docs];
}

test('all supplied editions, including optional, show identity parity and not verified authority',()=>{
  const result=validateCitationParity(...fixture());
  assert.equal(result.automatedIdentityParity,'passed');
  assert.equal(result.humanRelevance,'receipt_metadata_present_authority_not_verified');
  assert.deepEqual(result.editions,['de','en','fr','tr']);
});

for (const [name,change,expected] of [
  ['missing required translation', (m,d)=>{delete m.editions.de;delete d.de;},/language edition/],
  ['cannot weaken baseline policy', m=>m.requiredLocales.pop(),/locale policy/],
  ['optional edition becomes required when supplied without its file', (m,d)=>delete d.fr,/language edition/],
  ['changed DOI and canonical URL', m=>Object.assign(m.editions.fr.sources[0],{doi:'10.1234/changed',url:'https://doi.org/10.1234/changed'}),/source identity changed/],
  ['DOI and DOI URL disagree', m=>m.editions.fr.sources[0].doi='10.1234/changed',/malformed source/],
  ['source omitted', m=>m.editions.fr.sources.pop(),/claim\/source association/],
  ['claims point to swapped sources', m=>m.editions.tr.claims[0].sourceIds=['s2'],/claim\/source association changed/],
  ['translation bytes changed', (m,d)=>d.tr+=' edited',/stale or missing document/],
  ['pending relevance', m=>m.editions.fr.humanRelevance.status='unverified',/human relevance receipt/],
  ['receipt tied to old English bytes', m=>m.editions.tr.humanRelevance.canonicalSha256='0'.repeat(64),/human relevance receipt/],
  ['metadata-only change revokes stale receipt', m=>{for(const p of Object.values(m.editions))p.sources[1].url='https://example.invalid/changed';},/human relevance receipt/],
  ['translated receipt belongs to the wrong locale',m=>m.editions.fr.humanRelevance.locale='de',/human relevance receipt/]
]) test(name,()=> {const inputs=fixture();change(...inputs);assert.throws(()=>validateCitationParity(...inputs),expected);});

test('caller can demand an additional locale',()=>assert.throws(()=>validateCitationParity(...fixture(),['ru']),/locale policy/));
