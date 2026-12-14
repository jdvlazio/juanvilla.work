const grid=document.getElementById('grid'),tabs=document.getElementById('tabs'),modal=document.getElementById('modal'),frame=document.getElementById('frame');
const used=Object.keys(CATEGORIES).filter(c=>PROJECTS.some(p=>p.cat===c));
const filters=[['all','All'],...used.map(c=>[c,CATEGORIES[c]])];
const count=k=>k==='all'?PROJECTS.length:PROJECTS.filter(p=>p.cat===k).length;
tabs.innerHTML=filters.map(([k,l])=>`<button data-f="${k}" aria-pressed="${k==='all'}">${l}<sup>${count(k)}</sup></button>`).join('');
grid.innerHTML=PROJECTS.map(p=>`<button class="card" data-cat="${p.cat}" data-video="${p.video}" aria-label="${p.title||CATEGORIES[p.cat]}"><img src="assets/thumbs/${p.img}.jpg" alt="${p.title}" loading="lazy" width="1200" height="675"><span class="meta">${p.title?`<b>${p.title}</b>`:''}<i>${CATEGORIES[p.cat]}</i></span></button>`).join('');
function apply(f){tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));grid.querySelectorAll('.card').forEach(c=>{const h=f!=='all'&&c.dataset.cat!==f;c.classList.toggle('hide',h);if(!h){c.style.animation='none';c.offsetWidth;c.style.animation='';}});}
tabs.onclick=e=>{const b=e.target.closest('button');if(!b)return;apply(b.dataset.f);history.replaceState(null,'',b.dataset.f==='all'?location.pathname:'#'+b.dataset.f);if(tabs.getBoundingClientRect().top<=48)window.scrollTo({top:grid.offsetTop-tabs.offsetHeight-48-24,behavior:'smooth'});};
if(filters.some(([k])=>k===location.hash.slice(1)))apply(location.hash.slice(1));
grid.onclick=e=>{const c=e.target.closest('.card');if(!c)return;frame.src=BUNNY+c.dataset.video+'?autoplay=true&preload=true';modal.hidden=false;};
function close(){modal.hidden=true;frame.src='';}
document.getElementById('close').onclick=close;modal.onclick=e=>{if(e.target===modal)close();};document.onkeydown=e=>{if(e.key==='Escape')close();};
