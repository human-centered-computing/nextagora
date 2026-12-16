import { existsSync, readdirSync, readFileSync } from "node:fs";
const maxRounds = 100;
const keys = ["question","sourceTrail","counterEvidence","method","evaluationMaterials","ethicsBoundaries","handoffBrief"];
const hasLocal = (ref, exists) => typeof ref === "string" && ref.startsWith("NextHome/") && !ref.includes("..") && exists(ref);
function classify(current, previous, exists) {
  const { topicId, round, paperType, newMaterial, blocked, author, authorLogin, packetRevision, authorDecision: decision } = current;
  if (!topicId || !Number.isInteger(round) || round < 1 || round > maxRounds ||
      !["design","empirical"].includes(paperType) || typeof newMaterial !== "boolean" ||
      typeof blocked !== "boolean" || typeof author !== "string" || !author.trim() ||
      !/^[a-z0-9][a-z0-9-]{0,38}$/.test(authorLogin ?? "") || typeof packetRevision !== "string" || !packetRevision.trim()) throw new Error("invalid readiness metadata or round above cap");
  const missing = keys.filter(k => current.gates?.[k]?.state !== "documented" || !hasLocal(current.gates[k].ref, exists));
  if (decision != null && (!["sufficient","continue"].includes(decision.value) || decision.author !== author || decision.authorLogin !== authorLogin ||
      decision.packetRevision !== packetRevision || !hasLocal(decision.ref, exists))) throw new Error("author decision does not match the recorded author or packet");
  const cap = round === maxRounds;
  if (blocked) return {status:cap?"CAP_REACHED":"HOLD", missing};
  if (!missing.length && decision?.value === "sufficient") return {status:"HANDOFF_APPROVED", missing};
  if (!missing.length && decision?.value !== "continue") return {status:cap?"AWAIT_AUTHOR_DECISION_AT_CAP":"AWAIT_AUTHOR_DECISION", missing};
  if (cap) return {status:"CAP_REACHED", missing};
  if (!newMaterial && previous?.newMaterial === false) return {status:"CONTINUE_WITH_NEW_ANGLE", missing};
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
  const a={topicId:"TEST",round:1,paperType:"design",newMaterial:true,blocked:false,author:"Example",authorLogin:"example",
      packetRevision:"TEST/001/v1",gates:Object.fromEntries(keys.map(k=>[k,{state:"documented",ref:"NextHome/example.md"}]))};
  const ok=()=>true, missing=()=>false;
  const approve={value:"sufficient",author:a.author,authorLogin:a.authorLogin,packetRevision:a.packetRevision,ref:"NextHome/decision.md"};
  const expect=(value, expected)=>{if(value.status!==expected)throw new Error("Expected "+expected+", got "+value.status);};
  expect(classify(a,null,ok),"AWAIT_AUTHOR_DECISION");
  expect(classify(a,null,missing),"CONTINUE");
  expect(classify({...a,blocked:true},null,ok),"HOLD");
  expect(classify({...a,newMaterial:false},{newMaterial:false},missing),"CONTINUE_WITH_NEW_ANGLE");
  expect(classify({...a,round:100},null,ok),"AWAIT_AUTHOR_DECISION_AT_CAP");
  expect(classify({...a,round:100},null,missing),"CAP_REACHED");
  expect(classify({...a,authorDecision:approve},null,ok),"HANDOFF_APPROVED");
  expect(classify({...a,authorDecision:{...approve,value:"continue"}},null,ok),"CONTINUE");
  for (const broken of [{...a,round:101},{...a,authorDecision:{...approve,packetRevision:"wrong"}},{...a,authorDecision:{...approve,author:"wrong"}},{...a,authorDecision:{...approve,authorLogin:"wrong"}}]) {
    let denied=false;try { classify(broken,null,ok); } catch { denied=true; } if (!denied) throw new Error("unguarded limit or author decision");
  }
  console.log("Readiness decision tests passed");
}
