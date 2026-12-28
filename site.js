{const $=(s,r=document)=>[...r.querySelectorAll(s)];
const m=document.getElementById('menu'),n=document.querySelector('nav');
m?.addEventListener('click',()=>m.setAttribute('aria-expanded',n.classList.toggle('open')));
$('.more').forEach(b=>b.addEventListener('click',()=>{$('.hid',b.previousElementSibling).forEach(x=>x.classList.remove('hid'));b.remove()}));
const d=document.querySelector('dialog.lb');if(d){let set=[],i=0;const im=d.querySelector('img'),c=d.querySelector('figcaption');
const show=k=>{i=(k+set.length)%set.length;const b=set[i];im.src=b.dataset.full;im.alt=b.firstElementChild.alt;c.textContent=(b.dataset.cap?b.dataset.cap+' · ':'')+(i+1)+' of '+set.length};
$('.gal').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;set=$('button',g);show(set.indexOf(b));d.showModal()}));
d.querySelector('.x').onclick=()=>d.close();d.querySelector('.p').onclick=()=>show(i-1);d.querySelector('.n').onclick=()=>show(i+1);
d.addEventListener('close',()=>im.removeAttribute('src'));d.addEventListener('keydown',e=>{if(e.key=='ArrowLeft')show(i-1);if(e.key=='ArrowRight')show(i+1)})}
$('.vid button').forEach(b=>b.addEventListener('click',()=>{const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.id+'?autoplay=1&rel=0';f.allow='autoplay; fullscreen; picture-in-picture';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';f.title=b.getAttribute('aria-label');b.replaceWith(f)}));
const q=document.querySelector('.find');q?.addEventListener('input',()=>{const t=q.value.toLowerCase().trim();let k=0;$('[data-t]').forEach(x=>{const ok=x.dataset.t.includes(t);x.hidden=!ok;k+=ok});document.getElementById('count').textContent=t?k+' found':''});
const z=document.querySelector('.drift');if(z&&!matchMedia('(prefers-reduced-motion:reduce)').matches){let w=0;const mv=()=>{w=0;const r=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);z.style.transform=`translate(${Math.sin(r*22)*14}px,${r*(innerHeight-200)}px) rotate(${Math.sin(r*22)*7}deg)`};addEventListener('scroll',()=>{w||(w=requestAnimationFrame(mv))},{passive:true});mv()}
}
