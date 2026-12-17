const {spawn}=require('node:child_process'), fs=require('node:fs'), os=require('node:os'), path=require('node:path'), assert=require('node:assert/strict');
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'nextlife-intro-chrome-'));
const chrome=spawn(process.env.CHROME_BIN || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--no-first-run','--disable-background-networking','--remote-debugging-pipe','--user-data-dir='+profile],{stdio:['ignore','ignore','ignore','pipe','pipe']});
let seq=1, data=''; const requests=new Map();
const after=(n)=>new Promise(r=>setTimeout(r,n));
chrome.stdio[4].on('data', b=>{data+=b;const parts=data.split('\0');data=parts.pop();for(const p of parts){if(!p)continue;const v=JSON.parse(p);if(requests.has(v.id)){const pair=requests.get(v.id);requests.delete(v.id);if(v.error)pair[1](v.error);else pair[0](v.result)}}});
function send(method,params={},sessionId){return new Promise((ok,no)=>{const id=seq++;requests.set(id,[ok,no]);chrome.stdio[3].write(JSON.stringify({id,method,params,sessionId})+'\0')})}
(async()=>{
 const {targetId}=await send('Target.createTarget',{url:'about:blank'});
 const {sessionId}=await send('Target.attachToTarget',{targetId,flatten:true});
 const c=(m,p)=>send(m,p,sessionId), url=process.env.R18_PREVIEW_URL || 'http://nextlife.localhost/assets/nextdesign/r18-workspaces/index.html';
 const ev=async(expression)=>{const q=await c('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(q.exceptionDetails)throw Error(q.exceptionDetails.text);return q.result.value};
 const when=async(e)=>{for(let i=0;i<150;i++){try{if(await ev(e))return}catch{}await after(30)}throw Error('Not observed: '+e)};
 const evidence=[];const check=(name,out)=>{assert.ok(out,name);evidence.push({id:name,result:'passed'});};
 const frame=async(name)=>{
   const m=await c('Page.getLayoutMetrics');
   const png=await c('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:0,width:Math.ceil(m.cssContentSize.width),height:Math.ceil(m.cssContentSize.height),scale:1}});
   fs.writeFileSync(name,Buffer.from(png.data,'base64'));
 };
 await c('Page.enable');
 await c('Emulation.setDeviceMetricsOverride',{width:1440,height:970,deviceScaleFactor:1,mobile:false});
 await c('Page.navigate',{url});
 await when("document.querySelectorAll('#module-list button').length===60");
 check('all-60-menu-and-non-menu-design-surfaces',await ev("document.querySelectorAll('#module-list button').length===60"));
 check('per-module-synthetic-red-labels-offline',await ev(`(async()=> {
   const ids=[...document.querySelectorAll('#module-list button')].map(x=>x.dataset.module);
   for(const id of ids){
     history.replaceState(null,'','#'+id);
     dispatchEvent(new HashChangeEvent('hashchange'));
     if(document.getElementById('crumb').textContent!==id)return false;
     const values=[...document.querySelector('.cards .card').querySelectorAll('.example')];
     if(values.length!==3||!values.every(e=>e.textContent==='(Örnek veri)'&&getComputedStyle(e).color==='rgb(155, 38, 43)'))return false;
   }
   return new Set(ids).size===60;
 })()`));
 const move=async(id)=>{await ev(`history.replaceState(null,'','#'+${JSON.stringify(id)});dispatchEvent(new HashChangeEvent('hashchange'))`);await when(`document.getElementById('crumb').textContent===${JSON.stringify(id)}`);};
 await move('NextDeveloper');
 await frame('R18-NextDeveloper-Sade.png');
 const meta=await ev("JSON.stringify({scope:document.querySelector('.casebox p').textContent,rights:document.querySelector('.cards .card:nth-child(2)').textContent})");
 await ev("document.getElementById('detailed').click()");
 check('simple-detailed-preserve-case-revision-rights',meta===await ev("JSON.stringify({scope:document.querySelector('.casebox p').textContent,rights:document.querySelector('.cards .card:nth-child(2)').textContent})"));
 await frame('R18-NextDeveloper-Ayrintili.png');
 await ev("(()=>{const s=document.getElementById('case-select');s.value='erisim';s.dispatchEvent(new Event('change',{bubbles:true}));})()");
 check('case-switch-updates-revision-and-preserves-module',await ev("document.querySelector('.casebox p').innerText.includes('ÖR-0148 · r3')&&document.getElementById('crumb').textContent==='NextDeveloper'"));
 await c('Page.reload',{ignoreCache:true});await when("document.getElementById('detailed').getAttribute('aria-pressed')==='true' && document.getElementById('case-select')?.value==='erisim'");
 check('reload-preserves-view-and-selected-case',true);
 await move('NextApproval');
 await ev("document.querySelector('.cards .primary').click()");
 check('preview-is-not-an-approval-and-cannot-submit',await ev("document.getElementById('preview').open && document.getElementById('preview-body').textContent.includes('onay yapılamaz') && ![...document.querySelectorAll('#preview form')].some(f=>f.method!=='dialog')"));
 await ev("document.getElementById('preview').close()");
 await move('NextVoice');
 await ev("document.querySelector('.rights button').click()");
 check('direct-help-and-appeal-without-project',await ev("document.getElementById('preview').open && document.getElementById('preview-body').textContent.includes('proje açılmaz')"));
 await ev("document.getElementById('preview').close()");
 await frame('R18-NextVoice-Ayrintili.png');
 await ev("(()=>{const q=document.getElementById('search');q.value='NextShield';q.dispatchEvent(new Event('input'));})()");
 check('catalog-search-finds-exact-module',await ev("document.querySelectorAll('#module-list button').length===1 && document.querySelector('#module-list button').dataset.module==='NextShield'"));
 await ev("(()=>{const q=document.getElementById('search');q.value='';q.dispatchEvent(new Event('input'));})()");
 await c('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
 await move('NextHumanAI');
 check('narrow-layout-without-horizontal-overflow',await ev("document.documentElement.scrollWidth<=innerWidth && !!document.querySelector('#stage')"));
 await frame('R18-NextHumanAI-Mobil.png');
 fs.writeFileSync('verification.json',JSON.stringify({formatVersion:1,sourcePullRequest:68,scope:'Local static UI using synthetic cases. No identities, backend calls, activation, user study or deployment.',outcomes:evidence},null,2)+'\n');
 console.log(JSON.stringify(evidence));
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>{clearTimeout(deadline);chrome.kill()});
const deadline=setTimeout(()=>{chrome.kill();process.exit(2)},30000);
