;(()=>{
const src=document.currentScript?.src||location.href,base=new URL('.',src),path=n=>new URL(n,base).href;
const nav=document.getElementById('mainNav');if(nav&&!nav.querySelector('a[href$="internships.html"]')){const a=document.createElement('a');a.href=path('internships.html');a.textContent='Internships';const at=[...nav.querySelectorAll('a')].find(x=>/international\.html$/.test(x.getAttribute('href')));nav.insertBefore(a,at?.nextSibling||null)}
const footer=document.querySelector('.site-footer');if(footer){const note=document.createElement('p');note.className='fz-trust';note.textContent='Independent information platform. Fundzy does not award scholarships, guarantee selection, financial assistance or placements. Reported benefits, eligibility and deadlines may change. Always verify the official provider website. ';const a=document.createElement('a');a.href=path('support.html');a.textContent='Report incorrect information or a suspected scam.';note.append(a);footer.prepend(note)}
if(!/admin(?:\.html)?$/.test(location.pathname)){const manifest=document.createElement('link');manifest.rel='manifest';manifest.href=path('manifest.webmanifest');document.head.append(manifest);if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register(path('sw.js')).catch(()=>{});}
})();
;(()=>{
 const script=document.currentScript,base=new URL('.',script?.src||location.href),url=f=>new URL(f,base).href;
 const items=[['disclaimer.html','Disclaimer'],['copyright-policy.html','Copyright / removal'],['editorial-policy.html','Editorial policy'],['ai-privacy.html','Assistant privacy'],['data-rights.html','Data & privacy requests'],['safety.html','Student safety']];
 const links=document.querySelector('.footer-links');
 if(links)for(const [file,label] of items){if(!Array.from(links.querySelectorAll('a')).some(a=>a.href===url(file))){const a=document.createElement('a');a.href=url(file);a.textContent=label;links.append(a);}}
 const foot=document.querySelector('.footer-bottom');if(foot)for(const s of foot.querySelectorAll('span'))if(s.textContent.includes('All rights reserved'))s.textContent='© 2026 Fundzy. Original content rights reserved.';
 if(!document.querySelector('main'))return;
 const path=location.pathname;
 if(/(?:explore|active|upcoming|international|internships|finder|opportunity)\.html$/.test(path)){
  const hero=document.querySelector('.page-hero');if(hero){const p=document.createElement('p');p.className='fz-trust-inline';p.textContent='Reported benefits and deadlines may change. No guarantee of eligibility, award or placement. Always check the official portal.';hero.append(p);}
 }
 // Native dialog avoids navigating without an explicit second action. Modified clicks retain browser behavior.
 if(!('HTMLDialogElement' in window)||document.querySelector('.fz-external-dialog'))return;
 const modal=document.createElement('dialog');modal.className='modal fz-external-dialog';modal.setAttribute('aria-labelledby','fz-leave-title');
 modal.innerHTML='<h2 id="fz-leave-title">You are leaving Fundzy</h2><p>Verify the provider’s domain, current notice, eligibility, fees and document requirements. Fundzy does not control the application process or guarantee selection.</p><p id="fz-leave-domain"></p><div class="fz-actions"><button class="button" type="button">Cancel</button><a class="button button-lime" target="_blank" rel="noopener noreferrer">Continue to provider ↗</a></div>';
 document.body.append(modal);
 const go=modal.querySelector('a'),cancel=modal.querySelector('button');let origin;
 cancel.onclick=()=>modal.close();modal.addEventListener('close',()=>{go.removeAttribute('href');origin?.focus();});
 go.addEventListener('click',()=>{setTimeout(()=>modal.close(),0)});
 document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  const a=e.target.closest?.('a[href]');if(!a||a===go||a.closest('footer')||a.closest('#newsletterSignup')||a.closest('.legal-policy'))return;
  let dest;try{dest=new URL(a.href)}catch{return}
  if(dest.protocol!=='https:'||dest.origin===location.origin)return;
  if(!(a.id==='detailOfficial'||/official|provider|apply|portal/i.test(a.textContent)||a.closest('#opDetail')))return;
  e.preventDefault();origin=a;go.href=dest.href;modal.querySelector('#fz-leave-domain').textContent='Destination: '+dest.hostname;modal.showModal();
 });
})();
