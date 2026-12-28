{const $=(s,r=document)=>[...r.querySelectorAll(s)];
const m=document.getElementById('menu'),n=document.getElementById('nav');
m?.addEventListener('click',()=>m.setAttribute('aria-expanded',n.classList.toggle('open')));
$('.more').forEach(b=>b.addEventListener('click',()=>{$('.hid',b.previousElementSibling).forEach(x=>x.classList.remove('hid'));b.previousElementSibling.children[24]?.focus();b.remove()}));
const d=document.querySelector('dialog.lb');if(d){let set=[],i=0;const im=d.querySelector('img'),c=d.querySelector('figcaption');
const show=k=>{i=(k+set.length)%set.length;const b=set[i];im.src=b.dataset.full;im.alt=b.firstElementChild.alt||b.dataset.cap||'';c.textContent=(b.dataset.cap?b.dataset.cap+' · ':'')+(i+1)+' of '+set.length};
$('.gal').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;set=$('button[data-full]',g).filter(x=>!x.hidden);show(set.indexOf(b));d.showModal()}));
d.querySelector('.x').onclick=()=>d.close();d.querySelector('.p').onclick=()=>show(i-1);d.querySelector('.n').onclick=()=>show(i+1);
d.addEventListener('close',()=>im.removeAttribute('src'));d.addEventListener('keydown',e=>{if(e.key=='ArrowLeft')show(i-1);if(e.key=='ArrowRight')show(i+1)})}
$('.vid button').forEach(b=>b.addEventListener('click',()=>{const y='https://www.youtube.com/watch?v='+b.dataset.id;if('out' in b.dataset||matchMedia('(pointer:coarse) and (max-width:820px)').matches){open(y,'_blank','noopener');return}const a=document.createElement('a');a.className='yt';a.href=y;a.target='_blank';a.rel='noopener';a.textContent='Not playing? Open it on YouTube';b.after(a);const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.id+'?autoplay=1&rel=0';f.allow='autoplay; fullscreen; picture-in-picture';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';f.title=b.getAttribute('aria-label');b.replaceWith(f);f.focus()}));
addEventListener('keydown',e=>{if(e.key=='Escape'&&n?.classList.contains('open')){n.classList.remove('open');m.setAttribute('aria-expanded',false);m.focus()}});
const q=document.querySelector('.find');$('.chips button').forEach(b=>b.addEventListener('click',()=>{const on=b.getAttribute('aria-pressed')=='true';q.value=on?'':b.dataset.q;q.dispatchEvent(new Event('input'))}));q?.addEventListener('input',()=>{const t=q.value.toLowerCase().trim();$('.chips button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.q.toLowerCase()==t));const words=t.split(/\s+/).map(w=>w.length>4&&w.endsWith('s')?w.slice(0,-1):w);let k=0;document.querySelector('.hits')?.classList.toggle('on',!!t);$('[data-t]').forEach(x=>{const ok=words.every(w=>x.dataset.t.includes(w));x.hidden=!ok;k+=ok});$('.vids').forEach(g=>{const e=[...g.children].every(x=>x.hidden);for(const x of[g,g.previousElementSibling,g.previousElementSibling?.previousElementSibling])if(x)x.hidden=e});$('.sec').forEach(g=>{g.hidden=!$('[data-t]',g).some(x=>!x.hidden)});$('.startv,.years,main>.jump').forEach(x=>x.hidden=!!t);document.getElementById('count').textContent=t?(k?k+' found':'Nothing found. Try one word, such as Berlin.'):''});
const z=document.querySelector('.drift');if(z&&!matchMedia('(prefers-reduced-motion:reduce)').matches){let w=0;const top=document.querySelector('.hero,.head'),mv=()=>{w=0;const r=Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)),a=Math.min(14,innerWidth*.005);z.classList.toggle('on',!top||top.getBoundingClientRect().bottom<134);z.style.transform=`translate(${Math.sin(r*22)*a}px,${r*(innerHeight-200)}px) rotate(${Math.sin(r*22)*7}deg)`};for(const e of['scroll','resize'])addEventListener(e,()=>{w||(w=requestAnimationFrame(mv))},{passive:true});mv()}
// strip under the menu: page title, small photo, and a list of the sections on this page
const hd=document.querySelector('.head'),bar=document.querySelector('header.top');if(hd&&bar){
const el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
const pic=hd.querySelector('img'),w=el('div',{className:'wrap'}),h=el('div',{className:'here'},w),J=$('nav.jump a');
if(pic)w.append(el('img',{src:pic.src,alt:''}));
w.append(el('a',{className:'t',href:'#main',title:'Back to the top',textContent:hd.querySelector('h1').textContent,onclick:e=>{e.preventDefault();scrollTo(0,0)}}));
let btn,ul,now=-1;const S=J.map(a=>document.getElementById(decodeURIComponent(a.hash.slice(1))));
const shut=()=>{if(ul){ul.hidden=true;btn.setAttribute('aria-expanded',false)}};
if(J.length>1){ul=el('ul',{hidden:true},...J.map(a=>el('li',{},a.cloneNode(true))));btn=el('button',{type:'button',textContent:'On this page',onclick:()=>{ul.hidden=!ul.hidden;btn.setAttribute('aria-expanded',!ul.hidden);ul.style.left=Math.min(btn.offsetLeft,innerWidth-ul.offsetWidth-10)+'px'}});btn.setAttribute('aria-expanded',false);w.append(btn,ul);
ul.addEventListener('click',shut);document.addEventListener('click',e=>{if(!h.contains(e.target))shut()});addEventListener('keydown',e=>{if(e.key=='Escape'&&!ul.hidden){shut();btn.focus()}})}
bar.after(h);let q2=0;const upd=()=>{q2=0;const y=bar.getBoundingClientRect().bottom,on=hd.getBoundingClientRect().bottom<y+20;h.style.top=y+'px';h.classList.toggle('on',on);if(!on)shut();if(!btn)return;
let k=-1;S.forEach((s,i)=>{if(s&&!s.hidden&&s.getBoundingClientRect().top<y+90)k=i});if(k!=now){now=k;btn.textContent=k<0?'On this page':J[k].firstChild.textContent.trim();$('a',ul).forEach((a,i)=>i==k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}};
for(const e of['scroll','resize'])addEventListener(e,()=>{q2||(q2=requestAnimationFrame(upd))},{passive:true});upd()}
}
// folded questions: open or close them all, and open the one a link points to
{const Q=[...document.querySelectorAll('details.qa')],go=()=>{const e=location.hash.length>1&&document.getElementById(decodeURIComponent(location.hash.slice(1))),d=e&&e.closest('details.qa');if(d){d.open=true;requestAnimationFrame(()=>d.scrollIntoView())}};
document.querySelectorAll('.openall').forEach(b=>{const L=[...b.parentNode.querySelectorAll('details')],t=b.textContent;b.onclick=()=>{const o=b.getAttribute('aria-expanded')!='true';L.forEach(d=>d.open=o);b.setAttribute('aria-expanded',o);b.textContent=o?'Close all answers':t}});
if(Q.length){go();addEventListener('hashchange',go);addEventListener('beforeprint',()=>Q.forEach(d=>d.open=true))}}

// "Where to start" menu: opens on hover, click, tap or keyboard
{const w=document.querySelector('.way'),b=w?.querySelector('button');if(b){let t,at=0;const set=o=>{clearTimeout(t);if(o&&!w.classList.contains('show'))at=Date.now();w.classList.toggle('show',o);b.setAttribute('aria-expanded',o)},wide=matchMedia('(min-width:1251px) and (hover:hover)');
w.addEventListener('pointerenter',e=>{if(wide.matches&&e.pointerType=='mouse')set(true)});w.addEventListener('pointerleave',e=>{if(wide.matches&&e.pointerType=='mouse')t=setTimeout(()=>set(false),250)});
b.addEventListener('click',()=>{if(w.classList.contains('show')&&Date.now()-at<500)return;set(!w.classList.contains('show'))});
document.addEventListener('click',e=>{if(!w.contains(e.target)||e.target.closest('.panel a'))set(false)});w.addEventListener('focusout',e=>{if(e.relatedTarget&&!w.contains(e.relatedTarget))set(false)});
addEventListener('keydown',e=>{if(e.key=='Escape'&&w.classList.contains('show')){set(false);b.focus()}})}}

// small round pictures under the title: each opens its own short list on hover, click or keyboard
{const L=[...document.querySelectorAll('.starts>ul>li')],set=(l,o)=>{clearTimeout(l.t);if(o){L.forEach(x=>x!==l&&set(x,false));if(!l.classList.contains('open'))l.at=Date.now()}l.classList.toggle('open',o);l.firstChild.setAttribute('aria-expanded',o)};
L.forEach(l=>{const b=l.firstChild;l.addEventListener('pointerenter',e=>{if(e.pointerType=='mouse')set(l,true)});l.addEventListener('pointerleave',e=>{if(e.pointerType=='mouse')l.t=setTimeout(()=>set(l,false),250)});
b.addEventListener('click',()=>{if(l.classList.contains('open')&&Date.now()-l.at<500)return;set(l,!l.classList.contains('open'))});
l.addEventListener('focusout',e=>{if(e.relatedTarget&&!l.contains(e.relatedTarget))set(l,false)});l.querySelector('.drop').addEventListener('click',e=>{if(e.target.closest('a'))set(l,false)});
l.addEventListener('keydown',e=>{if(e.key=='Escape'&&l.classList.contains('open')){set(l,false);b.focus()}})});
document.addEventListener('click',e=>{if(!e.target.closest('.starts'))L.forEach(l=>set(l,false))});
// the row tucks away while scrolling; the margin keeps the page from jumping when it does
const h=document.querySelector('header.top');if(h&&L.length){const f=()=>{const o=scrollY>170;if(o==h.classList.contains('slim'))return;const a=h.offsetHeight;h.classList.toggle('slim',o);if(o){L.forEach(l=>set(l,false));h.style.marginBottom=a-h.offsetHeight+'px'}else h.style.marginBottom=''};
addEventListener('scroll',f,{passive:true});addEventListener('resize',()=>{h.classList.remove('slim');h.style.marginBottom='';f()},{passive:true});f()}}

// home page: once the large motto has scrolled away, the thin line under the menu takes over
{const m=document.querySelector('.motto'),h=document.querySelector('header.top');if(m&&h){const f=()=>h.classList.toggle('past',m.getBoundingClientRect().bottom<h.querySelector('.wrap').offsetHeight);for(const e of['scroll','resize'])addEventListener(e,f,{passive:true});f()}}
