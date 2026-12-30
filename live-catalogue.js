window.FundzyLiveReady=(async()=>{
 const show=s=>{window.FundzyCatalogueState=s;document.querySelectorAll('[data-catalogue-state]').forEach(e=>e.textContent=s)};
 show('Bundled catalogue • updated 30 Dec 2026; individual source dates shown');
 const api=String(window.FUNDZY_API_BASE||'').replace(/\/$/,'');
 if(!api)return;
 try{
  const r=await fetch(api+'/catalogue',{signal:AbortSignal.timeout(8000),cache:'no-store'});
  if(!r.ok)throw Error('Unavailable');const data=await r.json();
  const safe=p=>p&&/^[a-z0-9-]+$/.test(p.id)&&typeof p.name==='string'&&Array.isArray(p.levels)&&Array.isArray(p.states)&&[p.url,p.sourceUrl].every(u=>{try{return new URL(u).protocol==='https:'}catch{return false}});
  if(data.version!=="3.1"||!Array.isArray(data.records)||!data.records.every(safe)||new Set(data.records.map(p=>p.id)).size!==data.records.length)throw Error('Invalid snapshot');
  const current=data.records.filter(p=>!['past','closed'].includes(FundzyCatalogue.status(p)));
  window.FUNDMENT_PROGRAMS=current.filter(p=>p.opportunityType!=='internship').map(FundzyCatalogue.normalize);
  window.FUNDZY_INTERNSHIPS=current.filter(p=>p.opportunityType==='internship');
  show(data.mode==='database'?'Published catalogue • official source dates shown on each record':'Worker bundled snapshot • database not configured');
 }catch{show('Live service unavailable • showing bundled snapshot, not live availability');}
})();;(()=>{
 // Legacy indexed guides remain accessible, but the current catalogue controls their displayed facts.
 if(!/\/guides\/[^/]+\.html$/.test(location.pathname))return;
 window.addEventListener('fundzy:catalogue',()=>{
  const id=decodeURIComponent(location.pathname.split('/').pop().replace(/\.html$/,'')),p=(window.FUNDMENT_PROGRAMS||[]).find(x=>x.id===id);
  const main=document.querySelector('main .page-content');if(!main)return;
  const panel=document.createElement('article');panel.className='page-panel';
  const heading=document.createElement('h2');heading.textContent=p?FundzyCatalogue.label(p):'This guide is no longer in the current catalogue';
  const msg=document.createElement('p');msg.textContent=p?'Deadline: '+(p.deadline||'Not announced')+' • Source checked: '+(p.sourceDate||'Not confirmed')+' • '+(window.FundzyCatalogueState||'Bundled snapshot'):'Search the current catalogue for active opportunities.';
  const link=document.createElement('a');link.className='button button-lime';link.href=new URL(p?'opportunity.html?id='+encodeURIComponent(id):'explore.html',window.FundzyBase).href;link.textContent=p?'View current details, source and tracker ↗':'Explore scholarships ↗';
  panel.append(heading,msg,link);main.replaceChildren(panel);
  // Replace legacy top action, avoiding links to stale guide materials.
  const top=document.querySelector('.page-actions a');if(top){top.href=link.href;top.textContent=link.textContent}
 });
})();
