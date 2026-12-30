(()=>{
const root=document.querySelector('#newsletterSignup');if(!root)return;
const $=id=>document.getElementById(id),form=$('newsletterForm'),info=$('newsletterMessage'),button=$('newsletterSubmit'),verify=$('newsletterVerify'),host=$('newsletterCaptcha');
let api='',ready=false,captcha='',widget=null,script=null,checking=false,sending=false,waitTimer;
const version='2026-12-30';
const state=x=>{info.textContent=x},valid=()=>form.checkValidity(),sync=()=>{button.disabled=!(ready&&captcha&&valid()&&!sending);verify.disabled=!(ready&&valid()&&!checking&&!sending);};
function finish(message){clearTimeout(waitTimer);checking=false;state(message);sync();}
function resetToken(message){captcha='';verify.textContent='Retry security check';finish(message);}
function arm(){clearTimeout(waitTimer);waitTimer=setTimeout(()=>resetToken('Verification is taking longer than expected. You can retry the security check.'),25000);}
function render(){
 try{
  if(widget!==null){window.turnstile.reset(widget);return;}
  widget=window.turnstile.render(host,{sitekey:window.FUNDZY_TURNSTILE_SITE_KEY,action:'fundzy_subscribe',size:host.clientWidth<300?'compact':'flexible',theme:'auto',retry:'never','refresh-expired':'manual','refresh-timeout':'manual',
   callback:t=>{captcha=t;verify.textContent='Restart security check';finish('Security check complete. Choose Subscribe for free to request a confirmation email.')},
   'expired-callback':()=>resetToken('Verification expired. Retry the security check.'),
   'timeout-callback':()=>resetToken('Verification timed out. Retry the security check.'),
   'error-callback':()=>{resetToken('Verification unavailable. Retry the security check or try again later.');return true;}
  });
 }catch{resetToken('Could not display the security check. Retry or refresh the page.');}
}
verify.addEventListener('click',()=>{
 if(!ready||!form.reportValidity()||checking||sending)return;
 captcha='';checking=true;state('Verifying…');sync();arm();
 if(window.turnstile){render();return}
 if(script)script.remove();
 script=document.createElement('script');script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';script.async=true;
 script.onload=()=>render();script.onerror=()=>resetToken('Unable to load the security check. Retry or refresh the page.');document.head.append(script);
});
form.addEventListener('input',sync);form.addEventListener('change',sync);
form.addEventListener('submit',async e=>{
 e.preventDefault();if(!ready||!form.reportValidity()||!captcha||sending)return;
 const token=captcha;captcha='';sending=true;sync();state('Checking your request…');
 try{const res=await fetch(api+'/newsletter/subscribe',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:$('newsletterEmail').value,consent:$('newsletterConsent').checked,adult:$('newsletterAdult').checked,noticeVersion:version,captcha:token}),signal:AbortSignal.timeout(15000)});const data=await res.json();if(!res.ok)throw Error(data.error||'Subscription unavailable');state(data.message);form.reset();}
 catch(err){state(err.message||'Try again later.');}
 finally{sending=false;checking=false;clearTimeout(waitTimer);if(widget!==null){try{window.turnstile.remove(widget)}catch{}widget=null;}verify.textContent='Start security check';sync();}
});
(async()=>{
 await window.FundzyDataReady;
 api=String(window.FUNDZY_API_BASE||'').replace(/\/$/,'');
 if(!api||!window.FUNDZY_TURNSTILE_SITE_KEY){state('Newsletter subscriptions will open after the service is configured.');return}
 try{const r=await fetch(api+'/newsletter/status',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!r.ok||!(await r.json()).enabled)throw Error();ready=true;state('Enter your email, confirm both choices, then start the security check.');sync();}
 catch{state('Newsletter subscriptions are not available right now. Please try later.');}
})();
})();
