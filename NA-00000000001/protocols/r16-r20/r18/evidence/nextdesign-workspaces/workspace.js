(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const lang = 'tr';
  const groups = {
    workspace:'Çalışma alanı ve tasarım',
    'identity-and-control':'Kimlik ve yetki',
    'data-and-knowledge':'Veri ve bilgi',
    'human-entry-and-participation':'İnsan, destek ve katılım',
    'transformation-and-delivery':'Çözüm ve uygulama',
    'ai-and-governance':'Yapay zekâ ve yönetişim',
    'evidence-impact-and-publication':'Kanıt, etki ve yayın',
    'domain-applications':'Alan uygulamaları'
  };
  const route = [
    ['NextVoice','İnsanı dinle'],['NextSupport','Uygulama desteği'],['NextDeveloper','Çözüm seçenekleri'],
    ['NextRoadmap','Analiz kaydı'],['NextApproval','İnsan kararı'],['NextProject','Yetkili uygulama'],
    ['NextCode','Gerekirse kod'],['NextResult','İnsandaki sonuç']
  ];
  const cases = {
    kayit: { name:'Kayıt sırası', id:'ÖR-0142', version:'r2', owner:'Bildirimi yapan kişi', decision:'Yetkili birim sorumlusu', access:'Paylaşım yetkisi yok', appeal:'İnsan desteği ve itiraz', report:'Sıra kısaldı ama kayda erişemeyenlerin durumu bilinmiyor.' },
    erisim: { name:'Erişim düzeltilmesi', id:'ÖR-0148', version:'r3', owner:'Erişim talebi sahibi', decision:'Yetkili inceleme sorumlusu', access:'Yalnızca inceleme taslağı', appeal:'Bağımsız insan incelemesi', report:'Erişim sorunu bildirildi; düzeltme henüz doğrulanmadı.' }
  };
  const el=(tag,cls,content)=>{
    const n=document.createElement(tag);
    if(cls)n.className=cls;
    if(content!==undefined)n.textContent=content;
    return n;
  };
  const synthetic=(v)=>{
    const e=el('span',null,v);
    e.append(' ',el('strong','example','(Örnek veri)'));
    return e;
  };
  const idPart=(s)=>encodeURIComponent(s);
  const key='nextdesign.r18-preview.v1';
  const storage={
    get(){try{return JSON.parse(sessionStorage.getItem(key))||{}}catch{return {}}},
    set(x){try {sessionStorage.setItem(key,JSON.stringify(x));} catch {}}
  };
  const saved=storage.get();
  let variant=saved.variant==='detailed'?'detailed':'simple';
  let activeCase=Object.hasOwn(cases,saved.case)?saved.case:'kayit';
  let source, list, byId, selected;
  const card=(heading,detail)=>{const a=el('section','card');a.append(el('h3',null,heading));if(detail)a.append(el('p',null,detail));return a;};
  const button=(caption,classes,callback)=>{
    const x=el('button',classes,caption);x.type='button';x.addEventListener('click',callback);return x;
  };
  const persist=()=>storage.set({variant,case:activeCase});
  const selectedId=()=>{try{return decodeURIComponent(location.hash.slice(1));}catch{return ''}};
  const go=(id)=>{if(id!==selected)location.hash=idPart(id)};
  const showDialog=(title,msg,rows=[])=>{
    const b=$('preview-body');
    b.replaceChildren(el('h2',null,title),el('p','muted',msg));
    for(const row of rows){const a=el('div','field');a.append(el('strong',null,row.label),synthetic(row.value));b.append(a);}
    const d=$('preview');if(!d.open)d.showModal();
  };
  const safeLink=(url,label)=>{
    const a=el('a',null,label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;
  };
  function searchKey(s){return s.toLocaleLowerCase(lang).normalize('NFD').replace(/\p{Diacritic}/gu,'').replaceAll('ı','i').replaceAll(/[^a-z0-9]/g,'');}
  function renderList(){
    const q=searchKey($('search').value), fam=$('family').value;
    const existing=$('module-list'), selectedButton=existing.querySelector('[aria-current="page"]');
    let oldTop=existing.scrollTop;
    const filtered=list.filter(m=>(!fam||m.family===fam)&&(!q||searchKey(m.name+' '+m.design.title).includes(q)));
    $('match').textContent=filtered.length+' / 60 katalog girdisi';
    existing.replaceChildren();
    if(!filtered.length)existing.append(el('p','muted','Bu filtreyle eşleşen modül yok.'));
    for(const m of filtered){
      const b=button('', 'module-button',()=>go(m.name));
      if(m.name===selected)b.setAttribute('aria-current','page');
      b.dataset.module=m.name;
      b.append(el('span','order',String(m.order).padStart(2,'0')),el('span',null,m.name));
      existing.append(b);
    }
    existing.scrollTop=oldTop;
    if(selectedButton&&document.activeElement===selectedButton)existing.querySelector('[aria-current="page"]')?.focus({preventScroll:true});
  }
  function updateRoute(){
    const root=$('route');root.replaceChildren();
    for(const [name,title] of route){
      const li=el('li'), a=el('a',null,title);
      a.href='#'+idPart(name);
      if(name===selected)a.setAttribute('aria-current','page');
      a.append(el('span',null,name));li.append(a);root.append(li);
    }
  }
  function caseMeta(){
    const c=cases[activeCase], box=el('div','casebox');
    const label=el('label',null,'Ortak senaryo ');label.htmlFor='case-select';label.append(el('strong','example','(Örnek veri)'));
    const sel=el('select','case-select');sel.id='case-select';
    Object.entries(cases).forEach(([k,v])=>{const option=el('option',null,v.name);option.value=k;sel.append(option)});
    sel.value=activeCase;
    sel.addEventListener('change',()=>{activeCase=sel.value;persist();renderStage();$('case-select')?.focus()});
    const id=el('p');id.append(synthetic(c.id+' · '+c.version));
    box.append(label,sel,id);return box;
  }
  function samples(d){
    const layout=d.layout;
    if(layout==='table'){
      const table=el('table','sample-table'),thead=el('thead'),tr=el('tr'),tbody=el('tbody');
      for(const v of ['Alan','Önizleme değeri']){const h=el('th',null,v);h.scope='col';tr.append(h)}
      thead.append(tr);table.append(thead,tbody);
      for(const row of d.sample){const r=el('tr'),h=el('th',null,row.label),value=el('td');h.scope='row';value.append(synthetic(row.value));r.append(h,value);tbody.append(r)}
      return table;
    }
    const root=el('div',layout);root.dataset.layout=layout;
    for(const row of d.sample){const f=el('div','field');f.append(el('strong',null,row.label),synthetic(row.value));root.append(f)}
    return root;
  }
  function renderStage(){
    const m=byId.get(selected), d=m.design, c=cases[activeCase], stage=$('stage');
    $('crumb').textContent=m.name;
    $('simple').setAttribute('aria-pressed',String(variant==='simple'));
    $('detailed').setAttribute('aria-pressed',String(variant==='detailed'));
    const hero=el('section','hero'), description=el('div');
    description.append(el('div','eyebrow',groups[m.family]||'Çalışma alanı'),el('h2',null,d.title),el('p',null,m.boundary));
    hero.append(description,caseMeta());
    const cards=el('div','cards');
    const sampleCard=card(m.name+' çalışma alanı','Aşağıdaki değerler modülün ne göstereceğini anlatan kurgusal örneklerdir.');
    sampleCard.append(samples(d),button(d.action,'primary',()=>showDialog('Önizleme · '+m.name,'Bu bir tasarım önizlemesidir. Buradan gönderim, etkinleştirme veya onay yapılamaz.',d.sample)));
    const state=card('İnsan ve yetki','Sade ve Ayrıntılı görünümler aynı vakayı, revizyonu ve karar sahibini gösterir.');
    for(const [l,v] of [['Kayıt sahibi',c.owner],['Karar sahibi',c.decision],['Yetki',c.access],['İtiraz yolu',c.appeal]]){
      const row=el('div','field');row.append(el('strong',null,l),synthetic(v));state.append(row);
    }
    const rights=el('div','rights');
    rights.append(button('İnsan desteği ve itiraz','secondary',()=>showDialog('İnsan desteği ve itiraz','Bu örnekte insan desteğine ulaşmak için proje açılmaz. Önizlemeden gerçek başvuru gönderilmez.',[{label:'Özgün bildirim',value:c.report},{label:'İtiraz yolu',value:c.appeal}])));state.append(rights);
    cards.append(sampleCard,state);
    if(variant==='detailed'){
      const features=card('Bu modül ne yapar?'), ul=el('ul');
      for(const f of m.functions)ul.append(el('li',null,f));
      features.append(ul);
      const handoff=card('Devir ve modül sınırı',m.handoff);
      if(m.contacts)handoff.append(el('p',null,'Başlıca temas: '+m.contacts));
      const evidence=card('Kanıt ve revizyon','Yeni bir kanıt gelirse eski onay yeniden kullanılmaz. Taslak korunur. Teslim kaydı, insan üzerindeki etkiyi kanıtlamaz.');
      evidence.classList.add('wide','gate');
      evidence.append(safeLink(source.source,'17. tur modül kataloğu ↗'),document.createTextNode(' · '),safeLink(source.decisions,'Tasarım kararları ve sınırlar ↗'));
      cards.append(features,handoff,evidence);
    }
    stage.replaceChildren(hero,cards);
  }
  function select(){
    const next=selectedId();
    selected=byId.has(next)?next:'NextDeveloper';
    renderList();updateRoute();renderStage();
  }
  fetch('./catalog.json',{credentials:'same-origin'}).then(r=>{
    if(!r.ok)throw Error('Katalog bulunamadı');return r.json();
  }).then(data=>{
    if(data.items.length!==60||new Set(data.items.map(x=>x.name)).size!==60)throw Error('Katalog eksik');
    source=data;list=data.items;byId=new Map(list.map(m=>[m.name,m]));
    $('family').append(new Option('Tümü',''));
    Object.entries(groups).forEach(([k,v])=>$('family').append(new Option(v,k)));
    $('search').addEventListener('input',renderList);$('family').addEventListener('change',renderList);
    for(const mode of ['simple','detailed'])$(mode).addEventListener('click',()=>{variant=mode;persist();renderStage()});
    document.querySelector('.skip-link').addEventListener('click',(event)=>{event.preventDefault();$('workspace').focus();});
    addEventListener('hashchange',select);
    $('app').setAttribute('aria-busy','false');select();
  }).catch(()=>{
    $('app').setAttribute('aria-busy','false');
    $('stage').replaceChildren(el('p','example','Tasarım kataloğu yüklenemedi. Sayfayı yeniden açmayı deneyin.'));
  });
})();
