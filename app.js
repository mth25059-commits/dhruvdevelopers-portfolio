document.documentElement.classList.add('js');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const loader=document.querySelector('.loader');
if(window.gsap&&!reduce){
 gsap.registerPlugin(ScrollTrigger);
 const load=gsap.timeline({onComplete:()=>loader.remove()});
 load.to('.loader-line i',{width:'100%',duration:1,ease:'power3.inOut'}).to('.loader-word',{y:-15,opacity:0,duration:.45}).to('.loader small,.loader-line',{opacity:0,duration:.25},'<').to(loader,{yPercent:-100,duration:.8,ease:'power4.inOut'}).from('.hero-title b',{yPercent:110,duration:1.1,stagger:.12,ease:'power4.out'},'-=.25').from('.hero-kicker,.hero-copy,.hero-foot',{opacity:0,y:20,duration:.7,stagger:.1},'-=.55');
 gsap.utils.toArray('.eyebrow,.work-head,.about-copy,.project,.service-list>div,.process-grid>div').forEach(el=>gsap.from(el,{scrollTrigger:{trigger:el,start:'top 88%'},y:45,opacity:0,duration:.8,ease:'power3.out'}));
 gsap.utils.toArray('.split,.work-head h2,.capabilities h2,.process h2,.contact h2').forEach(el=>gsap.from(el,{scrollTrigger:{trigger:el,start:'top 85%'},y:80,opacity:0,duration:1,ease:'power4.out'}));
 gsap.to('.hero-video',{scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1},scale:1.14,yPercent:12});
 gsap.to('.hero-title',{scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1},yPercent:-30});
 gsap.to('.about-visual img',{scrollTrigger:{trigger:'.about-visual',scrub:1},scale:1.12,yPercent:5});
 gsap.to('.cap-bg img',{scrollTrigger:{trigger:'.capabilities',scrub:1},yPercent:12,scale:1.1});
 gsap.to('.contact>video,.contact>.contact-video',{scrollTrigger:{trigger:'.contact',start:'top bottom',end:'bottom bottom',scrub:1},scale:1.12});
}else{loader.remove()}

const cursor=document.querySelector('.cursor'),dot=document.querySelector('.cursor-dot');
if(matchMedia('(pointer:fine)').matches){
 let cx=0,cy=0,dx=0,dy=0; addEventListener('mousemove',e=>{dx=e.clientX;dy=e.clientY;dot.style.left=dx+'px';dot.style.top=dy+'px'});
 const follow=()=>{cx+=(dx-cx)*.38;cy+=(dy-cy)*.38;cursor.style.left=cx+'px';cursor.style.top=cy+'px';requestAnimationFrame(follow)};follow();
 document.querySelectorAll('a,.project,.magnetic').forEach(el=>{el.addEventListener('mouseenter',()=>cursor.classList.add('active'));el.addEventListener('mouseleave',()=>cursor.classList.remove('active'))});
 document.querySelectorAll('.magnetic').forEach(el=>{el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();const x=(e.clientX-r.left-r.width/2)*.12,y=(e.clientY-r.top-r.height/2)*.12;el.style.transform=`translate(${x}px,${y}px)`});el.addEventListener('mouseleave',()=>el.style.transform='')});
 document.querySelectorAll('.tilt').forEach(el=>el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateY(${x*5}deg) rotateX(${-y*5}deg)`}));
}
const nav=document.querySelector('.nav');let last=0;addEventListener('scroll',()=>{const y=scrollY;nav.classList.toggle('compact',y>80);nav.style.transform=y>last&&y>220?'translate(-50%,-145%)':'translate(-50%,0)';last=y},{passive:true});
// V2 motion system
const cursorLabel=document.createElement('div');cursorLabel.className='cursor-label';cursorLabel.textContent='VIEW';document.body.appendChild(cursorLabel);
if(matchMedia('(pointer:fine)').matches){
 addEventListener('mousemove',e=>{cursorLabel.style.left=e.clientX+'px';cursorLabel.style.top=e.clientY+'px'});
 document.querySelectorAll('.project').forEach(card=>{
  card.addEventListener('mouseenter',()=>cursorLabel.classList.add('show'));
  card.addEventListener('mouseleave',()=>{cursorLabel.classList.remove('show');card.style.transform=''});
  card.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;card.style.setProperty('--mx',x*100+'%');card.style.setProperty('--my',y*100+'%');card.style.transform=`perspective(1400px) rotateX(${(0.5-y)*2.8}deg) rotateY(${(x-.5)*2.8}deg) translateY(-3px)`});
 });
}
if(window.gsap&&!reduce){
 gsap.from('.hero-index',{opacity:0,x:-30,duration:.8,delay:1.6});
 gsap.to('.hero-index',{scrollTrigger:{trigger:'.hero',scrub:1,start:'top top',end:'bottom top'},y:-80,rotate:-2});
 gsap.to('.hero-statement',{scrollTrigger:{trigger:'.hero',scrub:1,start:'top top',end:'bottom top'},y:-110});
 gsap.utils.toArray('.project-wide').forEach((el,i)=>gsap.from(el,{scrollTrigger:{trigger:el,start:'top 88%',end:'top 45%',scrub:1},x:i%2?-80:80,rotateY:i%2?-4:4,transformPerspective:1200}));
 const reviews=gsap.utils.toArray('.review'),count=document.querySelector('.review-count span');let current=0;
 const showReview=i=>{gsap.to(reviews[current],{opacity:0,y:-30,duration:.5});current=i;count.textContent=String(i+1).padStart(2,'0');gsap.fromTo(reviews[current],{opacity:0,y:35},{opacity:1,y:0,duration:.7,ease:'power3.out'})};
 setInterval(()=>showReview((current+1)%reviews.length),3600);
 const moveables=document.querySelectorAll('.hero-title b,.capabilities h2,.contact h2');
 addEventListener('mousemove',e=>{const nx=e.clientX/innerWidth-.5,ny=e.clientY/innerHeight-.5;moveables.forEach((el,i)=>gsap.to(el,{x:nx*(i%2?18:-18),y:ny*(i%2?12:-12),duration:1,ease:'power3.out'}))});
}

// V3 smart nav and dimensional process interactions
const menuButton=document.querySelector('.nav-menu');
menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open))});
document.querySelectorAll('.nav nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const sectionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){document.querySelectorAll('.nav nav a').forEach(a=>a.classList.toggle('active',a.dataset.section===entry.target.id))}}),{rootMargin:'-35% 0px -55%',threshold:0});
document.querySelectorAll('main section[id]').forEach(section=>sectionObserver.observe(section));
const processSection=document.querySelector('.process');
if(processSection&&matchMedia('(pointer:fine)').matches){
 processSection.addEventListener('mousemove',e=>{const sr=processSection.getBoundingClientRect();processSection.style.setProperty('--px',e.clientX-sr.left+'px');processSection.style.setProperty('--py',e.clientY-sr.top+'px')});
 document.querySelectorAll('.process-card').forEach(card=>{
  card.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;card.style.setProperty('--cx',x*100+'%');card.style.setProperty('--cy',y*100+'%');card.style.transform=`perspective(900px) rotateX(${(0.5-y)*10}deg) rotateY(${(x-.5)*10}deg) translateZ(18px)`});
  card.addEventListener('mouseleave',()=>card.style.transform='');
 });
}

// V4 neutral process entrance and Telegram contact submission
if(window.gsap&&!reduce){
 gsap.utils.toArray('.process-card').forEach((card,i)=>gsap.fromTo(card,{x:i%2===0?-120:120,opacity:0,rotateY:i%2===0?-12:12},{scrollTrigger:{trigger:card,start:'top 92%',end:'top 62%',scrub:1},x:0,opacity:1,rotateY:0,ease:'none',transformPerspective:1000}));
}
const contactForm=document.querySelector('#contact-form');
contactForm?.addEventListener('submit',async e=>{
 e.preventDefault();const button=contactForm.querySelector('.send-btn');const status=contactForm.querySelector('.form-status');
 button.disabled=true;status.classList.remove('error');status.textContent='SENDING…';
 const payload=Object.fromEntries(new FormData(contactForm));
 try{const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const data=await response.json();if(!response.ok)throw new Error(data.error||'Unable to send');status.textContent='MESSAGE SENT — I’LL REPLY SOON.';contactForm.reset()}
 catch(error){console.error('Contact submission failed:',error);status.classList.add('error');status.innerHTML='MESSAGE COULD NOT BE SENT — <a href="mailto:dxruxx@gmail.com">SEND EMAIL INSTEAD</a>.'}
 finally{button.disabled=false}
});

// V5 modular work-grid assembly and Telegram-controlled availability
if(window.gsap&&!reduce){
 const mosaicTiles=gsap.utils.toArray('.work-tile');
 mosaicTiles.forEach((tile,i)=>gsap.fromTo(tile,{x:i%3===0?-70:i%3===2?70:0,y:i%3===1?70:25,opacity:0,rotateX:5},{scrollTrigger:{trigger:tile,start:'top 96%',end:'top 68%',scrub:1},x:0,y:0,opacity:1,rotateX:0,ease:'none',transformPerspective:1200}));
 gsap.to('.mosaic-phones',{scrollTrigger:{trigger:'.tile-gymbro',start:'top bottom',end:'bottom top',scrub:1},y:-32,rotateY:2});
}
async function syncAvailability(){
 try{
  const response=await fetch('/api/status',{cache:'no-store'});if(!response.ok)return;
  const data=await response.json(),status=document.querySelector('.nav-status');
  status?.classList.toggle('unavailable',!data.available);
  const label=status?.querySelector('span');if(label)label.textContent=data.available?'AVAILABLE':'UNAVAILABLE';
 }catch(_){}
}
if(location.protocol==='http:'||location.protocol==='https:'){syncAvailability();setInterval(syncAvailability,60000);}

// V6 personal profile storytelling motion
if(window.gsap&&!reduce){
 gsap.from('.profile-content h2',{scrollTrigger:{trigger:'.profile-story',start:'top 78%'},y:90,opacity:0,duration:1,ease:'power4.out'});
 gsap.from('.profile-copy p,.profile-facts span,.profile-cta',{scrollTrigger:{trigger:'.profile-content',start:'top 72%'},y:36,opacity:0,duration:.75,stagger:.1,ease:'power3.out'});
 gsap.fromTo('.profile-image',{scale:1.13,yPercent:-4},{scrollTrigger:{trigger:'.profile-story',start:'top bottom',end:'bottom top',scrub:1},scale:1.02,yPercent:5,ease:'none'});
 gsap.to('.profile-glass',{scrollTrigger:{trigger:'.profile-story',start:'top bottom',end:'bottom top',scrub:1},y:-70,rotate:-2});
 gsap.to('.profile-orbit',{scrollTrigger:{trigger:'.profile-story',start:'top bottom',end:'bottom top',scrub:1},y:100,scale:1.2});
}

// V7 cursor-responsive work tiles and heading magnification
if(matchMedia('(pointer:fine)').matches){
 document.querySelectorAll('.work-tile').forEach(tile=>{
  tile.addEventListener('mousemove',e=>{const r=tile.getBoundingClientRect(),nx=(e.clientX-r.left)/r.width-.5,ny=(e.clientY-r.top)/r.height-.5;tile.style.setProperty('--mx',(nx+.5)*100+'%');tile.style.setProperty('--my',(ny+.5)*100+'%');gsap.to(tile,{rotateX:-ny*5,rotateY:nx*6,x:nx*5,y:ny*5,scale:1.012,duration:.18,ease:'power2.out',transformPerspective:1100});tile.classList.add('cursor-moving')});
  tile.addEventListener('mouseleave',()=>{gsap.to(tile,{rotateX:0,rotateY:0,x:0,y:0,scale:1,duration:.45,ease:'power3.out'});tile.classList.remove('cursor-moving')});
 });
 const magnifyTargets=document.querySelectorAll('.hero-title b,.about h2,.work-head h2,.mosaic-copy h3,.capabilities h2,.process h2,.process-card h3,.profile-content h2,.reviews blockquote,.contact-title h2');
 magnifyTargets.forEach(text=>{
  text.addEventListener('mouseenter',()=>{cursor?.classList.add('magnify');text.classList.add('text-magnify')});
  text.addEventListener('mousemove',e=>{const r=text.getBoundingClientRect(),nx=(e.clientX-r.left)/r.width-.5,ny=(e.clientY-r.top)/r.height-.5;gsap.to(text,{scale:1.035,x:nx*8,y:ny*5,duration:.2,ease:'power2.out'})});
  text.addEventListener('mouseleave',()=>{cursor?.classList.remove('magnify');text.classList.remove('text-magnify');gsap.to(text,{scale:1,x:0,y:0,duration:.45,ease:'power3.out'})});
 });
}

// V8 discipline cursor glow and chip micro-interactions
const disciplineTile=document.querySelector('.tile-discipline');
if(disciplineTile&&matchMedia('(pointer:fine)').matches){
 disciplineTile.addEventListener('mousemove',e=>{const r=disciplineTile.getBoundingClientRect();disciplineTile.style.setProperty('--dx',e.clientX-r.left+'px');disciplineTile.style.setProperty('--dy',e.clientY-r.top+'px')});
 document.querySelectorAll('.tile-discipline p b').forEach((chip,i)=>{
  chip.addEventListener('mouseenter',()=>gsap.to(chip,{scale:1.04,rotate:i%2?1:-1,duration:.22,ease:'power2.out'}));
  chip.addEventListener('mouseleave',()=>gsap.to(chip,{scale:1,rotate:0,duration:.35,ease:'power3.out'}));
 });
}
if(window.gsap&&!reduce){
 gsap.to('.discipline-orbit',{scrollTrigger:{trigger:'.tile-discipline',start:'top bottom',end:'bottom top',scrub:1},x:-35,y:26,scale:1.35});
 gsap.from('.tile-discipline p b',{scrollTrigger:{trigger:'.tile-discipline',start:'top 88%'},x:-22,opacity:0,duration:.55,stagger:.08,ease:'power3.out'});
}

// V9 mobile GymBro device motion
if(window.gsap&&!reduce&&matchMedia('(max-width:520px)').matches){
  gsap.fromTo('.tile-gymbro .mobile-feature',{y:55,opacity:0,rotateY:-8},{scrollTrigger:{trigger:'.tile-gymbro',start:'top 78%'},y:0,opacity:1,rotateY:0,duration:1,ease:'power4.out',transformPerspective:900});
  gsap.to('.tile-gymbro .mobile-feature',{scrollTrigger:{trigger:'.tile-gymbro',start:'top bottom',end:'bottom top',scrub:1},y:-22,rotateZ:.6,ease:'none'});
  gsap.to('.badge-ai',{y:-12,rotate:-3,duration:2.1,repeat:-1,yoyo:true,ease:'sine.inOut'});
  gsap.to('.badge-live',{y:12,rotate:3,duration:2.4,repeat:-1,yoyo:true,ease:'sine.inOut'});
}
