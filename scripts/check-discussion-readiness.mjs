import { existsSync, readdirSync, readFileSync } from "node:fs";
const keys = ["question","sourceTrail","counterEvidence","method","evaluationMaterials","ethicsBoundaries","handoffBrief"];
function classify(current, previous, exists) {
  if (!current.topicId || !Number.isInteger(current.round) || !["design","empirical"].includes(current.paperType) ||
      typeof current.newMaterial !== "boolean" || typeof current.blocked !== "boolean") {
    throw new Error("invalid readiness metadata");
  }
  const missing = keys.filter(key => {
    const g = current.gates?.[key];
    return g?.state !== "documented" || typeof g.ref !== "string" ||
      !g.ref.startsWith("NextHome/") || g.ref.includes("..") || !exists(g.ref);
  });
  if (current.blocked) return {status:"HOLD", missing};
  if (!missing.length) return {status:"NEXTARTICLE_CANDIDATE", missing};
  if (current.newMaterial === false && previous?.newMaterial === false) return {status:"HOLD", missing};
  return {status:"CONTINUE", missing};
}

const test = process.argv.includes("--test");
const parse = path => JSON.parse(readFileSync(path, "utf8"));
const byName = (a,b) => a.name.localeCompare(b.name);
let checked = 0;
for (const topic of readdirSync("NextHome", {withFileTypes:true}).filter(d=>d.isDirectory()).sort(byName)) {
  const folder = "NextHome/" + topic.name + "/DiscussionRecord";
  if (!existsSync(folder)) continue;
  let previous;
  for (const rd of readdirSync(folder,{withFileTypes:true}).filter(d=>d.isDirectory() && /^\d{3,}$/.test(d.name)).sort((a,b)=>Number(a.name)-Number(b.name))) {
    const roundPath=folder+"/"+rd.name;
    const current = parse(roundPath+"/readiness.json");
    if (current.round !== Number(rd.name) || !existsSync(roundPath+"/README.md") ||
        (previous && (current.topicId !== previous.topicId || current.round <= previous.round))) {
      throw new Error("Round ID or README mismatch: "+roundPath);
    }
    const result = classify(current,previous,existsSync);
    console.log(JSON.stringify({topic:current.topicId,round:current.round,...result,manuscriptApproval:"human_required"}));
    previous=current;
    checked++;
  }
}
if (!checked) throw new Error("No round manifests checked");
if (test) {
  const manifest={topicId:"TEST",round:1,paperType:"design",newMaterial:true,blocked:false,
      gates:Object.fromEntries(keys.map(k=>[k,{state:"documented",ref:"NextHome/example.md"}]))};
  function expect(actual,expected){if(actual.status!==expected)throw new Error("Expected "+expected+", got "+actual.status);}
  expect(classify(manifest,null,()=>true),"NEXTARTICLE_CANDIDATE");
  expect(classify(manifest,null,()=>false),"CONTINUE");
  expect(classify({...manifest,blocked:true},null,()=>true),"HOLD");
  expect(classify({...manifest,newMaterial:false},{newMaterial:false},()=>false),"HOLD");
  expect(classify({...manifest,newMaterial:false},{newMaterial:false},()=>true),"NEXTARTICLE_CANDIDATE");
  console.log("Readiness decision tests passed");
}
