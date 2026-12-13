
/* ================= v4: UX layer ================= */
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
var G=window.gsap&&!RM?window.gsap:null;

/* toast */
let toastT;function toast(s){const t=$('#toast');t.textContent=s;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),2200)}

/* shortlist (saved in this browser) */
function slSet(){return new Set(JSON.parse(localStorage.getItem('kt-shortlist')||'[]'))}
function slSave(s){localStorage.setItem('kt-shortlist',JSON.stringify([...s]));slUI()}
function slUI(){const s=slSet();const b=$('#slist');b.classList.toggle('show',s.size>0);$('#slistN').textContent=`Shortlist (${s.size})`;
 document.querySelectorAll('.heart').forEach(h=>h.setAttribute('aria-pressed',s.has(h.dataset.heart)))}
document.addEventListener('click',e=>{const h=e.target.closest('.heart');if(!h)return;e.stopPropagation();const s=slSet(),id=h.dataset.heart,t=T.find(x=>x.id===id);
 if(s.has(id)){s.delete(id);toast('Removed from your shortlist')}else{s.add(id);h.classList.remove('pop');void h.offsetWidth;h.classList.add('pop');toast(`Saved: ${(t.name.split(':')[1]||t.name).trim()}`)}slSave(s)},true);
$('#slist').addEventListener('click',()=>{const s=[...slSet()].map(id=>T.find(t=>t.id===id)).filter(Boolean);
 dlg.innerHTML=`<div class="dbody"><button class="close" type="button" aria-label="Close" data-close>×</button><span class="eyebrow">Your shortlist</span><h2 id="dTitle">${s.length} trip${s.length===1?'':'s'} saved</h2><p class="lead">Saved on this phone. Send the list to us on WhatsApp and we'll suggest dates and a price for your families.</p>
 <div class="tbal">${s.map(t=>`<div class="tbi"><img src="${esc(thumb(t.photos[0].f))}" alt=""><div><b>${esc(t.name)}</b><span class="note">${dn(t,'/')} · from ${rupee(t.price)} · ages ${esc(t.ages)}</span></div><div class="acts"><button class="btn b-ghost" type="button" data-open="${esc(t.id)}">View plan</button><button class="btn b-ghost" type="button" data-unsave="${esc(t.id)}">Remove</button></div></div>`).join('')}</div>
 <div class="dact"><a class="btn b-wa" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent(`Hi ${BRAND}! We shortlisted these family trips:\n${s.map(t=>'• '+t.name+' ('+dn(t,'/')+')').join('\n')}\nPlease suggest dates and a price.`)}">Send shortlist on WhatsApp</a></div></div>`;
 showDlg()});
dlg.addEventListener('click',e=>{const u=e.target.closest('[data-unsave]');if(u){const s=slSet();s.delete(u.dataset.unsave);slSave(s);u.closest('.tbi').remove();if(!s.size)closeDlg()}});

/* dialog open/close with motion */
function showDlg(){if(!dlg.open)dlg.showModal();document.documentElement.classList.add('lock');const c=dlg.querySelector('.close');if(c)c.focus({preventScroll:true});dlg.scrollTop=0}
function closeDlg(){if(!dlg.open)return;if(RM){dlg.close();return}dlg.classList.add('closing');setTimeout(()=>{dlg.classList.remove('closing');dlg.close()},230)}
dlg.addEventListener('cancel',e=>{e.preventDefault();closeDlg()});
dlg.addEventListener('close',()=>{document.documentElement.classList.remove('lock');dlg.querySelectorAll('video').forEach(x=>x.pause())});
if(RM){const v=$('#heroVid');if(v){v.removeAttribute('autoplay');v.pause()}}
new MutationObserver(()=>{if(dlg.open)document.documentElement.classList.add('lock')}).observe(dlg,{attributes:true,attributeFilter:['open']});
/* swipe down to close the sheet on phones */
{let y0=null,dy=0;dlg.addEventListener('touchstart',e=>{if(dlg.scrollTop<=0&&e.target.closest('.gal,.dhead,.grab'))y0=e.touches[0].clientY;else y0=null},{passive:true});
 dlg.addEventListener('touchmove',e=>{if(y0==null)return;dy=Math.max(0,e.touches[0].clientY-y0);dlg.style.transform=`translateY(${dy}px)`},{passive:true});
 dlg.addEventListener('touchend',()=>{if(y0==null)return;dlg.style.transform='';if(dy>110)closeDlg();y0=null;dy=0})}

/* extra bits inside the trip sheet */
const PICK=[['Raj Nagar Extension','Raj+Nagar+Extension+Ghaziabad'],['Delhi','Akshardham+Metro+Station+Delhi'],['Noida','Botanical+Garden+Metro+Station+Noida']];
const _openTrip=openTrip;
openTrip=function(id){_openTrip(id);const t=T.find(x=>x.id===id);if(!t)return;
 const g=dlg.querySelector('.gal,.dhead');if(g)g.insertAdjacentHTML('afterbegin','<span class="grab" aria-hidden="true"></span>');
 const rail=dlg.querySelector('.rail');if(rail){const n=t.photos.length;const d=document.createElement('div');d.className='dots';d.setAttribute('aria-hidden','true');d.innerHTML='<i></i>'.repeat(n);rail.after(d);const sync=()=>{const i=Math.round(rail.scrollLeft/rail.clientWidth);d.querySelectorAll('i').forEach((x,j)=>x.classList.toggle('on',j===i))};rail.addEventListener('scroll',sync,{passive:true});sync()}
 const kids=[...dlg.querySelectorAll('.dbody > p')].find(p=>/Kids love/.test(p.textContent));
 if(kids)kids.insertAdjacentHTML('afterend',`<div><b>Pickup points</b><div class="pick">${PICK.map(p=>`<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${p[1]}">📍 ${p[0]}</a>`).join('')}</div><p class="note" style="margin-top:6px">Exact pickup spots are confirmed on WhatsApp before the trip.</p></div>`);
 const a=dlg.querySelector('.dact');if(a){const dep=DEP.find(d=>d[0]===id);a.insertAdjacentHTML('afterbegin',`<div class="dprice"><small>${dep?'Sat 19 Dec · seats open':'Dates to be announced'}</small><b>${rupee(t.price)}</b> <span class="note">/ adult</span></div>`);
  if(!dep)a.insertAdjacentHTML('beforeend',`<a class="btn b-ghost" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent(`Hi ${BRAND}! Please tell us when "${t.name}" dates are announced.`)}">🔔 Notify me</a>`)}
 const hb=document.createElement('button');hb.className='heart';hb.type='button';hb.dataset.heart=id;hb.setAttribute('aria-label','Save to shortlist');hb.innerHTML=HEART;hb.style.cssText='top:14px;right:72px;left:auto';const head=dlg.querySelector('.gal,.dhead');if(head)head.appendChild(hb);slUI();
 showDlg()};

/* hero countdown boarding pass */
function nextDepHtml(){const [id,d,bk]=DEP[0],t=T.find(x=>x.id===id),[y,mo,da]=d.split('-').map(Number),left=SEATS-bk;
 return `<div class="pass-top"><div class="pass-k"><span>Next departure</span><span>${left} of ${SEATS} seats open</span></div>
 <div class="route"><div><b>GZB</b><small>Ghaziabad</small></div><div class="rline"><svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="9" width="24" height="12" rx="3" fill="currentColor"/><path d="M27 12l3 4v5h-3z" fill="currentColor"/><circle cx="9" cy="22" r="3" fill="#16292b"/><circle cx="23" cy="22" r="3" fill="#16292b"/></svg></div><div class="r2"><b>BRJ</b><small>Barsana · Vrindavan</small></div></div></div>
 <div class="pass-mid"><div><small>Date</small><b>${WD(y,mo,da)} ${da} ${MON[mo-1]}</b></div><div><small>Pickup</small><b>4:00 AM</b></div><div><small>From</small><b>${rupee(t.price)}</b></div></div>
 <div class="cd" id="cd" aria-label="Time left until departure"><div><b data-u="d">0</b><small>days</small></div><div><b data-u="h">0</b><small>hrs</small></div><div><b data-u="m">0</b><small>min</small></div><div><b data-u="s">0</b><small>sec</small></div></div>
 <div class="pass-bot"><div class="seatsl"><b>${left} seats left</b> · hold free<div class="bar"><i style="--p:${Math.max(4,bk/SEATS*100)}%"></i></div></div><button type="button" class="btn b-mango b-sm" data-open="${esc(id)}">Day plan</button></div>`}
$('#nextDep').innerHTML=nextDepHtml();
{const target=new Date(DEP[0][1]+'T04:00:00+05:30').getTime();const cells=[...document.querySelectorAll('#cd [data-u]')];
 const tick=()=>{let s=Math.max(0,Math.floor((target-Date.now())/1000));const v={d:Math.floor(s/86400),h:Math.floor(s%86400/3600),m:Math.floor(s%3600/60),s:s%60};cells.forEach(c=>{const n=String(v[c.dataset.u]).padStart(2,'0');if(c.textContent!==n)c.textContent=n})};
 tick();setInterval(tick,1000);
 const rl=document.querySelector('.rline');if(rl)new ResizeObserver(()=>rl.style.setProperty('--w',rl.clientWidth+'px')).observe(rl)}

/* marquee */
{const P=['Jaisalmer','Amritsar','Sissu','Narkanda','Jibhi','Udaipur','Rishikesh','Harsil','Chopta','Mukteshwar','Barsana','Vrindavan'];const s=P.map(p=>`<span>${p}</span>`).join('');$('#marq').innerHTML=s+s}

/* hero film: background stays muted, the button opens the film with sound */
{const b=$('#snd');if(b){b.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>Watch our film';b.removeAttribute('aria-pressed');
 b.onclick=()=>{const v=$('#heroVid');if(v)v.pause();dlg.innerHTML='<div class="film"><button class="close" type="button" aria-label="Close film" data-close>×</button><video src="video/hero.mp4" poster="video/hero-poster.jpg" controls autoplay playsinline aria-label="Kahaani Trails film with voiceover"></video></div>';showDlg();const fv=dlg.querySelector('video');fv.muted=false;fv.play().catch(()=>{})};
 dlg.addEventListener('close',()=>{const v=$('#heroVid');if(v&&!RM)v.play().catch(()=>{})})}}
/* header: solid after hero, hide on scroll down, progress bar, active links */
{const h=$('#hdr'),pr=$('#prog');let last=scrollY,ticking=false;
 const upd=()=>{const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;pr.style.transform=`scaleX(${max>0?y/max:0})`;
  h.classList.toggle('solid',y>40);if(!h.classList.contains('menu'))h.classList.toggle('hide',y>innerHeight*.8&&y>last+4);if(y<last-4)h.classList.remove('hide');last=y;ticking=false};
 addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(upd)}},{passive:true});upd();
 const secs=['trips','upcoming','how','about','guides','faq','contact'].map(id=>document.getElementById(id));
 const links=[...document.querySelectorAll('.links a,.bbar a[href^="#"]')];
 const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.setAttribute('aria-current',a.getAttribute('href')==='#'+e.target.id))})},{rootMargin:'-45% 0px -50% 0px'});secs.forEach(s=>s&&io.observe(s));
}
/* full-screen menu */
{const b=$('#burger'),m=$('#mmenu'),h=$('#hdr');const set=o=>{b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu');m.classList.toggle('open',o);m.setAttribute('aria-hidden',!o);h.classList.toggle('menu',o);document.documentElement.classList.toggle('lock',o)};
 b.addEventListener('click',()=>set(!m.classList.contains('open')));m.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});addEventListener('resize',()=>{if(innerWidth>980)set(false)})}

/* filters panel */
{const mb=$('#moreF'),w=$('#toolsW');mb.addEventListener('click',()=>{const o=!w.classList.contains('open');w.classList.toggle('open',o);mb.setAttribute('aria-expanded',o)});
 const badge=()=>{const n=['#fLen','#fBud','#fSort'].filter(s=>$(s).value).length;const b=$('#fBadge');b.textContent=n;b.classList.toggle('on',n>0)};
 ['#fLen','#fBud','#fSort'].forEach(s=>$(s).addEventListener('change',badge));$('#clear').addEventListener('click',()=>setTimeout(badge))}

/* chat open locks scroll on phones (menu-safe) */
/* card tilt on desktop */
if(FINE&&!RM){$('#grid').addEventListener('pointermove',e=>{const c=e.target.closest('.trip');if(!c)return;const r=c.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.setProperty('--ry',(x*6).toFixed(2)+'deg');c.style.setProperty('--rx',(-y*6).toFixed(2)+'deg')});
 $('#grid').addEventListener('pointerout',e=>{const c=e.target.closest('.trip');if(c&&!c.contains(e.relatedTarget)){c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')}})}

slUI();

/* ================= v4: motion (GSAP) ================= */
var ANIM_READY=false;
function animateCards(){if(!G||!ANIM_READY)return;G.fromTo('#grid .trip,#grid .closehead',{opacity:0,y:28,scale:.97},{opacity:1,y:0,scale:1,duration:.6,ease:'power3.out',stagger:.06,overwrite:true,clearProps:'transform,opacity'})}
if(G&&window.ScrollTrigger){
 const ST=ScrollTrigger;G.registerPlugin(ST);if(window.SplitText)G.registerPlugin(SplitText);
 /* hero intro */
 const tl=G.timeline({defaults:{ease:'power3.out'}});
 tl.from('.hero-media',{scale:1.18,duration:2.4,ease:'power2.out'},0);
 const h1=document.querySelector('.hero h1');
 if(window.SplitText&&h1){const sp=SplitText.create(h1,{type:'words',mask:'words'});tl.from(sp.words,{yPercent:110,duration:1,stagger:.06},.2)}
 tl.fromTo('.hero [data-h]',{opacity:0,y:24},{opacity:1,y:0,duration:.9,stagger:.12},.55);
 tl.from('.pass',{x:40,rotate:2,duration:1.1},.7);
 tl.from('.pass .bar i',{scaleX:0,duration:1.2,ease:'power2.out'},1.2);
 /* hero parallax out */
 G.to('.hero-media',{yPercent:18,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
 G.to('.hero .wrap',{yPercent:-14,opacity:.2,ease:'none',scrollTrigger:{trigger:'.hero',start:'center center',end:'bottom top',scrub:true}});
 /* section headings: word mask reveal */
 document.fonts.ready.then(()=>{
  document.querySelectorAll('main h2[data-split]').forEach(h=>{if(!window.SplitText)return;const sp=SplitText.create(h,{type:'words',mask:'words'});G.from(sp.words,{yPercent:105,duration:.9,ease:'power3.out',stagger:.05,scrollTrigger:{trigger:h,start:'top 88%',end:'top 40%',toggleActions:'play none none none'}})});
  ST.refresh()});
 /* generic reveal */
 G.set('[data-r]',{opacity:0});
 ST.batch('[data-r]',{start:'top 90%',once:true,onEnter:b=>G.fromTo(b,{opacity:0,y:30},{opacity:1,y:0,duration:.8,ease:'power3.out',stagger:.08,overwrite:true})});
 /* mood circles */
 G.from('#moods .mood',{opacity:0,scale:.6,y:20,duration:.7,ease:'power3.out',stagger:.06,scrollTrigger:{trigger:'#moods',start:'top 88%',end:'bottom 20%',toggleActions:'play none none none'}});
 /* first card reveal */
 G.set('#grid .trip,#tba .tbi',{opacity:0});
 ST.batch('#grid .trip',{start:'top 92%',once:true,onEnter:b=>G.fromTo(b,{opacity:0,y:40,scale:.96},{opacity:1,y:0,scale:1,duration:.8,ease:'power3.out',stagger:.08,clearProps:'transform'})});
 /* counters */
 document.querySelectorAll('[data-count]').forEach(el=>{const n=+el.dataset.count;if(!n)return;const o={v:0};G.to(o,{v:n,duration:1.6,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 90%',end:'bottom 10%',toggleActions:'play none none none'},onUpdate:()=>el.textContent=Math.round(o.v)})});
 /* journey: road fills, van drives, steps light up */
 const j=$('#journey');
 G.fromTo('#roadFill',{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:j,start:'top 60%',end:'bottom 60%',scrub:.6}});
 G.fromTo('#vanbug',{y:0},{y:()=>j.offsetHeight-44,ease:'none',scrollTrigger:{trigger:j,start:'top 60%',end:'bottom 60%',scrub:.6,invalidateOnRefresh:true}});
 document.querySelectorAll('.step').forEach((s,i)=>{const fromX=innerWidth>760?(i%2?60:-60):40;G.from(s.querySelector('.card'),{opacity:0,x:fromX,duration:.9,ease:'power3.out',scrollTrigger:{trigger:s,start:'top 78%',end:'bottom 20%',toggleActions:'play none none none',onEnter:()=>s.classList.add('lit'),onLeaveBack:()=>s.classList.remove('lit')}})});
 /* van seats pop */
 G.from('#vanArt rect.seat',{scale:0,opacity:0,duration:.5,ease:'back.out(2)',stagger:{each:.03,from:'start'},scrollTrigger:{trigger:'#vanArt',start:'top 85%',end:'bottom 20%',toggleActions:'play none none none'}});
 /* departure ticket */
 G.from('#deps .bar i',{scaleX:0,duration:1.4,ease:'power2.out',scrollTrigger:{trigger:'#deps',start:'top 80%',end:'bottom 20%',toggleActions:'play none none none'}});
 G.from('#deps .tl3 li',{opacity:0,x:-16,duration:.5,stagger:.08,ease:'power2.out',scrollTrigger:{trigger:'#deps',start:'top 75%',end:'bottom 20%',toggleActions:'play none none none'}});
 ST.batch('#tba .tbi',{start:'top 92%',once:true,onEnter:b=>G.fromTo(b,{opacity:0,y:24},{opacity:1,y:0,duration:.6,ease:'power3.out',stagger:.05})});
 /* mosaic parallax columns */
 G.matchMedia().add('(min-width: 600px)',()=>{document.querySelectorAll('#wall .col').forEach((c,i)=>G.fromTo(c,{y:i===1?-40:40},{y:i===1?-260:-140,ease:'none',scrollTrigger:{trigger:'#wall',start:'top bottom',end:'bottom top',scrub:true}}))});
 /* footer wordmark */
 G.from('.bigmark',{yPercent:40,opacity:0,ease:'none',scrollTrigger:{trigger:'footer',start:'top bottom',end:'bottom bottom',scrub:true}});
 addEventListener('load',()=>ST.refresh());
 ANIM_READY=true;
 document.documentElement.classList.remove('m');
}else{document.documentElement.classList.remove('m')}

/* Flip-animated filtering */
function render(){const flip=G&&window.Flip&&ANIM_READY;let st=null;
 if(flip){G.registerPlugin(Flip);st=Flip.getState('#grid .trip')}
 _render();slUI();
 if(st){Flip.from(st,{targets:'#grid .trip',duration:.6,ease:'power3.inOut',absolute:true,scale:true,simple:true,
  onEnter:els=>G.fromTo(els,{opacity:0,scale:.9},{opacity:1,scale:1,duration:.5,delay:.15,ease:'power3.out'}),
  onLeave:els=>G.to(els,{opacity:0,scale:.9,duration:.3})});G.fromTo('#grid .closehead',{opacity:0},{opacity:1,duration:.5,delay:.2})}}
if(location.hash.startsWith('#trip-'))openTrip(location.hash.slice(6));
