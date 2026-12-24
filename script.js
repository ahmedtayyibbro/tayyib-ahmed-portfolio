// FIXED Preloader - আর আটকাবে না, ছবির জন্য বসে থাকবে না
function hidePreloader(){
  var p=document.getElementById('preloader');
  if(p) p.classList.add('hide');
}
setTimeout(hidePreloader,1400);
setTimeout(hidePreloader,3000);
document.addEventListener('DOMContentLoaded',function(){ setTimeout(hidePreloader,1400); });

const cur=document.getElementById('cursor');
document.addEventListener('mousemove',e=>{cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px'});

const btn=document.getElementById('darkBtn');
if(localStorage.getItem('theme')==='dark'){document.body.classList.add('dark');btn.textContent='☀️';}
btn.onclick=()=>{document.body.classList.toggle('dark');let isDark=document.body.classList.contains('dark');btn.textContent=isDark?'☀️':'🌙';localStorage.setItem('theme',isDark?'dark':'light');};

const obs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');obs.unobserve(e.target)}})},{threshold:0.12});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

document.getElementById('year').textContent=new Date().getFullYear();

const words=["স্টুডেন্ট,","ভ্রমণপ্রেমী","ক্রিয়েটিভ লার্নার","ও গল্প বলতে ভালোবাসি"];
let wi=0, ci=0, deleting=false;
const typingEl=document.getElementById('typing');
function typeLoop(){
  let word=words[wi];
  if(!deleting){ ci++; typingEl.textContent=word.slice(0,ci); if(ci===word.length){ deleting=true; setTimeout(typeLoop,1400); return; } }
  else{ ci--; typingEl.textContent=word.slice(0,ci); if(ci===0){ deleting=false; wi=(wi+1)%words.length; } }
  setTimeout(typeLoop, deleting?40:90);
}
typeLoop();

const counters=document.querySelectorAll('.count');
const cObs=new IntersectionObserver(es=>{es.forEach(e=>{
  if(e.isIntersecting){
    let el=e.target, target=+el.dataset.target, cur=0;
    let timer=setInterval(()=>{cur++; el.textContent=cur; if(cur>=target) clearInterval(timer)}, 25);
    cObs.unobserve(el);
  }
})},{threshold:.6});
counters.forEach(c=>cObs.observe(c));

const row=document.getElementById('skillsRow');
function moveSkill(dir){ row.scrollBy({left:dir*240,behavior:'smooth'}); }
let autoScroll=setInterval(()=>{ if(row.scrollLeft+row.clientWidth>=row.scrollWidth-10){ row.scrollTo({left:0,behavior:'smooth'}); } else { row.scrollBy({left:1,behavior:'auto'}); } },30);
row.addEventListener('mouseenter',()=>clearInterval(autoScroll));
row.addEventListener('mouseleave',()=>{ autoScroll=setInterval(()=>{ if(row.scrollLeft+row.clientWidth>=row.scrollWidth-10){ row.scrollTo({left:0,behavior:'smooth'}); } else { row.scrollBy({left:1,behavior:'auto'}); } },30); });
let isDown=false,startX,scrollLeft;
row.addEventListener('mousedown',e=>{isDown=true;startX=e.pageX;scrollLeft=row.scrollLeft;});
row.addEventListener('mouseleave',()=>isDown=false);
row.addEventListener('mouseup',()=>isDown=false);
row.addEventListener('mousemove',e=>{ if(!isDown) return; e.preventDefault(); row.scrollLeft=scrollLeft-(e.pageX-startX); });

let v=parseInt(localStorage.getItem('tayyib_visits')||'0')+1;
localStorage.setItem('tayyib_visits',v);
document.getElementById('visitorCount').textContent=v;

function updateClock(){
  let now=new Date();
  let time=now.toLocaleTimeString('bn-BD',{timeZone:'Asia/Dhaka',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true});
  document.getElementById('liveClock').textContent=time;
}
updateClock(); setInterval(updateClock,1000);

document.getElementById('contactForm').addEventListener('submit',function(e){
  e.preventDefault();
  let name=document.getElementById('cName').value.trim();
  let email=document.getElementById('cEmail').value.trim();
  let subject=document.getElementById('cSubject').value.trim() || 'Website থেকে নতুন মেসেজ';
  let msg=document.getElementById('cMessage').value.trim();
  let body='নাম: '+name+'%0D%0AEmail: '+email+'%0D%0A%0D%0A'+encodeURIComponent(msg);
  window.location.href='mailto:atayyib13@gmail.com?subject='+encodeURIComponent(subject+' - '+name)+'&body='+body;
});