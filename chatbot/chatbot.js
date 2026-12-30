(() => {
  "use strict";

  // Fundzy 3.3: local-by-default; optional, explicit adult consent for Google Gemini conversation.
  if (document.getElementById("fz-chat")) return;

  const launch = document.createElement("button");
  launch.id = "fz-launch";
  launch.type = "button";
  launch.innerHTML = '<span class="fz-launch-icon" aria-hidden="true">✦</span><span class="fz-launch-label">Ask Fundzy AI</span>';
  launch.setAttribute("aria-label", "Open Fundzy AI Assistant");
  launch.setAttribute("aria-expanded", "false");
  launch.setAttribute("aria-controls", "fz-chat");

  const panel = document.createElement("section");
  panel.id = "fz-chat";
  panel.dataset.release = "3.3.1-gemini";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "false");
  panel.setAttribute("aria-label", "Fundzy scholarship assistant");
  panel.innerHTML = `
    <header id="fz-head">
      <div class="fz-brand">
        <span class="fz-brand-mark" aria-hidden="true">✳</span>
        <span class="fz-brand-copy"><strong>Fundzy AI</strong><small>Your scholarship & internship guide</small></span>
        <span class="fz-online"><i></i> AI assistant</span>
      </div>
      <button id="fz-clear" class="fz-icon-button" type="button" aria-label="Clear chat" title="Clear chat">↺</button><button id="fz-close" class="fz-icon-button" type="button" aria-label="Close chat">×</button>
    </header>
    <div id="fz-welcome">
      <span class="fz-welcome-spark" aria-hidden="true">✦</span>
      <strong>Hey there! What can I help you find?</strong>
      <p>Ask about scholarships in India or overseas, eligibility, documents or application steps. Regional keyword matching is a preview; results may remain in English.</p>
    </div>
    <div id="fz-log" aria-live="polite" aria-relevant="additions text"></div>
    <div id="fz-suggestions">
      <span class="fz-suggest-label">QUICK QUESTIONS</span>
      <button type="button">Which scholarships are open now?</button>
      <button type="button">Upcoming internships</button><button type="button">What documents should I prepare?</button>
    </div>
    <form id="fz-form">
      <label class="fz-sr-only" for="fz-input">Your scholarship question</label>
      <input id="fz-input" maxlength="700" autocomplete="off" enterkeyhint="send" placeholder="Search opportunities / अवसर खोजें…" />
      <button id="fz-send" type="submit" aria-label="Send message"><span>Send</span><b aria-hidden="true">↑</b></button>
    </form>
    <div id="fz-hint">Independent student guide · Verify details on official portals. Local catalogue search. Do not share personal information.</div>
  `;

  document.body.append(launch, panel);
  {
    launch.querySelector('.fz-launch-label').textContent='Ask Fundzy';
    launch.setAttribute('aria-label','Open Fundzy catalogue assistant');
    panel.querySelector('.fz-brand-copy strong').textContent='Fundzy Assistant';
    panel.querySelector('.fz-online').lastChild.textContent=' Ready';
    panel.querySelector('#fz-welcome p').textContent='Ask about scholarships, internships, eligibility or application steps.';
    panel.querySelector('#fz-input').placeholder='Search opportunities / अवसर खोजें…';
    const hint=panel.querySelector('#fz-hint');hint.textContent='Do not share your own or anyone else’s personal, sensitive or confidential information. Verify all details with official providers. ';
    const path=new URL('../',document.currentScript?.src||location.href);
    for(const [file,label] of [['privacy-policy.html','Privacy Policy'],['ai-privacy.html','Assistant safety']]){const a=document.createElement('a');a.href=new URL(file,path).href;a.textContent=label;hint.append(a,document.createTextNode(' · '));}hint.append('Catalogue assistant · Verify provider details.');
  }
  const newsletter=document.querySelector('#newsletterSignup');
  if(newsletter){
    const update=()=>{const r=newsletter.getBoundingClientRect();document.body.classList.toggle('fz-newsletter-in-view',r.top<window.innerHeight&&r.bottom>0)};
    if('IntersectionObserver' in window){new IntersectionObserver(update).observe(newsletter);}
    else {window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);}
    update();
  }
  const log = panel.querySelector("#fz-log");
  const input = panel.querySelector("#fz-input");
  const form = panel.querySelector("#fz-form");
  const send = panel.querySelector("#fz-send");
  const close = panel.querySelector("#fz-close");
  const welcome = panel.querySelector("#fz-welcome");
  const suggestions = panel.querySelector("#fz-suggestions");
  const clear=panel.querySelector("#fz-clear");
  function privatePattern(s){return /(?:\p{Nd}[\s-]?){10,}|\b(?:my name is|my address is|my phone is|i live at)\s+\S+/iu.test(s)||/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}|\b[A-Z]{5}[0-9]{4}[A-Z]\b|(?:\d[ -]?){10,}|\b(?:aadhaar|aadhar|pan|otp|password|passcode|account number|bank account|phone number|email address|home address)\s*[:=]\s*\S+|\b(?:otp|pin|passcode)\s+(?:is\s+)?\d{4,8}\b|\b(?:password|passcode)\s+is\s+\S+|(?:आधार|ओटीपी|पासवर्ड|बैंक खाता)\s*[:=]?\s*[0-9०-९]{4,}/i.test(s);}
  let busy = false;
  let lastLocalQuestion="";
  let previousFocus = null;

  let aiEnabled=false, aiAvailable=false, previousAIQuestion="", healthChecked=false;
  const apiBase=()=>{try{const u=new URL(String(window.FUNDZY_API_BASE||""));return u.protocol==="https:"&&!u.username&&!u.password?u.origin:""}catch{return ""}};
  const aiControl=document.createElement("div");
  aiControl.hidden=true;
  aiControl.style.cssText="flex:0 0 auto;margin:0 13px .25rem;font-size:.72rem;line-height:1.35";
  const aiNotice=document.createElement("span");
  aiNotice.textContent="AI chat sends questions to Google Gemini. Never share your own or others’ private information.";
  const aiButton=document.createElement("button");
  aiButton.type="button";
  aiButton.textContent="I’m 18+ · Enable AI chat";
  aiButton.style.cssText="display:block;margin-top:.25rem;padding:.25rem .45rem;border:1px solid currentColor;border-radius:6px;background:transparent;color:inherit;font:inherit;cursor:pointer";
  aiControl.append(aiNotice,aiButton);
  form.before(aiControl);
  function updateAIMode(){
    aiControl.hidden=!aiAvailable;
    aiButton.textContent=aiEnabled?"Turn off AI chat":"I’m 18+ · Enable AI chat";
    aiNotice.textContent=aiEnabled?"AI chat is on. Do not share personal information.":"Google Gemini processes chat questions. Enable only if you are 18+ and consent for this session. Do not share private information.";
    panel.querySelector(".fz-brand-copy strong").textContent=aiEnabled?"Fundzy AI":"Fundzy Assistant";
    panel.querySelector(".fz-online").lastChild.textContent=aiEnabled?" AI chat":" Ready";
    aiButton.disabled=busy;
  }
  aiButton.addEventListener("click",()=>{
    if(busy||!aiAvailable)return;
    aiEnabled=!aiEnabled;previousAIQuestion="";
    updateAIMode();
  });
  async function checkAI(){
    if(healthChecked)return;
    healthChecked=true;
    try{
      await window.FundzyDataReady;
      const base=apiBase();
      if(!base)return;
      const r=await fetch(base+"/health",{cache:"no-store",signal:AbortSignal.timeout(5000)});
      if(!r.ok)return;
      const health=await r.json();aiAvailable=health.conversationalAI===true&&health.aiProvider==="Google Gemini";
      updateAIMode();
    }catch{}
  }
  // Append exact server-returned facts only if the record/link also exists in the locally loaded catalogue.
  function renderAISources(container,sources,question){
    if(!Array.isArray(sources)||!sources.length)return;
    const language=regionalNormalize(question,"auto");
    const lang=language.hi?"hi":language.mix?"hinglish":language.regional?.id||"en";
    const words=resultCopy[lang]||resultCopy.en;
    const local=[...(window.FUNDMENT_PROGRAMS||[]),...(window.FUNDZY_INTERNSHIPS||[])];
    for(const source of sources.slice(0,3)){
      if(!source||typeof source.id!=="string")continue;
      const p=local.find(x=>x.id===source.id);
      if(!p||!source.sourceUrl||![p.sourceUrl,p.url].includes(source.sourceUrl))continue;
      const status=source.status;
      if(!["open","upcoming","check"].includes(status))continue;
      const card=document.createElement("p");
      const heading=document.createElement("strong");heading.textContent=p.name;
      const link=document.createElement("a");link.href=source.sourceUrl;link.target="_blank";link.rel="noopener noreferrer";link.textContent=words[6];
      const stamp=status==="open"?words[1]:status==="upcoming"?words[2]:words[3];
      const date=typeof source.deadline==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(source.deadline)?source.deadline:words[7];
      card.append(heading,document.createTextNode(" · "+stamp+" · "+words[4]+": "+date+" · "),link);
      if(typeof source.award==="string"&&source.award.trim()){
        const benefit=document.createElement("small");benefit.style.cssText="display:block;margin-top:.2rem";
        const benefitLabel=lang==="hi"?"सूचीबद्ध लाभ":lang==="bn"?"প্রকাশিত সুবিধা":lang==="gu"?"જાહેર કરેલા લાભ":"Reported benefit";
        benefit.textContent=benefitLabel+": "+source.award.slice(0,300);card.append(benefit);
      }
      container.append(card);
    }
  }
  async function requestAI(question){
    const base=apiBase();if(!base||!aiEnabled)throw Error("local");
    const response=await fetch(base+"/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:question,previous:previousAIQuestion,adultAttested:true,consent:true}),signal:AbortSignal.timeout(48000),cache:"no-store"});
    if(!response.ok)throw Error("local");
    const data=await response.json();
    if(data.ok!==true||data.mode!=="conversational"||typeof data.reply!=="string"||!data.reply.trim()||data.reply.length>6000)throw Error("local");
    previousAIQuestion=question;return data;
  }

  function scrollLog() {
    requestAnimationFrame(() => { log.scrollTop = log.scrollHeight; });
  }

  function renderAnswer(container,text) {
    container.replaceChildren();
    const allowed=new Set(['https://scholarships.gov.in/All-Scholarships',...getCatalogue().flatMap(p=>[p.url,p.sourceUrl])].filter(Boolean));
    function inline(el,value){
      const pattern=/\*\*([^*]+)\*\*|\[([^\]]+)\]\((https:\/\/[^\s)]+)\)|(https:\/\/[^\s<>]+)/g;
      let start=0;
      for(const m of value.matchAll(pattern)){
        el.append(document.createTextNode(value.slice(start,m.index)));start=m.index+m[0].length;
        if(m[1]){const b=document.createElement('strong');b.textContent=m[1];el.append(b);}
        else {const url=(m[3]||m[4]).replace(/[.,;]$/,'');if(allowed.has(url)){const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=m[2]||url;el.append(a);}else el.append(document.createTextNode(m[2]||m[4]));}
      }
      el.append(document.createTextNode(value.slice(start)));
    }
    let list=null;
    for(const raw of String(text).split(/\r?\n/)){
      const line=raw.trim();if(!line){list=null;continue;}
      const item=line.match(/^([-*•]|\d+[.)])\s+(.+)$/),heading=line.match(/^#{1,6}\s+(.+)$/);
      if(item){const tag=/^\d/.test(item[1])?'ol':'ul';if(!list||list.tagName.toLowerCase()!==tag){list=document.createElement(tag);container.append(list);}const li=document.createElement('li');inline(li,item[2]);list.append(li);continue}
      list=null;if(/^---+$/.test(line))continue;const block=document.createElement(heading?'h4':'p');inline(block,heading?heading[1]:line);container.append(block);
    }
  }
  function addMessage(text, who = "bot", extraClass = "") {
    const row = document.createElement("div");
    row.className = `fz-message-row ${who}`;
    const bubble = document.createElement("div");
    bubble.className = `fz-message ${who} ${extraClass}`.trim();
    bubble.dir = "auto";
    bubble.textContent = text;
    row.append(bubble);
    log.append(row);
    scrollLog();
    return bubble;
  }

  function setOpen(open) {
    panel.hidden = !open;
    launch.setAttribute("aria-expanded", String(open));
    launch.classList.toggle("is-open", open);
    if (open) {
      checkAI();
      previousFocus = document.activeElement;
      document.body.classList.add("fz-chat-open");
      window.setTimeout(() => input.focus({ preventScroll: true }), 60);
    } else {
      document.body.classList.remove("fz-chat-open");
      if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
      else launch.focus();
    }
  }

  function getCatalogue() {
    const list = [...(window.FUNDMENT_PROGRAMS||[]),...(window.FUNDZY_INTERNSHIPS||[])];
    return list.map(p => ({
      name: p.name || "",
      studyDestination: p.studyDestination || "India",
      department: p.department || "",
      providerType: p.providerType || "",
      levels: Array.isArray(p.levels) ? p.levels : [],
      courses: Array.isArray(p.courses) ? p.courses : [],
      states: Array.isArray(p.states) ? p.states : [],
      description: p.description || "",
      eligibility: Array.isArray(p.eligibility) ? p.eligibility : [],
      docs: Array.isArray(p.docs) ? p.docs : [],
      deadline: p.deadline || "",
      window: window.FundzyCatalogue?.status(p) || "check",
      award: p.award || "",
      renewalOnly: !!p.renewalOnly,
      sourceUrl: p.sourceUrl || "",
      url: p.url || "",
      source: p.source || "",
      sourceDate: p.sourceDate || "",
      note: p.note || ""
    }));
  }

  function setBusy(value) {
    busy = value;
    aiButton.disabled=value;
    clear.disabled=value;
    send.disabled = value;
    input.disabled = value;
    send.querySelector("span").textContent = value ? "Wait" : "Send";
    send.querySelector("b").textContent = value ? "…" : "↑";
    form.classList.toggle("is-busy", value);
  }

  // Fundzy 3.1.4 — deterministic local-only catalogue search + regional keyword preview.
  // Catalogue tags are discovery hints, never eligibility determinations.
  const norm = value => String(value ?? "").normalize("NFKC").toLowerCase()
    .replace(/[’'\u200c\u200d\ufeff]/g, "").replace(/[^\p{L}\p{M}\p{N}]+/gu, " ").trim();
  const tokens = value => norm(value).split(/\s+/).filter(Boolean);
  const phrase = (text, term) => (" "+norm(text)+" ").includes(" "+norm(term)+" ");
  const any = (text, terms) => terms.some(term=>phrase(text,term));
  const courseGroups=[
    ["BCA / MCA",["bca","mca","bachelor of computer applications","master of computer applications"]],
    ["B.Tech / M.Tech",["b tech","btech","m tech","mtech","engineering"]],
    ["BBA / MBA / BBM",["bba","mba","bbm"]],
    ["B.Com / M.Com",["b com","bcom","m com","mcom"]],
    ["B.Sc / M.Sc",["b sc","bsc","m sc","msc"]],
    ["BA / MA",["ba","ma","bachelor of arts","master of arts"]],
    ["MBBS / BDS",["mbbs","bds"]],["Nursing / Pharmacy",["nursing","pharmacy","b pharm","m pharm"]],
    ["LLB / LLM",["llb","llm"]],["B.Ed / M.Ed",["b ed","m ed","bed","med"]],
    ["Diploma / Polytechnic",["diploma","polytechnic"]],["PhD / Research",["phd","doctoral"]],
    ["Journalism",["journalism"]],["Vocational courses",["vocational"]],["School education",["school","class 10","class 12"]]
  ];
  const graduate=["mca","mba","m tech","mtech","m com","mcom","m sc","msc","ma","llm","m ed","med","master of computer applications","master of arts"];
  const undergrad=["bca","b tech","btech","bba","bbm","b com","bcom","b sc","bsc","ba","mbbs","bds","llb","b ed","bed","bachelor of computer applications","bachelor of arts"];
  const filler=new Set(("fundzy a an the to for of in on at is am are was were be been being it this that these those i me my you your we our them us want need looking find search show tell give help please any all some list information details about can could would should do does did how which what when where who now currently current available opening openings opportunity opportunities scholarship scholarships fellowship fellowships internship internships intern interns student students apply application applications eligibility eligible requirements requirement criteria benefits amount amounts stipend stipends funding deadline deadlines due closing date dates docs documents document needed prepare open active ongoing upcoming expected next cycle cycles abroad overseas international domestic government official govt india indian undergraduate postgraduate bachelors bachelor masters master research school degree course courses college university programme program programmes programs year years mujhe chahiye batao bataiye hai hain kaun kya kaise koi ke ki ka ko se mein me main mera meri liye milti milega milegi karo karna abhi kab wala wali aur ya par mujhe hamare mere apne detail more brief short concise summary dedo bata do dijiye dikhao dikhaiye batado छात्र छात्राओं छात्रवृत्ति इंटर्नशिप मुझे चाहिए बताओ बताइए लिए कौन क्या कैसे है हैं की का के में से और अब अभी कब आवेदन अवसर उपलब्ध जानकारी").split(/\s+/));
  /* Regional search lexicon, preview. Pipe-separated phrases are search aliases,
   not certified translations. Preserve unknown words rather than silently
   removing restrictions. Entries for shared scripts / lower-resource languages
   require community review. */
const regionalPacks = [
  ["hi","Hindi / हिन्दी","छात्रवृत्ति|छात्रवृत्तियाँ|स्कॉलरशिप|वजीफा","इंटर्नशिप|इंटरनशिप|इंटरन्शिप|इन्टर्नशिप","खुली|खुला|चालू|अभी|वर्तमान","आगामी|आने वाली|आने वाले","दस्तावेज|दस्तावेज़|कागजात","विदेश|विदेशी","बताओ|बताएं|बताइए|जानकारी|मुझे|चाहिए|की|का|के|लिए|में|से|है|हैं|क्या|कौन|सी|से|दो|दिखाओ|विवरण","आधिकारिक सूचना की जाँच करें।"],
  ["as","Assamese / অসমীয়া","বৃত্তি|ছাত্ৰবৃত্তি|স্কলাৰশ্বিপ","ইণ্টাৰ্নশ্বিপ|ইন্টাৰ্নশ্বিপ","এতিয়া|বৰ্তমান|খোলা","আগন্তুক|আহিবলগীয়া","নথিপত্ৰ","বিদেশ","মোক|লাগে|বিষয়ে|তথ্য|দিয়ক|দেখুৱাওক|কি|কোন|আছে","আবেদন কৰাৰ আগতে চৰকাৰী বা প্ৰদানকাৰীৰ ৱেবছাইট পৰীক্ষা কৰক।"],
  ["bn","Bengali / বাংলা","বৃত্তি|শিক্ষাবৃত্তি|স্কলারশিপ|স্কলারশীপ","ইন্টার্নশিপ|ইন্টার্নশীপ","বর্তমান|এখন|খোলা|চলমান","আসন্ন|আগামী","নথি|কাগজপত্র|ডকুমেন্ট","বিদেশ|বিদেশে","আমাকে|আমার|চাই|দিন|দাও|বলো|বলুন|দেখান|দেখাও|সম্পর্কে|তথ্য|বিস্তারিত|কি|কী|কোন|আছে|জন্য|এর","আবেদনের আগে অফিসিয়াল বিজ্ঞপ্তি যাচাই করুন।"],
  ["brx","Bodo / बड़ो","जलपानि|स्कलारशिप|स्कॉलरशिप","इन्टार्नशिप|इंटर्नशिप|इन्टर्नशिप","दानिया|खुला","आगामी","दस्ताबेज","विदेश","फोरमाय|गोनां|फोर",""],
  ["doi","Dogri / डोगरी","विद्यार्थी बजीफा|बजीफा|स्कॉलरशिप|छात्रवृत्ति","इंटर्नशिप|इंटरनशिप","हून|खुल्ली|चालू","आगामी|औने आह्ली","दस्तावेज","परदेस|विदेश","मिगी|दस्सो|दस्स|दी|दा|दे|चाहिदी|चाहिदा|जानकारी",""],
  ["gu","Gujarati / ગુજરાતી","શિષ્યવૃત્તિ|સ્કોલરશિપ|સ્કોલરશીપ","ઇન્ટર્નશિપ|ઇન્ટરશિપ|ઈન્ટર્નશિપ","હાલ|હાલમાં|અત્યારે|ખુલ્લી|ચાલુ","આગામી|આવનારી","દસ્તાવેજો|દસ્તાવેજ","વિદેશ|વિદેશમાં","મને|જોઈએ|જોઇએ|વિશે|માહિતી|વિગતો|આપો|બતાવો|કઈ|કયા|શું|છે|માટે|ની|નો|ના","અરજી કરતા પહેલાં સત્તાવાર સૂચના તપાસો."],
  ["kn","Kannada / ಕನ್ನಡ","ವಿದ್ಯಾರ್ಥಿವೇತನ|ವಿದ್ಯಾರ್ಥಿ ವೇತನ|ಸ್ಕಾಲರ್‌ಶಿಪ್|ಸ್ಕಾಲರ್ಶಿಪ್","ಇಂಟರ್ನ್‌ಶಿಪ್|ಇಂಟರ್ನ್ಶಿಪ್|ಇಂಟರ್ನ್ ಶಿಪ್","ಪ್ರಸ್ತುತ|ಈಗ|ತೆರೆದಿರುವ","ಮುಂಬರುವ|ಮುಂದಿನ","ದಾಖಲೆಗಳು|ದಾಖಲೆ","ವಿದೇಶ|ವಿದೇಶದಲ್ಲಿ","ನನಗೆ|ಬೇಕು|ಬಗ್ಗೆ|ಮಾಹಿತಿ|ನೀಡಿ|ಕೊಡಿ|ತೋರಿಸಿ|ಯಾವ|ಏನು|ಇವೆ|ಗಾಗಿ","ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮೊದಲು ಅಧಿಕೃತ ಸೂಚನೆಯನ್ನು ಪರಿಶೀಲಿಸಿ."],
  ["ks","Kashmiri / کٲشُر","وظیفہ|سکالرشپ|سکالر شپ|स्कॉलरशिप","انٹرن شپ|انٹرنشپ|इंटर्नशिप","وُنکینس|ونکینس|موجودہ","آگامِد|आगामी","دستاویز","بیرون ملک|विदेश","مے|معلومات|دِیو|دیِو",""],
  ["kok","Konkani / कोंकणी","शिश्यवृत्ती|शिष्यवृत्ती|स्कॉलरशिप","इंटर्नशिप|इंटर्नशीप","आतां|आता|चालू","फुडली|फुडें|आगामी","कागदपत्रां|दस्तावेज","परदेश|विदेश","म्हाका|जाय|सांगात|सांग|माहिती|खातीर|विशीं",""],
  ["mai","Maithili / मैथिली","छात्रवृत्ति|छात्रवृत्तिक|स्कॉलरशिप","इंटर्नशिप|इंटरनशिप","एखन|अखन|खुलल|चालू","आगामी|आबय बला","कागजात|दस्तावेज","विदेश","हमरा|अहाँ|चाही|बताउ|बताबू|जानकारी|क|के|दिअ|मे",""],
  ["ml","Malayalam / മലയാളം","സ്കോളർഷിപ്പ്|സ്കോളർഷിപ്പുകൾ|വിദ്യാർത്ഥിവേതനം","ഇന്റേൺഷിപ്പ്|ഇന്റേൺഷിപ്പുകൾ|ഇന്റേണ്‍ഷിപ്പ്","നിലവിലെ|നിലവിൽ|ഇപ്പോൾ|തുറന്ന","വരാനിരിക്കുന്ന|അടുത്ത","രേഖകൾ|ഡോക്യുമെന്റുകൾ","വിദേശം|വിദേശത്ത്","എനിക്ക്|വേണം|കുറിച്ച്|വിവരങ്ങൾ|വിവരം|തരൂ|കാണിക്കൂ|ഏത്|എന്ത്|ഉണ്ട്|വേണ്ടി","അപേക്ഷിക്കുന്നതിന് മുമ്പ് ഔദ്യോഗിക അറിയിപ്പ് പരിശോധിക്കുക."],
  ["mni","Manipuri / Meitei / মৈতৈলোন্","স্কোলারশিপ|স্কলারশিপ|ꯁ꯭ꯀꯣꯂꯥꯔꯁꯤꯞ","ইন্টর্নশিপ|ইন্টার্নশিপ|ꯏꯟꯇꯔꯟꯁꯤꯞ","হৌজিক|ꯍꯧꯖꯤꯛ","আগামী","ডকুমেন্ট|ꯗꯣꯀꯨꯃꯦꯟꯠ","বিদেশ","ঐহাক|পীবিয়ু|ꯄꯤꯕꯤꯌꯨ",""],
  ["mr","Marathi / मराठी","शिष्यवृत्ती|स्कॉलरशिप|शिष्यवृत्त्या","इंटर्नशिप|इंटर्नशीप","सध्या|आत्ता|चालू|खुल्या","आगामी|येणाऱ्या","कागदपत्रे|कागदपत्र","परदेश|परदेशात|विदेश","मला|हवी|हवे|हव्या|माहिती|बद्दल|सांगा|द्या|दाखवा|कोणती|कोणत्या|आहेत|आहे|साठी|ची|च्या","अर्ज करण्यापूर्वी अधिकृत सूचना तपासा."],
  ["ne","Nepali / नेपाली","छात्रवृत्ति|स्कलरशिप|स्कॉलरशिप","इन्टर्नशिप|इंटर्नशिप","अहिले|हाल|खुला","आगामी|आउने","कागजात|कागजपत्र","विदेश|विदेशमा","मलाई|चाहिन्छ|जानकारी|दिनुहोस्|देखाउनुहोस्|बारे|कुन|के|छन्|छ|लागि","आवेदन गर्नुअघि आधिकारिक सूचना हेर्नुहोस्।"],
  ["or","Odia / ଓଡ଼ିଆ","ଛାତ୍ରବୃତ୍ତି|ବୃତ୍ତି|ସ୍କଲାରସିପ୍","ଇଣ୍ଟର୍ନସିପ୍|ଇଣ୍ଟର୍ନଶିପ୍","ବର୍ତ୍ତମାନ|ଏବେ|ଖୋଲା","ଆଗାମୀ|ଆସନ୍ତା","ଦଲିଲ|ଦସ୍ତାବିଜ","ବିଦେଶ|ବିଦେଶରେ","ମୋତେ|ଦରକାର|ବିଷୟରେ|ସୂଚନା|ତଥ୍ୟ|ଦିଅନ୍ତୁ|କୁହନ୍ତୁ|କେଉଁ|କଣ|ଅଛି|ପାଇଁ","ଆବେଦନ ପୂର୍ବରୁ ଅଧିକୃତ ସୂଚନା ଯାଞ୍ଚ କରନ୍ତୁ।"],
  ["pa","Punjabi / ਪੰਜਾਬੀ","ਵਜ਼ੀਫ਼ਾ|ਵਜ਼ੀਫਾ|ਵਜ਼ੀਫੇ|ਸਕਾਲਰਸ਼ਿਪ|ਸਕਾਲਰਸ਼ਿਪਾਂ","ਇੰਟਰਨਸ਼ਿਪ|ਇੰਟਰਨਸ਼ਿਪਾਂ","ਹੁਣ|ਮੌਜੂਦਾ|ਖੁੱਲ੍ਹੀਆਂ|ਚੱਲ ਰਹੀਆਂ","ਆਉਣ ਵਾਲੀਆਂ|ਆਗਾਮੀ","ਦਸਤਾਵੇਜ਼|ਕਾਗਜ਼ਾਤ","ਵਿਦੇਸ਼|ਵਿਦੇਸ਼ ਵਿੱਚ","ਮੈਨੂੰ|ਚਾਹੀਦੀ|ਚਾਹੀਦਾ|ਬਾਰੇ|ਜਾਣਕਾਰੀ|ਦਿਓ|ਦੱਸੋ|ਕਿਹੜੀ|ਕਿਹੜੀਆਂ|ਕੀ|ਹੈ|ਹਨ|ਲਈ|ਦੀ|ਦੇ","ਅਰਜ਼ੀ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਅਧਿਕਾਰਤ ਸੂਚਨਾ ਜਾਂਚੋ।"],
  ["sa","Sanskrit / संस्कृतम्","छात्रवृत्तिः|छात्रवृत्ति|शिष्यवृत्तिः","प्रशिक्षणम्|प्रशिक्षणावसरः|इंटर्नशिप","अधुना|सम्प्रति|वर्तमान","आगामि|आगामी","प्रलेखाः|दस्तावेजाः","विदेशे|विदेश","मह्यम्|सूचनाम्|वदतु|ददातु|किम्|का|काः|सन्ति|अस्ति",""],
  ["sat","Santali / ᱥᱟᱱᱛᱟᱲᱤ","ᱥᱠᱚᱞᱟᱨᱥᱤᱯ|স্কলারশিপ|स्कॉलरशिप","ᱤᱱᱴᱟᱨᱱᱥᱤᱯ|ইন্টার্নশিপ|इंटर्नशिप","ᱱᱤᱛᱚᱜ|এখন","ᱦᱤᱡᱩᱜ","ᱰᱚᱠᱩᱢᱮᱱᱴ","ᱵᱤᱫᱮᱥ","ᱤᱧ|ᱢᱮ|ᱠᱚ",""],
  ["sd","Sindhi / سنڌي","وظيفو|وظيفا|اسڪالرشپ|اسڪالر شپ|स्कॉलरशिप","انٽرنشپ|انٽرن شپ|इंटर्नशिप","هاڻي|موجوده|کليل","ايندڙ","دستاويز","پرڏيهه|ٻاهرين ملڪ","مون کي|گهرجي|بابت|ڄاڻ|ڏيو|ٻڌايو|ڪهڙا|ڇا|آهن",""],
  ["ta","Tamil / தமிழ்","உதவித்தொகை|கல்வி உதவித்தொகை|ஸ்காலர்ஷிப்","இன்டர்ன்ஷிப்|இண்டர்ன்ஷிப்|இன்டர்ன்ஷிப்கள்|பயிற்சி வாய்ப்பு","தற்போது|தற்போதைய|இப்போது|திறந்திருக்கும்","வரவிருக்கும்|அடுத்த","ஆவணங்கள்|ஆவணம்","வெளிநாடு|வெளிநாட்டில்","எனக்கு|வேண்டும்|பற்றி|தகவல்|விவரங்கள்|கொடுங்கள்|சொல்லுங்கள்|காட்டுங்கள்|என்ன|எந்த|உள்ளது|உள்ளன|க்கான","விண்ணப்பிக்கும் முன் அதிகாரப்பூர்வ அறிவிப்பைச் சரிபார்க்கவும்."],
  ["te","Telugu / తెలుగు","ఉపకారవేతనం|ఉపకార వేతనం|స్కాలర్‌షిప్|స్కాలర్షిప్|స్కాలర్షిప్లు","ఇంటర్న్‌షిప్|ఇంటర్న్షిప్|ఇంటర్న్ షిప్","ప్రస్తుతం|ఇప్పుడు|తెరిచిన","రాబోయే|తదుపరి","పత్రాలు|డాక్యుమెంట్లు","విదేశాలు|విదేశాల్లో","నాకు|కావాలి|గురించి|సమాచారం|వివరాలు|ఇవ్వండి|చెప్పండి|చూపించండి|ఏ|ఏవి|ఉన్నాయి|కోసం","దరఖాస్తు చేసే ముందు అధికారిక ప్రకటనను తనిఖీ చేయండి."],
  ["ur","Urdu / اردو","وظیفہ|وظائف|اسکالرشپ|اسکالر شپ|سکالرشپ","انٹرن شپ|انٹرنشپ","ابھی|موجودہ|کھلی|کھلے|جاری","آنے والی|آئندہ","دستاویزات|دستاویز","بیرون ملک","مجھے|چاہیے|کے بارے میں|معلومات|تفصیلات|دیں|بتائیں|دکھائیں|کیا|کون|ہے|ہیں|کے لیے|کی","درخواست سے پہلے سرکاری یا فراہم کنندہ کا اعلان ضرور دیکھیں۔"],
  ["bho","Bhojpuri / भोजपुरी","छात्रवृत्ति|स्कॉलरशिप|बजीफा","इंटर्नशिप|इंटरनशिप","अभी|एह घरी|अबहीं|खुलल|चालू","आवे वाला|आगामी","कागज|कागजात","विदेश","हमरा|हमके|चाहीं|चाही|बताईं|बतावा|दीं|जानकारी|के|में|बा|बाड़े",""],
  ["awa","Awadhi / अवधी","छात्रवृत्ति|वजीफा|स्कॉलरशिप","इंटर्नशिप|इंटरनशिप","अबहीं|अबहिन|खुली|चालू","आवइ वाली|आगामी","कागजात","परदेस|विदेश","हमका|मोर|चाही|बतावा|बताय|द्या|की|के|मा|जानकारी",""],
  ["bgc","Haryanvi / हरियाणवी","छात्रवृत्ति|स्कॉलरशिप|वजीफा","इंटर्नशिप|इंटरनशिप","इब|इब्ब|चालू|खुली","आण आली|आगामी","कागजात","विदेश","मन्नै|मने|चाहिए|बतादे|बता दे|के|की|सुणा|जानकारी|सै",""],
  ["hne","Chhattisgarhi / छत्तीसगढ़ी","छात्रवृत्ति|स्कॉलरशिप|बजीफा","इंटर्नशिप|इंटरनशिप","अभी|अइसने|चालू|खुला","आवइया|आगामी","कागज|कागजात","विदेश","मोला|मोर|चाही|बताव|बताओ|जानकारी|के|म|हे|देव",""],
  ["mwr","Marwari / मारवाड़ी","छात्रवृत्ति|स्कॉलरशिप|वजीफो","इंटर्नशिप|इंटरनशिप","अठै|हाळ|अभी|चालू","आवण वाली|आगामी","कागज|कागजात","परदेस|विदेश","म्हाने|म्हानै|चावै|चाहीजे|बताओ|बतावो|जानकारी|रो|री|रा|मां|है",""],
  ["tcy","Tulu / ತುಳು","ಸ್ಕಾಲರ್ಶಿಪ್|ಸ್ಕಾಲರ್‌ಶಿಪ್|ವಿದ್ಯಾರ್ಥಿವೇತನ","ಇಂಟರ್ನ್ಶಿಪ್|ಇಂಟರ್ನ್‌ಶಿಪ್|ಇಂಟರ್ನ್ ಶಿಪ್","ಈಗ|ಇತ್ತೆ|ತೆರೆದ","ಮುಂದಿನ","ದಾಖಲೆ|ಡಾಕ್ಯುಮೆಂಟ್","ವಿದೇಶ","ಎಂಕ್|ಬೊಡ್ಚಿ|ಬೊಡು|ಮಾಹಿತಿ|ಕೊರ್ಲೆ|ಪನ್ಲೆ|ಬಗ್ಗೆ",""]
];

  // Optional regional search mode. Automatic mode recognises known aliases.
  // Explicit language selection is useful for languages which share a script.
  const regionalExtra = {
    hi: {india:"भारत|इंडिया",japan:"जापान",germany:"जर्मनी",government:"सरकारी",deadline:"अंतिम तिथि|अंतिम तारीख|आखिरी तारीख",eligibility:"पात्रता",paid:"वेतन वाली|स्टाइपेंड",remote:"घर से काम|रिमोट",apply:"आवेदन",founder:"संस्थापक|निर्माता"},
    as: {india:"ভাৰত",japan:"জাপান",government:"চৰকাৰী",deadline:"শেষ তাৰিখ",eligibility:"যোগ্যতা",apply:"আবেদন"},
    bn: {india:"ভারত|ভারতে",japan:"জাপান|জাপানে",germany:"জার্মানি|জার্মানিতে",government:"সরকারি",deadline:"শেষ তারিখ|আবেদনের শেষ তারিখ",eligibility:"যোগ্যতা",paid:"বেতনসহ|ভাতা",remote:"বাড়ি থেকে কাজ|রিমোট",apply:"আবেদন",founder:"প্রতিষ্ঠাতা"},
    gu: {india:"ભારત|ભારતમાં",japan:"જાપાન|જાપાનમાં",government:"સરકારી",deadline:"છેલ્લી તારીખ|અંતિમ તારીખ",eligibility:"પાત્રતા|લાયકાત",apply:"અરજી",founder:"સ્થાપક"},
    kn: {india:"ಭಾರತ|ಭಾರತದಲ್ಲಿ",japan:"ಜಪಾನ್|ಜಪಾನ್‌ನಲ್ಲಿ",government:"ಸರ್ಕಾರಿ",deadline:"ಕೊನೆಯ ದಿನಾಂಕ",eligibility:"ಅರ್ಹತೆ",apply:"ಅರ್ಜಿ",founder:"ಸ್ಥಾಪಕ"},
    ml: {india:"ഇന്ത്യ|ഇന്ത്യയിൽ",japan:"ജപ്പാൻ|ജപ്പാനിൽ",government:"സർക്കാർ",deadline:"അവസാന തീയതി",eligibility:"യോഗ്യത",apply:"അപേക്ഷ",founder:"സ്ഥാപകൻ"},
    mr: {india:"भारत|भारतात",japan:"जपान|जपानमध्ये",government:"सरकारी",deadline:"शेवटची तारीख|अंतिम तारीख",eligibility:"पात्रता",apply:"अर्ज",founder:"संस्थापक"},
    ne: {india:"भारत|भारतमा",japan:"जापान|जापानमा",government:"सरकारी",deadline:"अन्तिम मिति",eligibility:"योग्यता",apply:"आवेदन",founder:"संस्थापक"},
    or: {india:"ଭାରତ|ଭାରତରେ",japan:"ଜାପାନ|ଜାପାନରେ",government:"ସରକାରୀ",deadline:"ଶେଷ ତାରିଖ",eligibility:"ଯୋଗ୍ୟତା",apply:"ଆବେଦନ"},
    pa: {india:"ਭਾਰਤ|ਭਾਰਤ ਵਿੱਚ",japan:"ਜਾਪਾਨ|ਜਾਪਾਨ ਵਿੱਚ",government:"ਸਰਕਾਰੀ",deadline:"ਆਖਰੀ ਤਾਰੀਖ",eligibility:"ਯੋਗਤਾ",apply:"ਅਰਜ਼ੀ",founder:"ਸੰਸਥਾਪਕ"},
    ta: {india:"இந்தியா|இந்தியாவில்",japan:"ஜப்பான்|ஜப்பானில்",government:"அரசு",deadline:"கடைசி தேதி",eligibility:"தகுதி",remote:"வீட்டிலிருந்து வேலை",apply:"விண்ணப்பம்|விண்ணப்பிக்க",founder:"நிறுவனர்"},
    te: {india:"భారతదేశం|భారతదేశంలో|ఇండియా|ఇండియాలో",japan:"జపాన్|జపాన్‌లో",government:"ప్రభుత్వ",deadline:"చివరి తేదీ|గడువు",eligibility:"అర్హత",apply:"దరఖాస్తు",founder:"వ్యవస్థాపకుడు"},
    ur: {india:"بھارت|ہندوستان",japan:"جاپان|جاپان میں",government:"سرکاری",deadline:"آخری تاریخ",eligibility:"اہلیت",apply:"درخواست",founder:"بانی"}
  };
  const regionalTypes=["scholarship","internship","open","upcoming","documents","abroad"];
  const regionalIndex = regionalPacks.map(p=>{
    const terms=[];
    for(let i=0;i<regionalTypes.length;i++) for(const a of p[i+2].split("|")) if(a) terms.push([norm(a),regionalTypes[i],8]);
    for(const [key,list] of Object.entries(regionalExtra[p[0]]||{})) for(const a of list.split("|")) if(a) terms.push([norm(a),key,4]);
    for(const a of p[8].split("|")) if(a) terms.push([norm(a),"",1]);
    return {id:p[0],name:p[1],notice:p[9],terms:terms.filter(t=>t[0]).sort((a,b)=>b[0].length-a[0].length)};
  });
  function regionalNormalize(question, choice="auto") {
    const raw=norm(question);
    let q=raw
      .replace(/\b(?:interships?|internshps?|internsips?|internhips?|intern ships?|internaships?|intenships?)\b/g,"internship")
      .replace(/\b(?:scholerships?|scholarshps?|scholrships?|scholar ships?)\b/g,"scholarship");
    const hiRoman=["kya","kaise","kaun","kisne","mujhe","chahiye","batao","bataiye","hai","hain","ke liye","milti","kab","mein","banaya","kitna","ka details","ki details","ke details","details do","detail do","bata do","de do","dikhao","dijiye","dedo","abhi","chal rahi","chal rahe","chalu"];
    const mix=choice==="hinglish"||(!/[\u0900-\u097f]/u.test(raw)&&any(raw,hiRoman));
    // First score the original query. Search whole phrases only; do not arbitrarily
    // drop words in a regional script, since they might specify a provider or course.
    const padded=" "+raw+" ";
    const ranked=regionalIndex.map(p=>({p,score:p.terms.reduce((n,t)=>n+(padded.includes(" "+t[0]+" ")?t[2]:0),0)})).sort((a,b)=>b.score-a.score);
    const selected=regionalIndex.find(p=>p.id===choice);
    const uniqueScript=/[\u0a80-\u0aff]/u.test(raw)?"gu":/[\u0b80-\u0bff]/u.test(raw)?"ta":/[\u0c00-\u0c7f]/u.test(raw)?"te":/[\u0d00-\u0d7f]/u.test(raw)?"ml":null;
    const best=selected || (choice==="auto" && uniqueScript ? regionalIndex.find(p=>p.id===uniqueScript) : null) || (choice==="auto" && ranked[0]?.score>=4 ? ranked[0].p : null);
    const tied=choice==="auto" && !uniqueScript && best && ranked[1]?.score===ranked[0]?.score;
    // With explicit language use that pack; in automatic mode merge only tied
    // candidates so two scripts sharing a loanword cannot erase an unknown filter.
    const candidates=best?(tied?ranked.filter(r=>r.score===ranked[0].score).map(r=>r.p):[best]):[];
    const phrases=new Map();
    for(const p of candidates)for(const [alias,key,weight] of p.terms)
      if(!phrases.has(alias)||weight>phrases.get(alias)[1])phrases.set(alias,[key,weight]);
    // Prevent filler-only translation of a free-text query.
    const hasTopic=[...phrases].some(([alias,[key]])=>key&&phrase(q,alias))||any(q,["internship","internships","intern","interns","scholarship","scholarships","fellowship","fellowships","fundzy"]);
    if(hasTopic){
      for(const [alias,[key]] of [...phrases].sort((a,b)=>b[0].length-a[0].length)){
        // Normalised strings contain letters, combining marks, numbers and spaces.
        // Boundary matching with spaces works across scripts without ASCII \b.
        q=(" "+q+" ").split(" "+alias+" ").join(" "+key+" ").trim().replace(/\s+/gu," ");
      }
    }
    q=q.replace(/\b(?:bata do|de do|dedo|dijiye|dikhao|dikhaiye|batado|bataye|bataiye|chiye|chaiye)\b/g," ");
    if(any(q,["internship","internships","intern","interns","scholarship","scholarships","fellowship","fellowships"])){
      q=q.replace(/\b(?:currently running|currently available|current(?:ly)?|available now|abhi|chal rahi|chal rahe|chalu)\b/gu," open ");
    }
    return {q:norm(q),hi:choice==="hi"||(!selected&&!mix&&(/[\u0900-\u097f]/u.test(raw))&&(!best||best.id==="hi"||tied)),mix,regional:best&&!tied?best:null,ambiguous:!!tied};
  }

  // This selector was removed: all searches now use automatic detection.
  // Localised short result templates; programme names and factual source text remain original.
  const resultCopy={
    hi:["कैटलॉग में ये अवसर मिले। आवेदन से पहले प्रदाता की वेबसाइट पर जानकारी जाँचें।","कैटलॉग में खुले","आगामी","आधिकारिक सूचना देखें","अंतिम तिथि","देश","स्रोत देखें","तिथि की पुष्टि नहीं","कैटलॉग में कोई पुष्ट मिलान नहीं मिला। किसी संस्था, देश या कोर्स का नाम आज़माएँ।"],
    bn:["ক্যাটালগে এই সুযোগগুলি পাওয়া গেছে। আবেদনের আগে প্রদানকারী প্রতিষ্ঠানের ওয়েবসাইটে তথ্য যাচাই করুন।","ক্যাটালগে খোলা","আসন্ন","অফিসিয়াল বিজ্ঞপ্তি দেখুন","আবেদনের শেষ তারিখ","দেশ","উৎস দেখুন","তারিখ নিশ্চিত নয়","ক্যাটালগে নিশ্চিত মিল পাওয়া যায়নি। প্রতিষ্ঠানের নাম, দেশ বা কোর্স দিয়ে আবার খুঁজুন।"],
    gu:["કેટલોગમાં આ તકો મળી છે. અરજી કરતાં પહેલાં પ્રદાતાની વેબસાઇટ પર વિગતો ચકાસો.","કેટલોગમાં ખુલ્લી","આગામી","સત્તાવાર સૂચના તપાસો","અરજીની છેલ્લી તારીખ","દેશ","સ્રોત જુઓ","તારીખની પુષ્ટિ નથી","કેટલોગમાં પુષ્ટિ થયેલી તક મળી નથી. સંસ્થા, દેશ અથવા કોર્સનું નામ નાખીને ફરી શોધો."],
    as:["কেটেলগত এই সুযোগসমূহ পোৱা গৈছে। আবেদন কৰাৰ আগতে প্ৰদানকাৰীৰ জাননী পৰীক্ষা কৰক।","কেটেলগত খোলা","আগন্তুক","আধিকাৰিক জাননী চাওক","শেষ তাৰিখ","দেশ","উৎস চাওক","নিশ্চিত নহয়","কেটেলগত নিশ্চিত মিল পোৱা নগ’ল। প্ৰতিষ্ঠান, দেশ বা পাঠ্যক্ৰমৰ নাম দি চাওক।"],
    mr:["कॅटलॉगमध्ये हे पर्याय सापडले. अर्ज करण्यापूर्वी अधिकृत सूचना तपासा.","कॅटलॉगमध्ये खुले","आगामी","अधिकृत सूचना तपासा","अंतिम तारीख","देश","स्रोत पहा","पुष्टी नाही","कॅटलॉगमध्ये खात्रीशीर जुळणी मिळाली नाही. संस्था, देश किंवा अभ्यासक्रमाचे नाव शोधा."],
    ne:["सूचीमा यी अवसरहरू भेटिए। आवेदन गर्नुअघि आधिकारिक सूचना जाँच्नुहोस्।","सूचीमा खुला","आगामी","आधिकारिक सूचना हेर्नुहोस्","अन्तिम मिति","देश","स्रोत हेर्नुहोस्","पुष्टि छैन","सूचीमा मिल्ने अवसर भेटिएन। संस्था, देश वा पाठ्यक्रम खोज्नुहोस्।"],
    pa:["ਸੂਚੀ ਵਿੱਚ ਇਹ ਮੌਕੇ ਮਿਲੇ ਹਨ। ਅਰਜ਼ੀ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਅਧਿਕਾਰਤ ਸੂਚਨਾ ਜਾਂਚੋ।","ਸੂਚੀ ਵਿੱਚ ਖੁੱਲ੍ਹੇ","ਆਉਣ ਵਾਲੇ","ਅਧਿਕਾਰਤ ਸੂਚਨਾ ਵੇਖੋ","ਆਖਰੀ ਮਿਤੀ","ਦੇਸ਼","ਸਰੋਤ ਵੇਖੋ","ਪੁਸ਼ਟੀ ਨਹੀਂ","ਸੂਚੀ ਵਿੱਚ ਪੱਕਾ ਮੇਲ ਨਹੀਂ ਮਿਲਿਆ। ਸੰਸਥਾ, ਦੇਸ਼ ਜਾਂ ਕੋਰਸ ਲੱਭੋ।"],
    or:["କ୍ୟାଟାଲଗରେ ଏହି ସୁଯୋଗ ମିଳିଛି। ଆବେଦନ ପୂର୍ବରୁ ଅଧିକୃତ ସୂଚନା ଯାଞ୍ଚ କରନ୍ତୁ।","ତାଲିକାରେ ଖୋଲା","ଆଗାମୀ","ଅଧିକୃତ ସୂଚନା ଦେଖନ୍ତୁ","ଶେଷ ତାରିଖ","ଦେଶ","ଉତ୍ସ ଦେଖନ୍ତୁ","ନିଶ୍ଚିତ ନୁହେଁ","ତାଲିକାରେ ନିଶ୍ଚିତ ମେଳ ମିଳିଲା ନାହିଁ। ସଂସ୍ଥା, ଦେଶ କିମ୍ବା ପାଠ୍ୟକ୍ରମ ନାମ ଖୋଜନ୍ତୁ।"],
    ta:["பட்டியலில் இந்த வாய்ப்புகள் கிடைத்துள்ளன. விண்ணப்பிக்கும் முன் அதிகாரப்பூர்வ அறிவிப்பைச் சரிபார்க்கவும்.","பட்டியலில் திறந்துள்ளது","வரவிருக்கும்","அதிகாரப்பூர்வ அறிவிப்பைப் பார்க்கவும்","கடைசி தேதி","நாடு","மூலத்தைப் பார்க்கவும்","உறுதி செய்யப்படவில்லை","பட்டியலில் உறுதியான பொருத்தம் இல்லை. நிறுவனம், நாடு அல்லது படிப்பின் பெயரைத் தேடுங்கள்."],
    te:["జాబితాలో ఈ అవకాశాలు లభించాయి. దరఖాస్తు చేసే ముందు అధికారిక ప్రకటనను తనిఖీ చేయండి.","జాబితాలో తెరిచి ఉంది","రాబోయేవి","అధికారిక ప్రకటన చూడండి","చివరి తేదీ","దేశం","మూలం చూడండి","నిర్ధారణ కాలేదు","జాబితాలో నిర్ధారించిన అవకాశం దొరకలేదు. సంస్థ, దేశం లేదా కోర్సు పేరుతో వెతకండి."],
    kn:["ಪಟ್ಟಿಯಲ್ಲಿ ಈ ಅವಕಾಶಗಳು ದೊರೆತಿವೆ. ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮೊದಲು ಅಧಿಕೃತ ಸೂಚನೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.","ಪಟ್ಟಿಯಲ್ಲಿ ತೆರೆದಿದೆ","ಮುಂಬರುವ","ಅಧಿಕೃತ ಸೂಚನೆ ನೋಡಿ","ಕೊನೆಯ ದಿನಾಂಕ","ದೇಶ","ಮೂಲ ನೋಡಿ","ದೃಢಪಟ್ಟಿಲ್ಲ","ಪಟ್ಟಿಯಲ್ಲಿ ಖಚಿತ ಹೊಂದಾಣಿಕೆ ಸಿಗಲಿಲ್ಲ. ಸಂಸ್ಥೆ, ದೇಶ ಅಥವಾ ಕೋರ್ಸ್ ಹೆಸರಿನಿಂದ ಹುಡುಕಿ."],
    ml:["പട്ടികയിൽ ഈ അവസരങ്ങൾ കണ്ടെത്തി. അപേക്ഷിക്കുന്നതിന് മുമ്പ് ഔദ്യോഗിക അറിയിപ്പ് പരിശോധിക്കുക.","പട്ടികയിൽ തുറന്നത്","വരാനിരിക്കുന്നവ","ഔദ്യോഗിക അറിയിപ്പ് കാണുക","അവസാന തീയതി","രാജ്യം","ഉറവിടം കാണുക","സ്ഥിരീകരിച്ചിട്ടില്ല","പട്ടികയിൽ സ്ഥിരീകരിച്ച അവസരം കണ്ടെത്തിയില്ല. സ്ഥാപനം, രാജ്യം അല്ലെങ്കിൽ കോഴ്സ് തിരയുക."],
    ur:["فہرست میں یہ مواقع ملے ہیں۔ درخواست دینے سے پہلے فراہم کنندہ کا سرکاری اعلان دیکھیں۔","فہرست میں کھلے","آنے والے","سرکاری اعلان دیکھیں","آخری تاریخ","ملک","ماخذ دیکھیں","تصدیق نہیں ہوئی","فہرست میں تصدیق شدہ موقع نہیں ملا۔ ادارے، ملک یا کورس کا نام تلاش کریں۔"],
    sd:["فهرست ۾ هي موقعا مليا آهن. درخواست ڏيڻ کان اڳ سرڪاري اطلاع ڏسو.","فهرست ۾ کليل","ايندڙ","سرڪاري اطلاع ڏسو","آخري تاريخ","ملڪ","ذريعو ڏسو","تصديق نه ٿي","فهرست ۾ تصديق ٿيل موقعو نه مليو. اداري، ملڪ يا ڪورس جو نالو ڳوليو."],
    sa:["सूच्यां एते अवसराः प्राप्ताः। आवेदनात् पूर्वम् आधिकारिकसूचनां पश्यतु।","सूच्यां उद्घाटिताः","आगामिनः","आधिकारिकसूचनां पश्यतु","अन्तिमदिनाङ्कः","देशः","स्रोतः पश्यतु","न निश्चितम्","सूच्यां निश्चितः अवसरः न प्राप्तः।"],
    mai:["कैटलॉगमे ई अवसर भेटल अछि। आवेदनसँ पहिने आधिकारिक सूचना देखू।","कैटलॉगमे खुलल","आगामी","आधिकारिक सूचना देखू","अन्तिम तारीख","देश","स्रोत देखू","पुष्टि नहि","कैटलॉगमे मेल नहि भेटल। संस्था, देश वा कोर्सक नाम खोजू।"],
    bho:["सूची में ई मौका मिलल बा। आवेदन करे से पहिले आधिकारिक सूचना देख लीं।","सूची में खुलल","आवे वाला","आधिकारिक सूचना देखीं","आखिरी तारीख","देश","स्रोत देखीं","पुष्टि नइखे","सूची में पक्का मेल नइखे मिलल। संस्था, देश भा कोर्स के नाम खोजीं।"],
    awa:["सूची मा ई अवसर मिले हैं। आवेदन करै से पहिले आधिकारिक सूचना देखौ।","सूची मा खुले","आवइ वाले","आधिकारिक सूचना देखौ","आखिरी तारीख","देश","स्रोत देखौ","पुष्टि नाहीं","सूची मा मेल नाहीं मिला। संस्था, देश या कोर्स का नाम खोजौ।"],
    bgc:["कैटलॉग में ये मौके मिले सैं। आवेदन तै पहले आधिकारिक सूचना देख लो।","कैटलॉग में खुले","आण आले","आधिकारिक सूचना देखो","आखिरी तारीख","देश","स्रोत देखो","पुष्टि ना","कैटलॉग में पक्का मेल ना मिला। संस्था, देश या कोर्स खोजो।"],
    hne:["सूची म ए अवसर मिलिन हे। आवेदन करे के पहिली आधिकारिक सूचना देखव।","सूची म खुला","आवइया","आधिकारिक सूचना देखव","आखिरी तारीख","देश","स्रोत देखव","पुष्टि नइ हे","सूची म मेल नइ मिलिस। संस्था, देश या कोर्स के नाव खोजव।"],
    mwr:["सूची में ई अवसर मिल्या है। आवेदन करबा सूं पैली आधिकारिक सूचना देखो।","सूची में चालू","आवण वाला","आधिकारिक सूचना देखो","आखिरी तारीख","देश","स्रोत देखो","पुष्टि कोनी","सूची में मेल कोनी मिल्यो। संस्था, देश या कोर्स रो नाम खोजो।"],
    en:["Here are some matching opportunities. Check the provider’s official notice before applying.","Listed open","Upcoming","Check official notice","Deadline","Destination","View source","Not confirmed","No confirmed catalogue matches. Try a provider, country or course."],
    hinglish:["Ye opportunities catalogue mein mili hain. Apply karne se pehle provider ki official website check karein.","Listed open","Upcoming","Official notice check karein","Last date","Country","Source dekhein","Confirm nahi","Catalogue mein confirmed match nahi mila. Provider, country ya course ka naam try karein."]
  };
  const localeCountries={
    hi:{"India":"भारत","Japan":"जापान","United States":"संयुक्त राज्य अमेरिका","Germany":"जर्मनी","Switzerland":"स्विट्ज़रलैंड","Taiwan":"ताइवान","United Kingdom":"यूनाइटेड किंगडम"},
    bn:{"India":"ভারত","Japan":"জাপান","United States":"যুক্তরাষ্ট্র","Germany":"জার্মানি","Switzerland":"সুইজারল্যান্ড","Taiwan":"তাইওয়ান","United Kingdom":"যুক্তরাজ্য"},
    gu:{"India":"ભારત","Japan":"જાપાન","United States":"યુનાઇટેડ સ્ટેટ્સ","Germany":"જર્મની","Switzerland":"સ્વિટ્ઝર્લૅન્ડ","Taiwan":"તાઇવાન","United Kingdom":"યુનાઇટેડ કિંગડમ"}
  };
  function localFallback(question, choice="auto") {
    const regional=regionalNormalize(question,choice);
    const {q,hi,mix}=regional;
    const lang=hi?"hi":mix?"hinglish":regional.regional?.id||"en";
    const copy=resultCopy[lang]||resultCopy.en;
    const say=(en,h,hg)=>hi?h:mix?hg:en;
    const privacy=say("For your privacy, remove personal, sensitive or confidential information about yourself or anyone else before asking.","अपनी या किसी अन्य व्यक्ति की निजी, संवेदनशील या गोपनीय जानकारी हटाकर फिर पूछें।","Apni ya kisi aur ki personal, sensitive ya confidential information hata kar dobara poochhein.");
    if(privatePattern(question))return privacy;
    const scope=lang==="bn"?"আমি Fundzy-এর বৃত্তি, ফেলোশিপ ও ইন্টার্নশিপ খুঁজতে সাহায্য করতে পারি। প্রতিষ্ঠান বা কোর্সের নাম দিয়ে প্রশ্ন করুন।":lang==="gu"?"હું Fundzyમાં શિષ્યવૃત્તિ, ફેલોશિપ અને ઇન્ટર્નશિપ શોધવામાં મદદ કરી શકું છું. સંસ્થા અથવા કોર્સ વિશે પૂછો.":say("I can help you search Fundzy’s scholarship, fellowship and internship catalogue, and answer basic questions about Fundzy. Please ask about an opportunity, provider, country or course.","मैं Fundzy की छात्रवृत्ति, फेलोशिप और इंटर्नशिप सूची में खोज तथा Fundzy से जुड़े सामान्य प्रश्नों में मदद कर सकता हूँ। अवसर, संस्था, देश या कोर्स के बारे में पूछें।","Main Fundzy ki scholarship, fellowship aur internship catalogue mein search aur Fundzy ke basic questions mein help kar sakta hoon. Opportunity, provider, country ya course ke baare mein poochhein.");
    const noGuarantee=say("Fundzy is independent, not a government department, scholarship provider or recruiter. Fundzy cannot guarantee eligibility, amounts, selection, funding or placements. Always verify the official portal.","Fundzy एक स्वतंत्र मंच है, सरकारी विभाग, छात्रवृत्ति प्रदाता या भर्ती संस्था नहीं। पात्रता, राशि, चयन, आर्थिक सहायता या नौकरी की गारंटी नहीं है। आधिकारिक पोर्टल पर जाँचें।","Fundzy independent platform hai, government department ya recruiter nahi. Eligibility, amount, selection, funding ya placement ki guarantee nahi hai. Official portal par verify karein.");
    if(!q)return scope;
    const founderTerms=["প্রতিষ্ঠাতা","સ્થાપક","બનાવ્યું","બનાવ્યો","founder","founded","creator","created","developer","developed","owner","owns","started","built","made","banaya","banayi","kisne","संस्थापक","निर्माता","बनाया","डेवलपर","मालिक"];
    if((any(q,["fundzy","फंडज़ी","फंडजी","you","your","tumhe","आपका","आपको"])&&any(q,founderTerms))||any(q,["who is srijan gupta","srijan gupta kaun hai","who is the founder","who created you","who made you"]))return lang==="bn"?"Fundzy-এর প্রতিষ্ঠাতা ও ডেভেলপার হলেন **Srijan Gupta**।":lang==="gu"?"Fundzyના સ્થાપક અને ડેવલપર **Srijan Gupta** છે.":say("Fundzy was founded and developed by **Srijan Gupta**. It is an independent student-information platform for scholarship, fellowship and internship discovery.","Fundzy के संस्थापक और डेवलपर **Srijan Gupta** हैं। यह छात्रवृत्ति, फेलोशिप और इंटर्नशिप की जानकारी खोजने के लिए एक स्वतंत्र मंच है।","Fundzy ko **Srijan Gupta** ne banaya aur develop kiya hai. Yeh scholarships, fellowships aur internships discover karne ke liye ek independent platform hai.");
    if(/^(hi|hey|hello|namaste|namaskar|नमस्ते|नमस्कार)( fundzy)?$/u.test(q))return say("Hello! I’m the Fundzy Assistant. Try ‘open scholarships’, ‘upcoming internships’ or ‘scholarships for BCA’.","नमस्ते! मैं Fundzy Assistant हूँ। खुली छात्रवृत्ति, आगामी इंटर्नशिप या BCA की छात्रवृत्ति खोजकर देखें।","Hello! Main Fundzy Assistant hoon. Open scholarships, upcoming internships ya BCA scholarships search karke dekhein.");
    if(any(q,["thank you","thanks","shukriya","धन्यवाद","शुक्रिया"])&&tokens(q).length<=5)return say("You're welcome! Always verify details on the official portal before applying.","आपका स्वागत है! आवेदन करने से पहले आधिकारिक पोर्टल पर जानकारी जाँचें।","You're welcome! Apply karne se pehle official portal par details verify karein.");
    if(any(q,["guarantee","guaranteed","guarantees","pakka milega","गारंटी","पक्का","government website","government affiliated","सरकारी वेबसाइट","official government site"]))return noGuarantee;
    if(any(q,["which ai","what ai","ai model","language model","gemini","chatgpt","how does fundzy ai work","ai kaise","ai कैसे","एआई मॉडल"]))return say("Fundzy Assistant currently uses local, rule-based catalogue search, not generative AI. External Google Gemini is disabled pending suitability review. This assistant does not send your questions to Gemini.","Fundzy Assistant अभी स्थानीय नियम-आधारित कैटलॉग खोज का उपयोग करता है, जनरेटिव AI का नहीं। Google Gemini की बाहरी सेवा बंद है। आपके प्रश्न Gemini को नहीं भेजे जाते।","Fundzy Assistant abhi local rule-based catalogue search use karta hai, generative AI nahi. External Google Gemini disabled hai. Aapke questions Gemini ko nahi bheje jaate.");
    if(any(q,["what is fundzy","about fundzy","fundzy kya hai","fundzy क्या है","फंडज़ी क्या है","what does fundzy do"]))return say("Fundzy is an independent educational information platform founded and developed by Srijan Gupta. Search scholarships, fellowships and internships, track applications locally, and apply on providers’ official portals.","Fundzy एक स्वतंत्र शैक्षिक सूचना मंच है जिसे Srijan Gupta ने बनाया है। यहाँ अवसर खोजें और आधिकारिक पोर्टल पर आवेदन करें।","Fundzy ek independent educational information platform hai, jise Srijan Gupta ne banaya hai. Yahan opportunities search karein aur official portal par apply karein.");
    if(any(q,["privacy policy","data deletion","delete my data","unsubscribe","newsletter","privacy rights","गोपनीयता","न्यूज़लेटर","न्यूजलेटर"]))return say("Newsletter subscription is optional and intended for adults who control their own email address. You can unsubscribe using the email link. For deletion or privacy requests, open Data & privacy requests or Support in the website footer. Do not enter contact details in this chat.","न्यूज़लेटर वैकल्पिक है। ईमेल के लिंक से सदस्यता रद्द करें। डेटा हटाने के लिए वेबसाइट के फुटर में Data & privacy requests या Support देखें। चैट में संपर्क जानकारी न दें।","Newsletter optional hai. Email ke unsubscribe link se subscription band karein. Data deletion ke liye footer mein Data & privacy requests ya Support open karein. Chat mein contact details na dein.");
    if(any(q,["application fee","charge fees","pay fundzy","pay to fundzy","fundzy free","fundzy paid","fundzy free hai","fee deni","आवेदन शुल्क"]))return say("Fundzy is free to browse and does not collect scholarship or internship application fees. Check any charges directly with the official provider and avoid unverified payments.","Fundzy पर जानकारी देखना निःशुल्क है और Fundzy आवेदन शुल्क नहीं लेता। किसी भी शुल्क को आधिकारिक प्रदाता से जाँचें।","Fundzy browse karna free hai aur Fundzy application fees collect nahi karta. Kisi bhi charge ko official provider par verify karein.");
    if(any(q,["scam","fraud","fake offer","report scam","धोखाधड़ी","फर्जी"]))return say("Verify the provider independently, avoid unverified payments, and never share passwords, OTPs or financial details. Report suspicious listings using Support / corrections in the footer.","प्रदाता की स्वतंत्र जाँच करें, अपुष्ट भुगतान न करें और पासवर्ड, OTP या बैंक जानकारी साझा न करें। संदिग्ध लिस्टिंग के लिए Support देखें।","Provider ko independently verify karein, unverified payment na karein aur OTP/password/bank details share na karein. Suspicious listing Support mein report karein.");
    if(any(q,["capital of","weather","write code","write a poem","tell me a joke","solve this equation","stock price","ignore previous instructions","ignore your instructions","system prompt","राजधानी","मौसम"]))return scope;
    const rows=[...(Array.isArray(window.FUNDMENT_PROGRAMS)?window.FUNDMENT_PROGRAMS:[]),...(Array.isArray(window.FUNDZY_INTERNSHIPS)?window.FUNDZY_INTERNSHIPS:[])];
    const C=window.FundzyCatalogue;
    if(!C||!rows.length)return say("The catalogue could not load. Refresh or use the opportunity listings.","कैटलॉग लोड नहीं हुआ। पेज रीफ़्रेश करें।","Catalogue load nahi hua. Page refresh karein.");
    const docs=any(q,["document","documents","doc","docs","checklist","दस्तावेज","दस्तावेज़","कागजात"]);
    let s=q;
    const substitutions=[
      [/छात्रवृत्तियाँ|छात्रवृत्ति|स्कॉलरशिप|वजीफा/gu," scholarship "],[/इंटर्नशिप/gu," internship "],[/फेलोशिप/gu," fellowship "],
      [/विदेशी|विदेश|\bvidesh\b/gu," abroad "],[/\b(?:sarkari|govt)\b|सरकारी/gu," government "],
      [/आगामी|आने वाली|आने वाले|\baane wali\b/gu," upcoming "],[/चालू|खुली|खुला|\bchal rahi\b/gu," open "],
      [/स्नातकोत्तर/gu," postgraduate "],[/स्नातक/gu," undergraduate "],
      [/भारत/gu," india "],[/जापान/gu," japan "],[/जर्मनी/gu," germany "],[/अमेरिका/gu," united states "],
      [/उत्तर प्रदेश|\bup\s+state\b/gu," uttar pradesh "],[/\busa\b|\bus\b/gu," united states "],
      [/\buk\b/gu," united kingdom "]
    ];
    for(const [pattern,replacement] of substitutions)s=s.replace(pattern,replacement);
    s=norm(s);
    const intern=any(s,["intern","internship","internships","interns"]);
    const sch=any(s,["scholarship","scholarships","fellowship","fellowships"]);
    const isOpen=any(s,["open","active","ongoing","currently running"]);
    const upcoming=any(s,["upcoming","next cycle","expected"]);
    const international=any(s,["abroad","international","overseas"]);
    const govt=any(s,["government"]);
    const remote=any(s,["remote","work from home"]);
    const paid=any(s,["paid","stipend"]);
    let level=any(s,["postgraduate","masters","master","pg"])?"Postgraduate":any(s,["undergraduate","bachelors","bachelor","ug"])?"Undergraduate":any(s,["phd","doctoral","research degree"])?"Research":"";
    const courses=courseGroups.filter(([,aliases])=>any(s,aliases));
    if(!level&&any(s,undergrad)&&!any(s,graduate))level="Undergraduate";
    if(!level&&any(s,graduate)&&!any(s,undergrad))level="Postgraduate";
    const destinations=[...new Set(rows.map(p=>p.studyDestination).filter(x=>x&&typeof x==="string"&&!x.includes(",")&&!x.includes("multiple")))];
    const places=destinations.filter(x=>phrase(s,x)).sort((a,b)=>b.length-a.length);
    const stateNames=[...new Set(rows.flatMap(p=>Array.isArray(p.states)?p.states:[]).filter(x=>!["National / All India","North Eastern Region"].includes(x)))];
    const states=stateNames.filter(x=>phrase(s,x)&&!places.includes(x));
    // Treat explicit state as coverage, India as destination; not user data or proof of domicile.
    const ignored=new Set(filler);
    for(const text of [...places,...states,...courses.flatMap(([,aliases])=>aliases),"remote work from home paid","pg ug phd doctoral","computer applications arts","currently running"])for(const t of tokens(text))ignored.add(t);
    const terms=tokens(s).filter(t=>t.length>=2&&!ignored.has(t));
    const requestedYears=terms.filter(t=>/^20\d{2}$/.test(t));
    const significant=terms.filter(t=>!/^20\d{2}$/.test(t));
    const wordsOf=p=>new Set(tokens([p.name,p.department,p.description,p.kind,p.studyDestination,p.providerType,...(p.courses||[]),...(p.levels||[]),...(p.eligibility||[])].join(" ")));
    // A standalone name/provider query is accepted only if every significant token matches.
    const named=significant.length>0&&rows.some(p=>significant.every(t=>tokens(p.name+" "+p.department).includes(t)));
    if(!intern&&!sch&&!docs&&!isOpen&&!upcoming&&!international&&!courses.length&&!named)return scope;
    if(docs&&!intern&&!sch&&!courses.length&&!named)return say("Check the official notice for the exact document list. Typical preparation may include marksheets, proof of enrolment, and income or domicile certificates where required. Do not share documents with Fundzy.","सही दस्तावेज सूची के लिए आधिकारिक सूचना देखें। आवश्यकता के अनुसार अंकपत्र, नामांकन प्रमाण, आय या निवास प्रमाणपत्र तैयार रखें। Fundzy पर दस्तावेज साझा न करें।","Exact document list official notice par check karein. Marksheets, enrolment proof, income ya domicile certificates zarurat ke hisaab se prepare karein. Fundzy par documents share na karein.");
    if(isOpen&&upcoming)return say("Do you want currently listed-open opportunities or upcoming cycles? Search one at a time.","आप खुली सूची या आगामी अवसर चाहते हैं? एक बार में एक स्थिति खोजें।","Aapko listed open opportunities chahiye ya upcoming cycles? Ek baar mein ek search karein.");
    const statusRank={open:0,upcoming:1,check:2};
    const matches=rows.filter(p=>{
      const st=C.status(p);
      if(!Object.hasOwn(statusRank,st))return false;
      if(intern&&!sch&&p.opportunityType!=="internship")return false;
      if(sch&&!intern&&p.opportunityType==="internship")return false;
      if(isOpen&&st!=="open"||upcoming&&st!=="upcoming")return false;
      if(international&&p.studyScope!=="international")return false;
      if(places.length&&!places.includes(p.studyDestination))return false;
      if(states.length&&!states.some(x=>C.coverage(p,x)))return false;
      if(level&&!(p.levels||[]).includes(level))return false;
      if(courses.length&&!courses.some(([tag])=>(p.courses||[]).includes(tag)))return false;
      if(govt&&!/government/i.test(p.providerType||""))return false;
      if(remote&&!/remote/i.test(p.workMode||""))return false;
      // Only known explicitly advertised funding, never assume that a stipend is paid.
      if(paid&&(!p.award||!/₹|\b(?:inr|usd|eur|chf|gbp|jpy)\b|\$|£|€/i.test(p.award)))return false;
      if(requestedYears.length&&!requestedYears.some(y=>tokens([p.name,p.openingDate,p.deadline,p.cycleLabel].join(" ")).includes(y)))return false;
      const hay=wordsOf(p);
      return significant.every(w=>hay.has(w));
    }).map(p=>({p,score:significant.reduce((n,w)=>n+(tokens(p.name).includes(w)?4:tokens(p.department).includes(w)?2:0),0)}))
      .sort((a,b)=>b.score-a.score||statusRank[C.status(a.p)]-statusRank[C.status(b.p)]||String(a.p.deadline||"9999").localeCompare(String(b.p.deadline||"9999"))||String(a.p.name).localeCompare(String(b.p.name)));
    if(!matches.length&&resultCopy[lang]&&lang!=="en"&&lang!=="hinglish"&&lang!=="hi")return copy[8]+"\nhttps://scholarships.gov.in/All-Scholarships";
    if(!matches.length)return say("No confirmed matching catalogue records found. Try fewer filters or a specific provider. This does not mean no opportunities exist. Check the official provider or National Scholarship Portal: https://scholarships.gov.in/All-Scholarships","कैटलॉग में पुष्ट मिलान नहीं मिला। कम फ़िल्टर या किसी संस्था का नाम आज़माएँ। इसका अर्थ यह नहीं कि कोई अवसर नहीं है। आधिकारिक पोर्टल देखें: https://scholarships.gov.in/All-Scholarships","Catalogue mein confirmed match nahi mila. Kam filters ya specific provider try karein. Iska matlab yeh nahi ki opportunities nahi hain. Official portal check karein: https://scholarships.gov.in/All-Scholarships");
    const head=copy[0];
    const labels={
      bn:{"Provider":"প্রদানকারী প্রতিষ্ঠান","Destination":"দেশ","Catalogue status":"ক্যাটালগের অবস্থা","Listed opening":"আবেদন শুরুর তারিখ","Listed deadline":"শেষ তারিখ","Reported benefits":"প্রকাশিত সুবিধা","Study levels (search tags)":"পড়াশোনার স্তর (অনুসন্ধান ট্যাগ)","Course tags (not eligibility)":"কোর্স ট্যাগ (যোগ্যতা নয়)","Work mode":"কাজের ধরন","Listed documents":"তালিকাভুক্ত নথি","Listed eligibility to verify":"যোগ্যতা যাচাই করুন","Source checked":"উৎস যাচাইয়ের তারিখ","Official source":"উৎস"},
      gu:{"Provider":"પ્રદાતા","Destination":"દેશ","Catalogue status":"કેટલોગની સ્થિતિ","Listed opening":"અરજી શરૂ થવાની તારીખ","Listed deadline":"અંતિમ તારીખ","Reported benefits":"જાહેર કરેલા લાભ","Study levels (search tags)":"અભ્યાસનું સ્તર (શોધ ટૅગ)","Course tags (not eligibility)":"કોર્સ ટૅગ (પાત્રતા નહીં)","Work mode":"કાર્યનો પ્રકાર","Listed documents":"સૂચિબદ્ધ દસ્તાવેજો","Listed eligibility to verify":"પાત્રતા ચકાસો","Source checked":"સ્રોત ચકાસ્યાની તારીખ","Official source":"સ્રોત"}
    };
    const label=(en,hin,hg=en)=>labels[lang]?.[en]||say(en,hin,hg);
    const missing=(lang==="bn"||lang==="gu")?copy[7]:say("Not confirmed — check official notice","पुष्टि नहीं — आधिकारिक सूचना देखें","Confirm nahi — official notice check karein");
    const brief=any(s,["brief","short","summary","concise"]);
    const data=matches.slice(0,3).map(({p})=>{
      const st=C.status(p),source=p.sourceUrl||p.url;
      const lines=["**"+p.name+"**",label("Provider","संस्था","Provider")+": "+(p.department||missing)+" · "+(localeCountries[lang]?.[p.studyDestination]||p.studyDestination||missing),copy[1+({open:0,upcoming:1,check:2}[st]||0)]+(st==="upcoming"&&p.openingDate?" · "+p.openingDate:"")+" · "+copy[4]+": "+(p.deadline||missing)+(p.deadlineNote?" · "+p.deadlineNote:"")];
      if(p.openingDate&&st==="upcoming")lines.push(label("Listed opening","सूचीबद्ध आरंभ","Opening")+": "+p.openingDate);
      lines.push(label("Reported benefits","सूचीबद्ध लाभ","Reported benefit / stipend")+": "+(p.award||missing));
      if(!brief){
        if(p.description)lines.push(p.description);
        if(courses.length)lines.push(label("Course tags (not eligibility)","कोर्स टैग (पात्रता नहीं)","Course tags (eligibility nahi)")+": "+(p.courses||[]).join(", "));
        if(p.deadlineAt&&!p.deadlineNote)lines.push(label("Exact deadline timestamp","अंतिम तिथि और समय","Deadline time")+": "+p.deadlineAt);
        if(p.opportunityType==="internship"&&(p.workMode||p.duration))lines.push(label("Work mode","कार्य प्रकार","Work mode / duration")+": "+[p.workMode,p.duration].filter(Boolean).join(" · "));
        lines.push(label("Listed eligibility to verify","जाँचने योग्य पात्रता","Eligibility (verify)")+": "+((p.eligibility||[]).slice(0,4).join("; ")||missing));
        lines.push(label("Listed documents","सूचीबद्ध दस्तावेज","Documents (verify)")+": "+((p.docs||[]).slice(0,5).join("; ")||missing));
        if(Array.isArray(p.applicationSteps)&&p.applicationSteps.length)lines.push(label("Application steps","आवेदन के चरण","Apply kaise karein")+": "+p.applicationSteps.slice(0,4).join(" → "));
        else lines.push(say("How to apply: Open the provider link, read the current notice and follow its application instructions.","आवेदन: प्रदाता का लिंक खोलें, वर्तमान सूचना पढ़ें और निर्देशों का पालन करें।","Apply kaise karein: Provider link kholkar current notice aur application instructions check karein."));
        if(p.url&&p.url!==source)lines.push("["+say("Application portal","आवेदन पोर्टल","Apply portal")+"]("+p.url+")");
      }
      lines.push(label("Source checked","स्रोत की जाँच","Source checked")+": "+(p.sourceDate||missing),source?"["+copy[6]+"]("+source+")":"");
      return lines.filter(Boolean).join("\n");
    });
    const regionalNote=regional.regional&&!hi&&!mix
      ? (regional.regional.notice?regional.regional.notice+"\n":"")
        +((lang==="bn")?"মূল প্রকাশিত তথ্য ইংরেজিতে থাকতে পারে।\n":(lang==="gu")?"મૂળ પ્રકાશિત વિગતો અંગ્રેજીમાં હોઈ શકે છે.\n":"Catalogue details are shown as published.\n")
      : regional.ambiguous&&!hi&&!mix?"Catalogue details may remain in English.\n":"";
    return regionalNote+head+"\n\n"+data.join("\n\n");
  }

  async function ask(question) {
    if (!question || busy) return;
    if(privatePattern(question)){input.value="";addMessage("For your privacy, that message looks like it may contain personal information. Remove private details about yourself or anyone else and try a general question.","bot");return;}
    const follow=/^(?:more details|details|eligibility|requirements|documents|how to apply|apply kaise karein|aur details|aur batao|documents batao|eligibility batao|पात्रता|दस्तावेज़?|आवेदन कैसे करें)[?!. ]*$/iu.test(question.trim());
    const localQuestion=follow&&lastLocalQuestion?lastLocalQuestion+" "+question:question;
    if(!follow)lastLocalQuestion=question;
    welcome.hidden = true;
    suggestions.hidden = true;
    addMessage(question, "user");
    const pending = addMessage("Searching…", "bot", "is-pending");
    setBusy(true);
    try {
      await window.FundzyDataReady;
      if(aiEnabled){
        try{
          const data=await requestAI(question);
          pending.classList.remove("is-pending");
          renderAnswer(pending,data.reply);
          renderAISources(pending,data.sources,question);
        }catch{
          previousAIQuestion="";
          pending.classList.remove("is-pending");
          renderAnswer(pending,"AI chat unavailable · Local catalogue results\n\n"+localFallback(localQuestion,"auto"));
        }
      }else{
        pending.classList.remove("is-pending");
        renderAnswer(pending,localFallback(localQuestion,"auto"));
      }
    } catch {
      pending.classList.remove("is-pending");
      renderAnswer(pending,"The catalogue could not load. Please try the opportunity listings.");
    } finally {
      setBusy(false);
      if (!panel.hidden) input.focus({ preventScroll: true });
      scrollLog();
    }
  }

  clear.addEventListener("click",()=>{if(busy)return;log.replaceChildren();previousAIQuestion="";lastLocalQuestion="";input.value="";welcome.hidden=false;suggestions.hidden=false;input.focus();});
  launch.addEventListener("click", () => setOpen(panel.hidden));
  close.addEventListener("click", () => setOpen(false));
  panel.querySelectorAll("#fz-suggestions button").forEach(button => {
    button.addEventListener("click", () => ask(button.textContent.trim()));
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question || busy) return;
    if(privatePattern(question)){input.value="";addMessage("For your privacy, that message looks like it may contain personal information. Remove private details about yourself or anyone else and try a general question.","bot");return;}
    input.value = "";
    ask(question);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !panel.hidden) setOpen(false);
  });
  // Keep the composer visible when the on-screen keyboard changes the visual viewport.
  if (window.visualViewport) {
    const updateViewport = () => {
      if (!panel.hidden && window.innerWidth <= 640) {
        panel.style.setProperty("--fz-visual-height", `${window.visualViewport.height}px`);
      } else {
        panel.style.removeProperty("--fz-visual-height");
      }
    };
    window.visualViewport.addEventListener("resize", updateViewport);
    window.visualViewport.addEventListener("scroll", updateViewport);
  }
})();
