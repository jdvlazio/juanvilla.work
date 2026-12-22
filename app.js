const grid=document.getElementById('grid'),tabs=document.getElementById('tabs'),modal=document.getElementById('modal'),frame=document.getElementById('frame');
const used=Object.keys(CATEGORIES).filter(c=>PROJECTS.some(p=>p.cat===c));
const filters=[['all','All'],...used.map(c=>[c,CATEGORIES[c]])];
tabs.innerHTML=filters.map(([k,l])=>`<button data-f="${k}" aria-pressed="${k==='all'}">${l}</button>`).join('');
const clock=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const sizes=p=>p.featured?'(max-width:736px) 100vw, (max-width:1100px) 33vw, 620px':'(max-width:736px) 50vw, (max-width:1100px) 33vw, 300px';
grid.innerHTML=PROJECTS.map((p,i)=>{const t=esc(p.title),by=esc(p.by||CATEGORIES[p.cat]);return `<button class="card${p.featured?' big':''}" data-i="${i}" data-cat="${p.cat}" data-video="${p.video}" aria-label="Play ${t}, ${by}, ${clock(p.sec)}"><span class="thumb"><img src="assets/web/${p.img}-640.webp" srcset="assets/web/${p.img}-640.webp 640w, assets/web/${p.img}-1200.webp 1200w" sizes="${sizes(p)}" alt="" loading="${i<8?'eager':'lazy'}" width="640" height="360"><span class="strip"></span><span class="cap"><b>${t}</b><span class="row"><i>${by}</i><time>${clock(p.sec)}</time></span></span><span class="head"></span></span></button>`;}).join('');
function apply(f){grid.classList.toggle('all',f==='all');tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));grid.querySelectorAll('.card').forEach(c=>{const h=f!=='all'&&c.dataset.cat!==f;c.classList.toggle('hide',h);if(!h){c.style.animation='none';c.offsetWidth;c.style.animation='';}});}
tabs.onclick=e=>{const b=e.target.closest('button');if(!b)return;apply(b.dataset.f);history.replaceState(null,'',b.dataset.f==='all'?location.pathname:'#'+b.dataset.f);if(tabs.getBoundingClientRect().top<=48)window.scrollTo({top:grid.offsetTop-tabs.offsetHeight-48-24,behavior:'smooth'});};
if(filters.some(([k])=>k===location.hash.slice(1)))apply(location.hash.slice(1));

/* Recorrer el video con el cursor: nada se mueve solo, el cuadro depende de la posición del mouse */
if(matchMedia('(hover:hover) and (pointer:fine)').matches)grid.querySelectorAll('.card').forEach(c=>{
  const p=PROJECTS[c.dataset.i],th=c.querySelector('.thumb'),st=c.querySelector('.strip'),tm=c.querySelector('time');
  let n=0,wait,inside=false,cx=0;
  const load=()=>{if(n)return;const im=new Image();im.src=`assets/strips/${p.img}.webp`;im.decode().then(()=>{n=Math.round(im.naturalWidth/im.naturalHeight*9/16);st.style.backgroundImage=`url("${im.src}")`;st.style.backgroundSize=`${n*100}% 100%`;show();}).catch(()=>{});};
  th.addEventListener('pointerenter',e=>{inside=true;cx=e.clientX;show();wait=setTimeout(load,60);});
  const show=()=>{if(!n||!inside)return;const r=th.getBoundingClientRect(),x=Math.min(.999,Math.max(0,(cx-r.left)/r.width)),k=Math.floor(x*n);
    st.style.backgroundPosition=`${n>1?k/(n-1)*100:0}% 0`;c.style.setProperty('--x',x);c.classList.add('scrub');tm.textContent=`${clock(x*p.sec)} / ${clock(p.sec)}`;};
  th.addEventListener('pointermove',e=>{cx=e.clientX;show();});
  th.addEventListener('pointerleave',()=>{inside=false;clearTimeout(wait);c.classList.remove('scrub');tm.textContent=clock(p.sec);});
});

/* Reproductor: cada video tiene su enlace (#/rolls-along) y se pasa al anterior o siguiente */
const $=id=>document.getElementById(id);
const slug=p=>p.title.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const visible=()=>[...grid.querySelectorAll('.card:not(.hide)')];
let last,back='';
function play(c){if(modal.hidden)back=location.hash.startsWith('#/')?'':location.hash;last=c;const p=PROJECTS[c.dataset.i],v=visible();
  frame.title=p.title;$('info').innerHTML=`<b>${esc(p.title)}</b><span>${esc(p.by||CATEGORIES[p.cat])}</span>`;$('count').textContent=`${v.indexOf(c)+1} / ${v.length}`;
  frame.src=BUNNY+p.video+'?autoplay=true&preload=true';modal.hidden=false;document.documentElement.style.overflow='hidden';history.replaceState(null,'','#/'+slug(p));}
function step(d){const v=visible();play(v[(v.indexOf(last)+d+v.length)%v.length]);}
grid.onclick=e=>{const c=e.target.closest('.card');if(c){play(c);$('close').focus({preventScroll:true});}};
function close(){if(modal.hidden)return;modal.hidden=true;frame.src='';document.documentElement.style.overflow='';history.replaceState(null,'',location.pathname+back);if(last)last.focus({preventScroll:true});}
$('close').onclick=close;$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);
modal.onclick=e=>{if(e.target===modal)close();};
document.onkeydown=e=>{if(modal.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1);};
grid.classList.toggle('all',!filters.some(([k])=>k===location.hash.slice(1)));
if(location.hash.startsWith('#/')){const i=PROJECTS.findIndex(p=>'#/'+slug(p)===location.hash);if(i>=0)play(grid.children[i]);}
