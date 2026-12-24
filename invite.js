'use strict';
const $=s=>document.querySelector(s), reduced=matchMedia('(prefers-reduced-motion: reduce)');
const hero=$('.hero'), open=$('.open-invite'), welcome=$('#welcome');
const photos={bride:'',groom:''};
const weddingDate=Date.parse('2027-01-31T12:30:00+05:30');
document.documentElement.classList.add('js');
if('IntersectionObserver' in window && !reduced.matches){
 const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}})},{threshold:.13,rootMargin:'0px 0px -24px 0px'});
 document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
 const heroObserver=new IntersectionObserver(entries=>{entries.forEach(e=>hero.classList.toggle('offscreen',!e.isIntersecting))},{threshold:0});
 heroObserver.observe(hero);
}else document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));
open.addEventListener('click',()=>{open.classList.add('opened');setTimeout(()=>open.classList.remove('opened'),600);});
document.querySelectorAll('[data-photo]').forEach(el=>{
 const path=photos[el.dataset.photo];if(!path)return;const img=new Image();img.alt=el.dataset.photo==='bride'?'संचिता':'पार्थ';img.src=path;img.onload=()=>el.replaceChildren(img);
});
const dateReveal=$('#date-reveal'), scratch=$('#scratch'), wedding=$('#wedding-date');
wedding.setAttribute('aria-hidden','true');
scratch.addEventListener('click',()=>{
 if(scratch.disabled)return;scratch.disabled=true;dateReveal.classList.add('opened');scratch.setAttribute('aria-expanded','true');wedding.removeAttribute('aria-hidden');wedding.tabIndex=-1;wedding.focus({preventScroll:true});setTimeout(()=>scratch.hidden=true,reduced.matches?0:650)
});
const clock=$('#countdown'), nums=[...clock.querySelectorAll('b')];
function tick(){let d=Math.floor((weddingDate-Date.now())/1000);if(d<=0){if(clock.dataset.finished!=='true'){clock.textContent='शुभ विवाह';clock.dataset.finished='true'}return}const values=[Math.floor(d/86400),Math.floor(d/3600)%24,Math.floor(d/60)%60,d%60];values.forEach((n,i)=>nums[i].textContent=String(n).padStart(2,'0'))}
tick();setInterval(tick,1000);
const lightbox=$('#lightbox'),lightImage=$('#lightbox-image'),lightCaption=$('#lightbox-caption');document.querySelectorAll('.gallery-card').forEach(button=>button.addEventListener('click',()=>{lightImage.src=button.dataset.image;lightImage.alt=button.dataset.caption;lightCaption.textContent=button.dataset.caption;lightbox.showModal()}));$('.lightbox-close').addEventListener('click',()=>lightbox.close());lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close()});
if(!reduced.matches){const particles=$('.petals');for(let i=0;i<(matchMedia('(max-width:700px)').matches?24:38);i++){const p=document.createElement('i');p.className='petal';p.style.setProperty('--x',(Math.random()*100)+'%');p.style.setProperty('--size',(8+Math.random()*9)+'px');p.style.setProperty('--duration',(7+Math.random()*9)+'s');p.style.setProperty('--delay',(-Math.random()*16)+'s');p.style.setProperty('--drift',(-70+Math.random()*140)+'px');particles.append(p)}}
const navLinks=[...document.querySelectorAll('.nav-links a')];function highlightNav(){const y=window.scrollY+100;let found='';for(const a of navLinks){const section=document.querySelector(a.hash);if(section.offsetTop<=y)found=a.hash;}for(const a of navLinks){if(a.hash===found)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}}
let scheduled=false;window.addEventListener('scroll',()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{highlightNav();scheduled=false})},{passive:true});highlightNav();

// Keep the same background track playing through the entire invitation.
{
 const music = document.querySelector('#wedding-music');
 const toggle = document.querySelector('#music-toggle');
 const label = toggle.querySelector('.music-label');
 let startOnInteraction = true;

 function updateMusicControl() {
  const playing = !music.paused && !music.ended && !music.error;
  toggle.setAttribute('aria-pressed', String(playing));
  toggle.title = playing ? 'संगीत रोकें' : 'संगीत चालू करें';
 }
 function stopAutomaticStart() {
  startOnInteraction = false;
  document.removeEventListener('click', tryOnInteraction, true);
  document.removeEventListener('keydown', tryOnInteraction, true);
 }
 function showMusicError() {
  stopAutomaticStart();
  updateMusicControl();
  toggle.disabled = true;
  toggle.title = 'संगीत उपलब्ध नहीं है';
  toggle.setAttribute('aria-label', 'संगीत उपलब्ध नहीं है');
  label.textContent = 'संगीत उपलब्ध नहीं';
 }
 function playMusic() {
  const result = music.play();
  if (result && typeof result.catch === 'function') {
   result.catch(error => {
    updateMusicControl();
    if (music.error || error.name === 'NotSupportedError') showMusicError();
   });
  }
 }
 function tryOnInteraction(event) {
  if (!startOnInteraction || toggle.contains(event.target)) return;
  if (event.type === 'keydown' && (event.altKey || event.ctrlKey || event.metaKey || event.key === 'Tab')) return;
  if (music.paused) playMusic();
 }
 toggle.addEventListener('click', () => {
  stopAutomaticStart();
  if (music.paused || music.ended) playMusic();
  else music.pause();
 });
 music.addEventListener('play', updateMusicControl);
 music.addEventListener('playing', () => { stopAutomaticStart(); updateMusicControl(); });
 music.addEventListener('pause', updateMusicControl);
 music.addEventListener('ended', updateMusicControl);
 music.addEventListener('error', showMusicError);
 document.addEventListener('click', tryOnInteraction, true);
 document.addEventListener('keydown', tryOnInteraction, true);
 toggle.hidden = false;
 // Autoplay is allowed in some browsers; otherwise the first interaction unlocks audio.
 playMusic();
}
