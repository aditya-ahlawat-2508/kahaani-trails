import json,re,sys
src=open('template-v3.html').read()
css=open('style.css').read();body=open('body.html').read();extra=open('extra.js').read();helpers=open('helpers.js').read()
head_end=src.index('<style>');style_end=src.index('</style>')+len('</style>')
sc0=src.index('<script>');sc1=src.rindex('</script>')
script=src[sc0+len('<script>'):sc1]
def rep(a,b,cnt=1):
    global script
    n=script.count(a)
    assert n==cnt,(a[:60],n)
    script=script.replace(a,b)
# move DEP + WD earlier
a=script.index("const SEATS=20;");b=script.index('\n',script.index("const WD=",a))
depblock=script[a:b+1];script=script[:a]+script[b+1:]
helpers=depblock+helpers
# card + render
i=script.index('function card(t,warn){');j=script.index('function render(){')
NEWCARD=helpers+r'''function card(t,warn){const dep=DEP.find(d=>d[0]===t.id);const ph=t.photos;
 return `<article class="trip" data-flip-id="${esc(t.id)}" id="card-${esc(t.id)}"><div class="ph">${ph.length?`<img src="${esc(thumb(ph[0].f))}" alt="${esc(ph[0].cap)}" loading="lazy" decoding="async">${ph[1]&&FINE_?`<img class="alt" src="${esc(thumb(ph[1].f))}" alt="" loading="lazy" decoding="async">`:''}`:scene(t.mood,480,600,{seed:t.days})}</div>
 <div class="top">${dep?`<span class="tag live"><span class="dot"></span>${(()=>{const [y,mo,da]=dep[1].split('-').map(Number);return WD(y,mo,da)+' '+da+' '+MON[mo-1]})()} · seats open</span>`:`<span class="tag">Dates soon</span>`}<span class="tag">${esc(t.level)}</span></div>
 <button class="heart" type="button" data-heart="${esc(t.id)}" aria-pressed="false" aria-label="Save ${esc(t.name)} to shortlist">${HEART}</button>
 <div class="info"><p class="reg">${esc(t.region)} · ${dn(t)}</p><h3><button type="button" data-open="${esc(t.id)}">${esc(t.name)}</button></h3><p class="tl2">${esc(t.tagline)}</p>
 ${warn?`<p class="warn">Close match${warn.length?': '+esc(warn.join('; ')):''}</p>`:''}<div class="facts"><span>Ages ${esc(t.ages)}</span><span>Max drive ${esc(t.maxDrive)}</span></div>
 <div class="foot"><div class="price"><small>From / adult</small><b>${rupee(t.price)}</b></div><span class="go" aria-hidden="true">${ARR}</span></div></div></article>`}
var FINE_=matchMedia('(hover:hover) and (pointer:fine)').matches;
'''
script=script[:i]+NEWCARD+'function _render(){'+script[j+len('function render(){'):]
# moods
i=script.index("$('#moods').innerHTML=");j=script.index('\n',i)
MP={'snow':'manali-sissu-1','mountains':'jibhi-1','desert':'jodhpur-jaisalmer-3','heritage':'udaipur-chittorgarh-2','spiritual':'vrindavan-barsana-1','lakes':'nainital-mukteshwar-1','adventure':'rishikesh-mussoorie-chakrata-1'}
script=script[:i]+"const MPH="+json.dumps(MP)+";$('#moods').innerHTML=moodKeys.map(k=>`<button class=\"mood\" type=\"button\" data-m=\"${k}\" aria-pressed=\"false\"><span class=\"ring\"><img src=\"images/t/${MPH[k]}.webp\" alt=\"\" loading=\"lazy\" decoding=\"async\"></span><span><b>${esc(MOODS[k][0])}</b><small>${esc(MOODS[k][1])}</small></span></button>`).join('');"+script[j:]
# steps
rep("""$('#steps').innerHTML=STEPS.map(s=>`<div class="step">${ic(s[2],'#ffffff')}<h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('');""",
"""$('#steps').innerHTML=STEPS.map((s,i)=>`<li class="step"><span class="num">${i+1}</span><div class="card"><span class="ic"><svg viewBox="0 0 44 44" aria-hidden="true">${s[2]}</svg></span><h3>${s[0]}</h3><p>${s[1]}</p></div></li>`).join('');""")
# van seats class
rep("""s+=`<rect x="${x}" y="${p[0]+(j==2?0:0)}" width="32" height="32" rx="8" fill="${c}"/>`""","""s+=`<rect class="seat" x="${x}" y="${p[0]+(j==2?0:0)}" width="32" height="32" rx="8" fill="${c}"/>`""")
# deps
i=script.index("$('#deps').innerHTML=");j=script.index("$('#tba').innerHTML=")
DEPS=r"""$('#deps').innerHTML=DEP.map(([id,d,bk])=>{const t=T.find(x=>x.id===id);const [y,mo,da]=d.split('-').map(Number);const left=SEATS-bk;const p=t.photos[0];
 return `<article class="ticket"><div class="tphoto"><img src="${esc(thumb(p.f))}" alt="${esc(p.cap)}" loading="lazy"><span class="tag live"><span class="dot"></span>Booking open</span></div><div class="tbody"><div><span class="eyebrow" style="margin:0">${WD(y,mo,da)} ${da} ${MON[mo-1]} ${y} · ${dn(t,'/')}</span><h3>${esc(t.name)}</h3><span class="note">${esc(t.region)} · ${rupee(t.price)} per adult · AC Tempo Traveller</span></div>
 <ol class="tl3"><li><time>4:00 AM</time><i></i><span>Pickup from Raj Nagar Extension, Delhi and Noida</span></li><li><time>7:00 AM</time><i></i><span>Barsana: Radha Rani temple by ropeway, breakfast</span></li><li><time>12:00 PM</time><i></i><span>Vrindavan temples, lunch, Yamuna boat at Keshi Ghat</span></li><li><time>7:00 PM</time><i></i><span>Prem Mandir lights and fountain show</span></li><li><time>~1:00 AM</time><i></i><span>Back home</span></li></ol>
 <div><div style="display:flex;justify-content:space-between;font-size:15px">${left?(left<=5?`<b style="color:#b4471f">Only ${left} seat${left>1?'s':''} left</b>`:`<b>${left} of ${SEATS} seats left</b>`):'<b>Full</b>'}<span class="note">Hold free, confirm in 7 days</span></div><div class="bar"><i style="--p:${Math.max(4,bk/SEATS*100)}%"></i></div></div>
 <div class="ctas"><button class="btn ${left?'b-mango':'b-ghost'}" type="button" data-open="${esc(id)}">${left?'See plan & hold seats':'Join waitlist'}</button><a class="btn b-ghost" href="https://wa.me/${WA}?text=${encodeURIComponent(`Hi ${BRAND}! We'd like to hold seats on the ${t.name} on ${WD(y,mo,da)} ${da} ${MON[mo-1]}.`)}" target="_blank" rel="noopener">WhatsApp to hold</a></div></div></article>`}).join('');
"""
script=script[:i]+DEPS+script[j:]
# tba list removed in v5
i=script.index("$('#tba').innerHTML=");j=script.index('\n',i);script=script[:i]+script[j:]
# old nextDep line -> remove
i=script.index("{const [id,d]=DEP[0]");j=script.index('\n',i);script=script[:i]+script[j:]
# wall -> mosaic
i=script.index("$('#wall').innerHTML=");j=script.index('\n',i)
WALL=r"""{const W=['jodhpur-jaisalmer-3','manali-sissu-1','udaipur-chittorgarh-1','vrindavan-barsana-6','jibhi-2','shimla-narkanda-2','nainital-mukteshwar-1','tehri-gangotri-2','amritsar-1','badrinath-chopta-4','rishikesh-mussoorie-chakrata-2','jodhpur-jaisalmer-5'];$('#wall').innerHTML=[0,1,2].map(c=>`<div class="col">${W.filter((_,i)=>i%3===c).map(f=>`<img src="images/t/${f}.webp" alt="" loading="lazy" decoding="async">`).join('')}</div>`).join('')}"""
script=script[:i]+WALL+script[j:]
# burger block -> removed (new in extra)
i=script.index("{const b=$('#burger')");j=script.index('\n',i);script=script[:i]+script[j:]

# ---- v5 trims ----
def drop_line(start):
    global script
    i=script.index(start);j=script.index('\n',i);script=script[:i]+script[j+1:]
drop_line("$('#fMood').insertAdjacentHTML")
rep("$('#fMonth').insertAdjacentHTML('beforeend',mOpts);","")
drop_line("document.querySelector('.agestrip')")
drop_line("[['#fLen','len'],['#fBud','bud'],['#fSort','sort']]")
drop_line("$('#finder').addEventListener('submit'")
i=script.index("function setF(k,v){");j=script.index('\n',i);script=script[:i]+"function setF(k,v){F[k]=v;render()}"+script[j:]
i=script.index("$('#clear').addEventListener('click'");j=script.index('\n',i);script=script[:i]+"$('#clear').addEventListener('click',()=>setF('mood',''));"+script[j:]
i=script.index("(()=>{const rows=");j=script.index("})();",i)+len("})();");script=script[:i]+script[j:]
rep(" ${readyHtml(t)}\n","")
i=script.index("$('#count').textContent=");j=script.index(";\n",i)
script=script[:i]+"$('#count').textContent=F.mood?`${list.length} of ${T.length} trips · ${MOODS[F.mood][0]}`:`All ${T.length} trips`;$('#clear').hidden=!F.mood"+script[j:]
i=script.index(" const msg=`Hi ${BRAND}! I'd like to plan a family trip.");j=script.index("`;",i)+2
script=script[:i]+r""" const msg=`Hi ${BRAND}! I'd like to plan a family trip.\nName: ${v('#eName')}\nPhone: ${v('#ePhone')}\nTrip: ${t?t.name:'Please suggest one'}\nMonth: ${v('#eMonth')?MON[+v('#eMonth')-1]:'Flexible'}\nPickup: ${v('#ePick')}\nAdults: ${v('#eAdults')}\nChildren's ages: ${v('#eKids')||'-'}\nNotes: ${v('#eNote')||'-'}`;"""+script[j:]
# dialog close
script=script.replace('dlg.close()','closeDlg()')
rep("dlg.showModal();dlg.querySelector('.close').focus();","")
# insert extra before final closing brace
k=script.rstrip().rindex('}')
script=script[:k]+extra+'\n'+script[k:]
# data
script=script.replace('/*DATA*/',open('trips2.json').read().strip()).replace('/*PHOTOS*/',open('photos.json').read().strip()).replace('/*DETAIL*/',open('detail.json').read().strip())
head=src[:head_end]
head=head.replace('family=Baloo+2:wght@500;600;700;800&family=Mukta:wght@400;500;600;700','family=Baloo+2:wght@500;600;700;800&family=Fraunces:ital,opsz,wght@1,9..144,600&family=Mukta:wght@400;500;600;700')
head=head.replace('<meta name="viewport"','<meta name="theme-color" content="#071e21">\n<meta name="viewport"')
gate="<script>if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('m');setTimeout(()=>document.documentElement.classList.remove('m'),3500)</script>\n"
out=head+gate+'<style>\n'+css+'</style>\n</head>\n<body>\n'+body+'\n<script src="vendor/gsap.min.js"></script>\n<script src="vendor/ScrollTrigger.min.js"></script>\n<script src="vendor/SplitText.min.js"></script>\n<script src="vendor/Flip.min.js"></script>\n<script>'+script+'</script>\n</body>\n</html>\n'
open('../index.html','w').write(out)
import os,re as _re
os.makedirs('/home/user/preview',exist_ok=True)
pv=out
for f in ['gsap','ScrollTrigger','SplitText','Flip']:
    pv=pv.replace(f'<script src="vendor/{f}.min.js"></script>',f'<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/{f}.min.js"></script>')
pv=_re.sub(r'"images/([a-z0-9-]+)\.jpg"',r'"images/t/\1.webp"',pv)
open('/home/user/preview/index.html','w').write(pv)
print('ok',len(out))
