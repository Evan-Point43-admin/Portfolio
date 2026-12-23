// Home page motion: stars, mountain layers, Salesbook slide-in and the Punchbook scene.
{
const $=i=>document.getElementById(i),all=s=>[...document.querySelectorAll(s)],clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),part=(p,a,b)=>{const t=clamp((p-a)/(b-a));return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;if(calm)document.body.classList.add('still');
// Stars: three depths, redrawn only when the page moves
const cv=$('sky'),cx=cv.getContext('2d');let W,H,stars=[],seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
function size(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);seed=7;stars=Array.from({length:Math.round(clamp(W*H/4200,90,330))},()=>{const z=rnd();return{x:rnd()*W,y:rnd()*H,r:.4+z*z*1.3,a:.3+rnd()*.65,v:.03+z*.11}})}
function sky(y){const dim=calm?.45:1-.62*clamp((y-H*.3)/(H*.6));cx.clearRect(0,0,W,H);cx.fillStyle='#f3edf2';for(const s of stars){cx.globalAlpha=s.a*dim;cx.beginPath();cx.arc(s.x,((s.y-y*s.v)%H+H)%H,s.r,0,7);cx.fill()}}
// Punchbook scene: p runs 0 to 1 through the four steps
const words='The lower sash by the kitchen window is fogged. The seal looks failed.'.split(' ');$('words').innerHTML=words.map(w=>`<span>${w}</span>`).join(' ');
const ws=all('#words span'),ck=all('#chk>div'),li=all('#steps li'),line=document.querySelector('#steps i'),stops=[0,.2,.52,.76];
function scene(p){
  const press=part(p,.08,.12)*(1-part(p,.12,.16)),said=part(p,.22,.46)*1.02,go=part(p,.54,.68),done=p>.84;
  $('shut').style.transform=`scale(${1-press*.16})`;$('flash').style.opacity=p>.115&&p<.2?1-clamp((p-.115)/.07):0;
  $('cam').style.opacity=1-part(p,.13,.17);const talk=part(p,.17,.21)*(1-part(p,.52,.55));$('say').style.opacity=talk;$('chk').style.opacity=talk;
  ws.forEach((w,i)=>w.style.opacity=mix(.12,1,clamp(said*ws.length-i)));[.36,.47,.41].forEach((t,i)=>ck[i].classList.toggle('y',p>t));
  // the photo shrinks from full screen to its place in the list (units are the phone's own em)
  const s=$('pic').style,A=$('pic').parentNode.getBoundingClientRect(),B=document.querySelector('#slot .th').getBoundingClientRect(),em=A.width/28.76;s.left=mix(0,(B.left-A.left)/em,go)+'em';s.top=mix(7.6,(B.top-A.top)/em,go)+'em';s.width=mix(28.76,4,go)+'em';s.height=mix(52.9,4,go)+'em';s.borderRadius=mix(0,.6,go)+'em';
  $('fog').style.opacity=1-part(p,.8,.86);const st=$('st');st.textContent=done?'Done':'Open';st.classList.toggle('ok',done);$('slot').style.background=`rgba(156,184,148,${.2*part(p,.62,.68)*(1-part(p,.92,.98))})`;
  $('co').textContent=p<.62?3:done?3:4;$('cd').textContent=done?7:6;$('sub').textContent=go>.5?'Punch list':'Item #4';
  const t=part(p,.84,.88);$('toast').style.opacity=t;$('toast').style.transform=`translateY(${(1-t)*3}em)`;
  let n=0;stops.forEach((x,i)=>{if(p>=x)n=i});li.forEach((l,i)=>{l.classList.toggle('now',i===n);l.firstElementChild.setAttribute('aria-current',i===n?'step':'false')});line.style.transform=`scaleY(${clamp(p/.95)})`;
}
// It plays on a loop while on screen. Each pair is [seconds, p]; flat stretches are pauses to read.
const keys=[[0,0],[1,.08],[2.1,.2],[2.5,.22],[5.6,.46],[6.8,.52],[8.2,.69],[10,.78],[10.8,.9],[14,1]],starts=[0,2.1,6.8,9.6],LOOP=14.4,screen=document.querySelector('.scr'),pp=$('pp');let time=0,last=0,seen=false,paused=false,timer=0;
const at=t=>{for(let i=1;i<keys.length;i++)if(t<=keys[i][0]){const[a,x]=keys[i-1],[b,y]=keys[i];return mix(x,y,(t-a)/(b-a))}return 1};
function tick(now){timer=0;time+=Math.min(.1,(now-last)/1000);last=now;if(time>LOOP)time=0;scene(at(time));screen.style.opacity=Math.min(clamp(time/.35),clamp((LOOP-time)/.35));run()}
function run(){if(seen&&!paused&&!calm&&!timer){timer=requestAnimationFrame(tick)}}
function wake(){last=performance.now();run()}
function hold(on){paused=on;pp.classList.toggle('off',on);pp.textContent=on?'play':'pause';if(on){cancelAnimationFrame(timer);timer=0}else wake()}
pp.onclick=()=>hold(!paused);
li.forEach((l,i)=>l.firstElementChild.onclick=()=>{if(calm)return;time=starts[i]+(i?0:.36);screen.style.opacity=1;scene(at(time));hold(false)});
if('IntersectionObserver'in window)new IntersectionObserver(es=>{seen=es[es.length-1].isIntersecting;if(seen)wake();else{cancelAnimationFrame(timer);timer=0}},{threshold:.35}).observe(document.querySelector('.phone'));else{seen=true;wake()}
const near=all('[data-p]'),ends=all('[data-e]'),shot=$('shot'),end=$('contact'),head=document.querySelector('header');let mx=0,tx=0,busy=0;
function draw(){busy=0;const y=scrollY;head.classList.toggle('on',y>40);if(calm){sky(0);scene(1);return}
  mx+=(tx-mx)*.09;sky(y);
  if(y<H*1.2)for(const e of near)e.style.transform=`translate3d(${mx*e.dataset.m}px,${y*e.dataset.p}px,0)`;
  const a=shot.parentNode.getBoundingClientRect(),q=part(H-a.top,H*.04,H*.6);shot.style.transform=q===1?'none':`translate3d(${(1-q)*9}%,${(1-q)*W*.03}px,0) rotateX(${(1-q)*24}deg) rotateZ(${(1-q)*2.5}deg) scale(${mix(.9,1,q)})`;/* flat once in place, so the demo is sharp and easy to click */
  const b=end.getBoundingClientRect();if(b.top<H)for(const e of ends)e.style.transform=`translate3d(0,${Math.max(0,b.bottom-H)*e.dataset.e*1.6}px,0)`;
  if(Math.abs(tx-mx)>.004)ask()}
function ask(){if(!busy)busy=requestAnimationFrame(draw)}
addEventListener('scroll',ask,{passive:true});addEventListener('resize',()=>{size();ask()});addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&scrollY<H){tx=e.clientX/W-.5;ask()}},{passive:true});
size();scene(calm?1:0);draw();
if(!calm&&'IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});all('.rise').forEach((e,i)=>{if(e.getBoundingClientRect().top>H){const k=[...e.parentNode.children].indexOf(e);if(e.matches('li,.facts>*'))e.style.transitionDelay=k*90+'ms';e.classList.add('wait');io.observe(e)}})}
}
document.getElementById('year').textContent=new Date().getFullYear();

// Contact form: sends to Formspree in the background and thanks the visitor here.
// Without JavaScript the form still posts normally.
{
const form=document.getElementById('contact-form'),status=form.querySelector('.status'),button=form.querySelector('button'),sent=document.querySelector('.sent');
form.addEventListener('submit',async event=>{
  event.preventDefault();button.disabled=true;button.textContent='sending...';status.textContent='';status.classList.remove('bad');
  try{
    const reply=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});
    if(!reply.ok)throw new Error('Request failed');
    form.reset();form.hidden=true;sent.hidden=false;sent.focus();
  }catch(error){status.classList.add('bad');status.textContent='Sorry, that didn\'t send. Please try again or email evand@point43.io.'}
  button.disabled=false;button.textContent='send message';
});
}
