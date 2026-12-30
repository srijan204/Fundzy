/* Shared catalogue logic: dated snapshots are never presented as live availability. */
(function(root){
const NE=['Assam','Arunachal Pradesh','Manipur','Meghalaya','Mizoram','Nagaland','Sikkim','Tripura'];
const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
function status(p,date=today()){
 const exact=date===today();if(exact&&p.deadlineAt&&!isNaN(Date.parse(p.deadlineAt))?Date.parse(p.deadlineAt)<Date.now():/^\d{4}-\d\d-\d\d$/.test(p.deadline||'')&&p.deadline<date)return 'past';
 if(p.window==='closed')return 'closed';
 if(p.window==='open'&&(exact&&p.openingAt?!isNaN(Date.parse(p.openingAt))&&Date.parse(p.openingAt)>Date.now():p.openingDate&&p.openingDate>date))return 'upcoming';
 if(p.window==='upcoming'){if(!p.openingDate||!p.deadline||p.openingDate>date||(exact&&p.openingAt&&!isNaN(Date.parse(p.openingAt))&&Date.parse(p.openingAt)>Date.now()))return 'upcoming';return 'open';}
 if(p.window==='open'&&p.deadline&&(p.deadline>=date||(exact&&p.deadlineAt&&Date.parse(p.deadlineAt)>=Date.now()))&&(!p.openingDate||p.openingDate<=date||(exact&&p.openingAt&&Date.parse(p.openingAt)<=Date.now())))return 'open';
 return 'check';
}
function label(p){return {past:'Past deadline — archived for reference',closed:'Applications closed for this cycle',open:'Listed open — confirm provider portal',upcoming:p.openingDate?'Opens '+p.openingDate:(p.cycleLabel||'Expected cycle — dates not announced'),check:'Check official notice'}[status(p)]}
function coverage(p,state){return !state||p.states?.includes(state)||p.states?.includes('National / All India')||(NE.includes(state)&&p.states?.includes('North Eastern Region'))}
function normalize(p){
 const q={...p};
 if(!q.providerType&&q.id.startsWith('nsp-2026-'))q.providerType='Central Government';
 if(q.id.startsWith('nsp-2026-')){q.freshRenewal=q.renewalOnly?'Renewal only in listed snapshot':(q.freshRenewal||'Check current official fresh/renewal rules');q.applicationSteps ||= ['Open official NSP listing','Read scheme specification and FAQ','Verify current eligibility and application window','Prepare requested documents','Apply through the official portal'];}
 const amounts=[[/Reliance Foundation Undergraduate/i,'Up to ₹2 lakh over programme duration'],[/Reliance Foundation Postgraduate/i,'Up to ₹6 lakh over programme duration'],[/HDFC Bank Parivartan ECSS — Undergraduate/i,'Up to ₹30,000 (general UG) or ₹50,000 (professional UG)'],[/HDFC Bank Parivartan ECSS — Postgraduate/i,'Up to ₹35,000 (general PG) or ₹75,000 (professional PG)']];
 for(const [pattern,amount] of amounts)if(pattern.test(q.name)&&/up to INR/i.test(q.description))q.award=amount+' (catalogue snapshot; verify official terms)';
 if(/LIC HFL Vidyadhan/i.test(q.name))q.providerType='Private / Corporate';
 return q;
}
function matches(p,f={}){const hay=[p.name,p.department,p.description,p.kind,...(p.eligibility||[]),...(p.levels||[]),...(p.courses||[]),p.studyDestination,p.studyScope].join(' ').toLowerCase();
 const st=status(p);
 return (!f.status&&!['past','closed'].includes(st)||!!f.status)&&(!f.q||hay.includes(f.q.toLowerCase().trim()))&&(!f.status|| (f.status==='current'?!['past','closed'].includes(st):st===f.status))&&(!f.level||p.levels?.includes(f.level))&&coverage(p,f.state)&&(!f.kind||p.kind===f.kind)&&(!f.provider||p.providerType===f.provider)&&(!f.course||p.courses?.includes(f.course))&&(!f.fresh||!p.renewalOnly)&&(!f.scope||p.studyScope===f.scope)&&(!f.destination||p.studyDestination===f.destination);
}
function discover(list,f){return list.filter(p=>matches(p,f)).sort((a,b)=>{const score=p=>(f.state&&p.states?.includes(f.state)?3:0)+(status(p)==='open'?3:status(p)==='upcoming'?2:status(p)==='check'?1:0);return score(b)-score(a)||a.name.localeCompare(b.name)})}
root.FundzyCatalogue={today,status,label,coverage,normalize,matches,discover};
if(Array.isArray(root.FUNDMENT_PROGRAMS))root.FUNDMENT_PROGRAMS=root.FUNDMENT_PROGRAMS.map(normalize).filter(p=>!['past','closed'].includes(status(p)));
if(typeof document!=='undefined'&&document.currentScript){
 const base=new URL('.',document.currentScript.src);
 const load=name=>new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=new URL(name,base).href;script.onload=resolve;script.onerror=reject;document.head.append(script)});
 root.FundzyBase=base.href;
 root.FundzyDataReady=(async()=>{
  try{await Promise.all([load('fundzy-config.js'),load('internships-data.js')]);await load('catalogue-refresh.js');await load('live-catalogue.js');await root.FundzyLiveReady;}catch{root.FundzyCatalogueState='Bundled snapshot; live service unavailable';}
  root.FUNDMENT_PROGRAMS=(root.FUNDMENT_PROGRAMS||[]).filter(p=>!['past','closed'].includes(status(p)));root.FUNDZY_INTERNSHIPS=(root.FUNDZY_INTERNSHIPS||[]).filter(p=>!['past','closed'].includes(status(p)));
  root.dispatchEvent(new Event('fundzy:catalogue'));
 })();
}
})(typeof window!=='undefined'?window:globalThis);
