// Intro sequence: the page is genuinely visible through a heart-shaped opening.
const introScreen=document.getElementById("introScreen");
let introTimer=null,crackTimer=null,portalTimer=null,newYearMessageTimer=null;
let introDone=false;
function showNewYearMessage(){
  const message=document.getElementById("fireworksMessage");
  if(!message)return;
  message.classList.add("show");
  window.clearTimeout(newYearMessageTimer);
  newYearMessageTimer=window.setTimeout(()=>message.classList.remove("show"),3700);
}
function finishIntro(){
  if(introDone||!introScreen)return;
  introDone=true;
  window.clearTimeout(introTimer);
  window.clearTimeout(crackTimer);
  window.clearTimeout(portalTimer);
  introScreen.classList.add("intro-exit");
  document.body.classList.remove("intro-active");
  window.setTimeout(()=>{
    introScreen.classList.add("intro-done");
    introScreen.setAttribute("aria-hidden","true");
  },1250);
  window.setTimeout(showNewYearMessage,280);
}
const introReducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(introReducedMotion){
  introScreen?.classList.add("heart-portal-open");
  introTimer=window.setTimeout(finishIntro,100);
}else{
  crackTimer=window.setTimeout(()=>introScreen?.classList.add("cracking"),6350);
  portalTimer=window.setTimeout(()=>introScreen?.classList.add("heart-portal-open"),6900);
  introTimer=window.setTimeout(finishIntro,10200);
}
document.getElementById("skipIntro")?.addEventListener("click",finishIntro);

const $=id=>document.getElementById(id);
const target=new Date(2027,0,1,0,0,0).getTime();
function updateCountdown(){const diff=Math.max(0,target-Date.now());const d=Math.floor(diff/86400000),h=Math.floor(diff/3600000)%24,m=Math.floor(diff/60000)%60,s=Math.floor(diff/1000)%60;$("days").textContent=String(d).padStart(2,"0");$("hours").textContent=String(h).padStart(2,"0");$("minutes").textContent=String(m).padStart(2,"0");$("seconds").textContent=String(s).padStart(2,"0");if(diff===0)$("countdownNote").textContent="Happy New Year 2027! Your new chapter starts now ✨"}
updateCountdown();setInterval(updateCountdown,1000);

const wishes=[
["You are allowed to begin again, as many times as you need.","A fresh start is still a fresh start, even if it is quiet.","आप जितनी बार चाहें, उतनी बार नई शुरुआत कर सकते हैं।","एक नई शुरुआत हमेशा नई शुरुआत होती है, चाहे वह कितनी ही शांत क्यों न हो।"],
["The little steps you take today are building a beautiful tomorrow.","Keep going. Your effort is becoming something lovely.","आज उठाए गए छोटे-छोटे कदम आपका कल खूबसूरत बना रहे हैं।","आगे बढ़ते रहें। आपकी मेहनत एक सुंदर नतीजे में बदल रही है।"],
["May you find the courage to choose what makes your heart feel alive.","You deserve a year that feels like you.","आपमें वह चुनने का साहस हो जो आपके दिल को खुशी दे।","आप ऐसे साल के हकदार हैं जो बिल्कुल आपके जैसा हो।"],
["Something wonderful is finding its way to you.","Stay open to happy surprises and unexpected doors.","कुछ बहुत खूबसूरत आपकी ओर बढ़ रहा है।","खुशियों भरे सरप्राइज़ और नए अवसरों के लिए अपना दिल खुला रखें।"],
["You do not need to have it all figured out to move forward.","One brave little step is enough for today.","आगे बढ़ने के लिए हर बात का जवाब जानना ज़रूरी नहीं है।","आज के लिए आपका एक छोटा-सा साहसी कदम ही काफी है।"],
["Your dreams are worth making room for.","Give your ideas a chance to bloom in 2027.","आपके सपने आपकी ज़िंदगी में जगह पाने के हकदार हैं।","2027 में अपने विचारों को खिलने का एक मौका ज़रूर दें।"],
["May your days be softer, your laughs louder and your heart lighter.","You deserve the good things, too.","आपके दिन सुकून भरे हों, हँसी खुलकर गूँजे और दिल हल्का रहे।","आप भी ज़िंदगी की सारी अच्छी चीज़ों के हकदार हैं।"],
["A beautiful year is made of small beautiful moments.","Notice the magic in the ordinary.","एक खूबसूरत साल छोटे-छोटे खूबसूरत पलों से बनता है।","रोज़मर्रा की छोटी बातों में छिपा जादू देखना न भूलें।"]
];
let wishLanguage="both";
const wishLanguageButton=document.createElement("button");
wishLanguageButton.className="language-toggle";
wishLanguageButton.type="button";
wishLanguageButton.textContent="हिंदी + English";
wishLanguageButton.setAttribute("aria-label","Change wish language");
$("wishButton").insertAdjacentElement("beforebegin",wishLanguageButton);
wishLanguageButton.addEventListener("click",()=>{wishLanguage=wishLanguage==="both"?"hindi":wishLanguage==="hindi"?"english":"both";wishLanguageButton.textContent=wishLanguage==="both"?"हिंदी + English":wishLanguage==="hindi"?"हिंदी":"English";});
$("wishButton").addEventListener("click",()=>{let n=Math.floor(Math.random()*wishes.length);$("wishText").textContent=wishLanguage==="hindi"?wishes[n][2]:wishLanguage==="english"?wishes[n][0]:wishes[n][0]+"\n"+wishes[n][2];$("wishSub").textContent=wishLanguage==="hindi"?wishes[n][3]:wishLanguage==="english"?wishes[n][1]:wishes[n][1]+"\n"+wishes[n][3];$("wishText").animate([{opacity:.2,transform:"translateY(8px)"},{opacity:1,transform:"translateY(0)"}],{duration:420});burst(innerWidth/2,H*.5,"#c89adb",24)});

// Keep the greeting preview in sync with the editor and selected theme.
function updateGreetingPreview(){
  const recipient=$("recipient").value.trim()||"Dear friend";
  $("previewName").textContent=recipient.endsWith(",")?recipient:recipient+",";
  $("previewMessage").textContent=$("message").value;
}
$("recipient").addEventListener("input",updateGreetingPreview);
$("message").addEventListener("input",updateGreetingPreview);
document.querySelectorAll(".theme-choice").forEach(button=>button.addEventListener("click",()=>{
  document.querySelectorAll(".theme-choice").forEach(item=>item.classList.remove("active"));
  button.classList.add("active");
  $("greetingCard").className="greeting-card "+button.dataset.theme;
}));
updateGreetingPreview();

// Share a real, reusable URL containing the greeting. If native sharing is
// unavailable, copy the link; the separate copy button provides the same fallback.
function buildGreetingUrl(){
  const url=new URL(window.location.href);
  url.searchParams.set("to",$("recipient").value.trim()||"Dear friend");
  url.searchParams.set("message",$("message").value.trim());
  const activeTheme=document.querySelector(".theme-choice.active");
  url.searchParams.set("theme",activeTheme?.dataset.theme||"pink");
  url.hash="card";
  return url.toString();
}
async function copyText(text){
  try{
    if(navigator.clipboard&&window.isSecureContext){
      await navigator.clipboard.writeText(text);
      return true;
    }
  }catch(error){/* Try the legacy selection fallback below. */}
  const helper=document.createElement("textarea");
  helper.value=text;
  helper.setAttribute("readonly","");
  helper.style.position="fixed";
  helper.style.left="-9999px";
  helper.style.top="0";
  document.body.appendChild(helper);
  helper.select();
  helper.setSelectionRange(0,helper.value.length);
  let copied=false;
  try{copied=document.execCommand("copy")}catch(error){copied=false}
  helper.remove();
  return copied;
}
async function copyGreetingLink(){
  const hint=$("shareHint");
  if(window.location.protocol==="file:"){
    hint.textContent="Deploy this site to Vercel or another web host first. Then the greeting link will work for everyone. ♡";
    return;
  }
  const shareUrl=buildGreetingUrl();
  const copied=await copyText(shareUrl);
  if(copied){
    hint.textContent="Greeting link copied! Send it to your friend. ♡";
  }else{
    hint.textContent="Copy the link from the box that opened.";
    window.prompt("Copy your greeting link:",shareUrl);
  }
}
$("shareCard").addEventListener("click",async()=>{
  const button=$("shareCard"),hint=$("shareHint");
  if(window.location.protocol==="file:"){
    hint.textContent="For a shareable greeting link, deploy this website to Vercel or another web host first.";
    return;
  }
  const shareUrl=buildGreetingUrl();
  const recipient=$("recipient").value.trim()||"Dear friend";
  const message=$("message").value.trim();
  const shareData={title:"A New Year 2027 greeting for "+recipient,text:"A little New Year wish for you: "+message,url:shareUrl};
  button.disabled=true;
  button.setAttribute("aria-busy","true");
  hint.textContent="Preparing your greeting…";
  try{
    const canUseNativeShare=typeof navigator.share==="function"&&window.isSecureContext&&(!navigator.canShare||navigator.canShare(shareData));
    if(canUseNativeShare){
      await navigator.share(shareData);
      hint.textContent="Your greeting is ready to share. ✨";
    }else{
      await copyGreetingLink();
    }
  }catch(error){
    if(error?.name==="AbortError"){
      hint.textContent="Sharing cancelled. Your greeting is still ready whenever you need it. ♡";
    }else{
      await copyGreetingLink();
    }
  }finally{
    button.disabled=false;
    button.removeAttribute("aria-busy");
  }
});
$("copyGreeting").addEventListener("click",copyGreetingLink);

// Open a greeting created by a shared link and show it in the card editor.
const sharedParams=new URLSearchParams(window.location.search);
if(sharedParams.has("to")||sharedParams.has("message")){
  $("recipient").value=sharedParams.get("to")||"Dear friend";
  $("message").value=sharedParams.get("message")||"Wishing you a wonderful 2027!";
  const sharedTheme=sharedParams.get("theme");
  if(["pink","lavender","midnight"].includes(sharedTheme)){
    document.querySelectorAll(".theme-choice").forEach(item=>item.classList.toggle("active",item.dataset.theme===sharedTheme));
    $("greetingCard").className="greeting-card "+sharedTheme;
  }
  updateGreetingPreview();
  window.setTimeout(()=>{$("card").scrollIntoView({behavior:"smooth",block:"start"})},11200);
}

// Gentle original chime made with Web Audio; starts only after the visitor taps.
let audioCtx=null,musicOn=false,musicTimer=null;
function chime(){if(!audioCtx)return;const now=audioCtx.currentTime;[523.25,659.25,783.99,659.25].forEach((freq,i)=>{const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();osc.type="sine";osc.frequency.value=freq;gain.gain.setValueAtTime(.0001,now+i*.34);gain.gain.exponentialRampToValueAtTime(.045,now+i*.34+.04);gain.gain.exponentialRampToValueAtTime(.0001,now+i*.34+.55);osc.connect(gain);gain.connect(audioCtx.destination);osc.start(now+i*.34);osc.stop(now+i*.34+.58)})}
$("musicToggle").addEventListener("click",async()=>{if(!audioCtx)audioCtx=new(window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==="suspended")await audioCtx.resume();musicOn=!musicOn;$("musicToggle").setAttribute("aria-pressed",String(musicOn));$("musicIcon").textContent=musicOn?"♫":"♪";$("musicLabel").textContent=musicOn?"Music on":"Play music";if(musicOn){chime();musicTimer=setInterval(chime,2600)}else clearInterval(musicTimer)});

// Fireworks are dormant until the visitor presses the button at the bottom.
// The canvas occupies only the lower part of the screen; rockets rise from its bottom edge.
const canvas=$("fireworks"),ctx=canvas.getContext("2d");
let W=innerWidth,H=Math.min(innerHeight*.64,560),particles=[],rockets=[];
function resize(){
  const dpr=Math.max(1,window.devicePixelRatio||1);
  W=innerWidth;
  H=Math.min(innerHeight*.64,560);
  canvas.width=Math.round(W*dpr);
  canvas.height=Math.round(H*dpr);
  canvas.style.width=W+"px";
  canvas.style.height=H+"px";
  ctx.setTransform(dpr,0,0,dpr,0,0);
}
resize();
addEventListener("resize",resize);
const fireworkColors=["#ff8fc9","#bda4ff","#fff1b8","#8de7ff","#ffffff","#ffb2a8"];
function launchRocket(x=innerWidth*(.15+Math.random()*.7),targetY=H*(.18+Math.random()*.3)){
  const color=fireworkColors[Math.floor(Math.random()*fireworkColors.length)];
  rockets.push({x:Math.max(12,Math.min(W-12,x)),y:H+10,vx:(Math.random()-.5)*1.2,vy:-(7+Math.random()*2.8),targetY,color,trail:[]});
}
function burst(x,y,color,count=75){
  for(let i=0;i<count;i++){
    const a=Math.random()*Math.PI*2,sp=1.4+Math.random()*5.2;
    particles.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:55+Math.random()*35,maxLife:90,color:Math.random()<.18?"#ffffff":color,r:1.2+Math.random()*2.4});
  }
}
function animateFireworks(){
  ctx.clearRect(0,0,W,H);
  const activeRockets=[];
  for(const r of rockets){
    r.trail.push({x:r.x,y:r.y});
    if(r.trail.length>10)r.trail.shift();
    r.x+=r.vx;
    r.y+=r.vy;
    r.vy+=.045;
    if(r.y<=r.targetY){burst(r.x,r.y,r.color);continue}
    activeRockets.push(r);
    ctx.beginPath();
    r.trail.forEach((t,i)=>{if(i===0)ctx.moveTo(t.x,t.y);else ctx.lineTo(t.x,t.y)});
    ctx.strokeStyle=r.color;ctx.globalAlpha=.72;ctx.lineWidth=2;ctx.stroke();ctx.globalAlpha=1;
    ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(r.x,r.y,2.2,0,Math.PI*2);ctx.fill();
  }
  rockets=activeRockets;
  particles=particles.filter(p=>p.life>0);
  for(const p of particles){
    p.x+=p.vx;p.y+=p.vy;p.vy+=.045;p.vx*=.988;p.life--;
    ctx.globalAlpha=Math.max(0,p.life/p.maxLife);ctx.fillStyle=p.color;
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();
  }
  ctx.globalAlpha=1;
  requestAnimationFrame(animateFireworks);
}
animateFireworks();
let celebrationTimer=null,launchTimers=[];
$("celebrateButton").addEventListener("click",()=>{
  document.body.classList.add("fireworks-active");
  launchTimers.forEach(clearTimeout);
  launchTimers=[];
  for(let i=0;i<12;i++){
    launchTimers.push(setTimeout(()=>launchRocket(W*(.08+Math.random()*.84),H*(.16+Math.random()*.38)),i*230));
  }
  clearTimeout(celebrationTimer);
  celebrationTimer=setTimeout(()=>{
    document.body.classList.remove("fireworks-active");
  },7200);
});
