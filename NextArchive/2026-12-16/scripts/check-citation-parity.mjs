import {createHash} from 'node:crypto';
import {readFileSync,readdirSync,lstatSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';

const locales = new Set(['en','tr','de','ar','ku','es','zh-CN','ja','fr','ru']);
const defaultRequired = ['en','tr','de'];
const sha = v => typeof v === 'string' && /^[a-f0-9]{64}$/.test(v);
const id = v => typeof v === 'string' && /^[a-zA-Z][a-zA-Z0-9_-]{0,63}$/.test(v);
const fail = kind => { throw new Error(kind); };
export const documentDigest = text => createHash('sha256').update(text).digest('hex');

function index(entries, validate, error) {
  if (!Array.isArray(entries) || !entries.length) fail(error);
  const result = new Map();
  for (const entry of entries) {
    if (!entry || !id(entry.id) || result.has(entry.id) || !validate(entry)) fail(error);
    result.set(entry.id,entry);
  }
  return result;
}

function sourceLists(packet) {
  if (!packet || !sha(packet.documentSha256)) fail('Missing exact document digest');
  const sources = index(packet.sources, ({doi,url}) => {
    if (doi !== null && (typeof doi !== 'string' || !/^10\.\d{4,9}\/[^\s]+$/.test(doi))) return false;
    try {
      const u = new URL(url);
      return u.protocol === 'https:' && !u.username && !u.password && typeof url==='string' &&
        (u.hostname !== 'doi.org' || (doi !== null && decodeURIComponent(u.pathname.slice(1)).toLowerCase() === doi.toLowerCase()));
    } catch { return false; }
  }, 'Missing, duplicate or malformed source');
  const claims = index(packet.claims, ({sourceIds}) => Array.isArray(sourceIds) && sourceIds.length>0 &&
    new Set(sourceIds).size===sourceIds.length && sourceIds.every(s=>sources.has(s)), 'Missing, duplicate or malformed claim/source association');
  return {sources,claims};
}

export function validateCitationParity(manifest, suppliedDocuments, additionallyRequired = []) {
  const minimum = new Set([...defaultRequired,...additionallyRequired]);
  if (!manifest || manifest.schemaVersion !== 1 || !manifest.editions ||
      !Array.isArray(manifest.requiredLocales) || new Set(manifest.requiredLocales).size!==manifest.requiredLocales.length ||
      [...minimum].some(code=>!manifest.requiredLocales.includes(code))) fail('Required locale policy is missing');
  const editions = Object.keys(manifest.editions);
  if (editions.some(code=>!locales.has(code)) || manifest.requiredLocales.some(code=>!editions.includes(code)) ||
      editions.length !== Object.keys(suppliedDocuments).length) fail('Missing or unknown language edition');
  const base = sourceLists(manifest.editions.en);
  for (const code of editions) {
    const packet = manifest.editions[code];
    if (!Object.hasOwn(suppliedDocuments,code) || documentDigest(suppliedDocuments[code])!==packet?.documentSha256) fail(code+': stale or missing document');
    const current = sourceLists(packet);
    if (current.sources.size!==base.sources.size || current.claims.size!==base.claims.size) fail(code+': source or claim coverage changed');
    for (const [key, src] of base.sources) {
      const translation = current.sources.get(key);
      if (!translation || src.doi!==translation.doi || src.url!==translation.url) fail(code+': source identity changed');
    }
    for (const [key, claim] of base.claims) {
      const translation = current.claims.get(key);
      if (!translation || JSON.stringify([...claim.sourceIds].sort())!==JSON.stringify([...translation.sourceIds].sort())) fail(code+': claim/source association changed');
    }
    const receipt = packet.humanRelevance;
    if (receipt?.status !== 'verified' || receipt.locale !== code || receipt.editionSha256 !== packet.documentSha256 ||
        receipt.canonicalSha256 !== manifest.editions.en.documentSha256 ||
        receipt.metadataSha256 !== citationMetadataDigest(packet) || typeof receipt.decisionRef !== 'string' ||
        !/^[a-zA-Z0-9][a-zA-Z0-9:_./-]{2,159}$/.test(receipt.decisionRef) || receipt.decisionRef.includes('..')) {
      fail(code+': human relevance receipt missing, unverified or stale');
    }
  }
  return {automatedIdentityParity:'passed',humanRelevance:'receipt_metadata_present_authority_not_verified',editions:editions.sort()};
}

export function citationMetadataDigest(packet) {
  const {sources,claims} = sourceLists(packet);
  return documentDigest(JSON.stringify([
    [...sources.keys()].sort().map(key=>[key,sources.get(key).doi,sources.get(key).url]),
    [...claims.keys()].sort().map(key=>[key,[...claims.get(key).sourceIds].sort()])
  ]));
}

function scan(directory) {
  let checked = 0;
  for (const entry of readdirSync(directory,{withFileTypes:true})) {
    const path=join(directory,entry.name);
    if (entry.isDirectory()) checked+=scan(path);
    else if (entry.name==='citation-parity.json') {
      if (!entry.isFile()) fail('Citation manifest must be a regular file');
      const manifest=JSON.parse(readFileSync(path,'utf8'));
      const docs=Object.create(null);
      for (const code of Object.keys(manifest.editions ?? {})) {
        if (!locales.has(code)) fail('Unknown language edition');
        const doc=join(directory,code==='en'?'README.md':'README.'+code+'.md');
        if (!lstatSync(doc).isFile()) fail('An edition must be a regular file');
        docs[code]=readFileSync(doc);
      }
      validateCitationParity(manifest,docs);
      checked+=1;
    }
  }
  return checked;
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  try {
    const [, , manifestPath, ...args] = process.argv;
    if (manifestPath==='--scan' && !args.length) {
      console.log(JSON.stringify({checkedCitationManifests:scan('NextHome'),unregisteredLegacyRecords:'not_validated'}));
    } else {
    const docs = Object.create(null);
    for (const pair of args) {
      const cut = pair.indexOf('=');
      const code = pair.slice(0,cut);
      if (cut < 1 || !locales.has(code) || Object.hasOwn(docs,code)) fail('Use unique locale=path arguments');
      docs[code]=readFileSync(pair.slice(cut+1));
    }
    if (!manifestPath) fail('Usage: node scripts/check-citation-parity.mjs manifest.json en=README.md tr=README.tr.md de=README.de.md');
    console.log(JSON.stringify(validateCitationParity(JSON.parse(readFileSync(manifestPath,'utf8')),docs)));
    }
  } catch (error) {
    console.error(error instanceof SyntaxError ? 'Invalid citation manifest JSON' : error.message);
    process.exitCode=1;
  }
}
