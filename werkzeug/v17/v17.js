/* ===== Version 17: Übungsaufgaben je Thema, Prüfungsaufgaben am Thema, „Lösung erklärt“-Videos, übersichtliches Nachschlagen =====
 Daten: UEB (Übungsaufgaben), CASEM (Prüfungsaufgabe → Thema), VID (Titel der Prüfungsaufgabe → Szenen), NS17 (Thema → Kacheln und Gliederung).
 Fortschritt der Übungsaufgaben: localStorage meisterlabor-ueb {id:{ok,n,d}}. Videos nutzen die Zeichenhelfer der Erklärvideos (T, RC, OP, POP, OK, NO, PER, DOC, ENV, FORM, ez, ph). */
const UEB=[],CASEM={},VID={},NS17={};
const UBK='meisterlabor-ueb';
const ubG=()=>lsG(UBK),ubS=o=>lsS(UBK,o);
function ubMark(u,ok){const o=ubG(),e=o[u.id]||{};e.n=(e.n||0)+1;if(ok!=null)e.ok=ok?1:0;e.d=today();o[u.id]=e;ubS(o);const mi=u.m;if(ok!=null&&D[u.f]&&D[u.f].modules[mi])rec(u.f,mi,!!ok)}
const caseM=c=>c.m!=null?c.m:CASEM[c.t];
const U17ART={e:'Entscheiden',b:'Bestimmen',t:'Formulieren'};

/* ---------- Eine Übungsaufgabe zeichnen ---------- */
function ubCard(u,onOk){const w=document.createElement('div');w.className='q u17';const st=ubG()[u.id];
 w.innerHTML='<div class="u17k"><span class="tag u17a">'+U17ART[u.art]+'</span>'+(st?'<span class="u17s" title="schon bearbeitet">✓ bearbeitet</span>':'')+'</div><p class="u17t">'+esc(u.t)+'</p>'+(u.txt?'<p class="u17x">'+esc(u.txt)+'</p>':'');
 if(u.art==='e'){let n=0,r=0;const items=u.it.map((it,i)=>{const d=el('<p class="u17i"><b>'+String.fromCharCode(97+i)+')</b> '+esc(it[0])+'</p><div class="u17o"></div><div class="fb" aria-live="polite"></div>','u17e');
   const o=d.querySelector('.u17o'),fb=d.querySelector('.fb');(it[3]||u.opts).forEach((t,j)=>{const b=document.createElement('button');b.type='button';b.className='opt u17b';b.textContent=t;
    b.onclick=()=>{if(d.dataset.done)return;d.dataset.done=1;const ok=j===it[1];o.querySelectorAll('button').forEach((x,k)=>{x.disabled=true;if(k===it[1])x.classList.add('ok');else if(x===b)x.classList.add('bad')});
     fb.innerHTML=(ok?'<b class="r">✓ Richtig.</b> ':'<b class="w">Nicht ganz.</b> ')+esc(it[2]);n++;if(ok)r++;if(n===u.it.length){ubMark(u,r===n);sum.hidden=false;sum.textContent=r+' von '+n+' richtig.';if(r===n&&onOk)onOk()}};o.append(b)});return d});
  items.forEach(d=>w.append(d));const sum=el('','u17sum');sum.hidden=true;w.append(sum)}
 if(u.art==='b'){let n=0,r=0;(u.fr||[]).forEach((q,i)=>{const d=el('<p class="u17i"><b>'+String.fromCharCode(97+i)+')</b> '+esc(q[0])+'</p><div class="u17o"></div><div class="fb" aria-live="polite"></div>','u17e');
   const o=d.querySelector('.u17o'),fb=d.querySelector('.fb');q[1].forEach((t,j)=>{const b=document.createElement('button');b.type='button';b.className='opt u17b';b.textContent=t;
    b.onclick=()=>{if(d.dataset.done)return;d.dataset.done=1;const ok=j===q[2];o.querySelectorAll('button').forEach((x,k)=>{x.disabled=true;if(k===q[2])x.classList.add('ok');else if(x===b)x.classList.add('bad')});
     fb.innerHTML=ok?'<b class="r">✓ Richtig.</b>':'<b class="w">Nicht ganz.</b> Richtig ist: '+esc(q[1][q[2]])+'.';n++;if(ok)r++;if(n===u.fr.length){ubMark(u,r===n);if(r===n&&onOk)onOk()}};o.append(b)});w.append(d)});
  w.append(stepBox(u.st))}
 if(u.art==='t'){const ta=document.createElement('textarea');ta.setAttribute('aria-label','Deine Antwort');ta.placeholder='Deine Antwort in Stichworten';w.append(ta);
  const bt=el('<button type="button" class="btn sec">Erwartungshorizont zeigen</button>','row'),bx=el('<p class="u17h">Hake ab, was Du genannt hast:</p>'+u.eh.map((x,i)=>'<label class="u17c"><input type="checkbox" data-i="'+i+'"> <span>'+esc(x)+'</span></label>').join('')+'<div class="fb" aria-live="polite"></div>','u17eh');bx.hidden=true;
  bt.firstChild.onclick=()=>{bx.hidden=false;bt.remove()};
  bx.addEventListener('change',()=>{const c=bx.querySelectorAll('input:checked').length,N=u.eh.length;bx.querySelector('.fb').textContent=c+' von '+N+' Punkten genannt.'+(c===N?' Sehr gut.':'');ubMark(u,c>=Math.ceil(N*.75));if(c>=Math.ceil(N*.75)&&onOk)onOk()});
  w.append(bt,bx)}
 return w}
/* Lösung Schritt für Schritt: aufdecken, vorlesen */
function stepBox(st){const d=document.createElement('details');d.className='u17st';d.innerHTML='<summary>Lösung Schritt für Schritt</summary><ol class="u17ol">'+st.map((s,i)=>'<li'+(i?' hidden':'')+'>'+s+'</li>').join('')+'</ol>';
 const nx=el('<button type="button" class="btn sec">Nächster Schritt</button><button type="button" class="btn sec">Alle zeigen</button>','row u17nx'),L=[...d.querySelectorAll('li')];
 const upd=()=>{if(!L.some(l=>l.hidden))nx.remove()};nx.children[0].onclick=()=>{const h=L.find(l=>l.hidden);if(h)h.hidden=false;upd()};nx.children[1].onclick=()=>{L.forEach(l=>l.hidden=false);upd()};
 d.append(nx);{const rb=KI.readBtn(st.map(s=>s.replace(/<[^>]+>/g,'')).join(' '),'w');if(rb)d.append(rb)}return d}

/* ---------- Themenseite: Übungs- und Prüfungsaufgaben im Bereich „Üben“ ---------- */
function ub17Topic(f,m,key){const ub=$('#ueb');if(!ub)return;const body=ub.querySelector('.uebb')||ub,U=UEB.filter(u=>u.f===f&&u.m===m),P=CASES.map((c,i)=>[c,i]).filter(x=>x[0].f===f&&caseM(x[0])===m);
 if(!U.length&&!P.length)return;const box=el('','u17w');
 if(U.length){box.append(el('<h2 class="u17h2">🧩 Übungsaufgaben</h2><p class="sub">Wende das Thema auf Situationen aus dem Betrieb an.</p>',''));U.forEach(u=>box.append(ubCard(u,()=>{try{rfMark(key,'u')}catch(e){}})))}
 if(P.length){const X=paD();box.append(el('<h2 class="u17h2">📝 Prüfungsaufgaben zum Thema</h2><p class="sub">Wie in der schriftlichen Prüfung, mit Erwartungshorizont'+(P.some(x=>VID[x[0].t])?' und Lösungsvideo':'')+'.</p>',''));
  const l=el('','u17pl');P.forEach(([c,i])=>{const s=paSt(X,c.t),b=document.createElement('button');b.type='button';b.className='chip u17p';b.innerHTML='<span class="exi ex'+s+'">'+['○','✎','✓'][s]+'</span> '+esc(c.t)+(VID[c.t]?' <span aria-label="mit Video">🎬</span>':'');b.onclick=()=>{fIdx=i;go('fall');scrollTo(0,0);try{history.replaceState(history.state,'','#pruefungsaufgaben/'+(i+1))}catch(e){}};l.append(b)});box.append(l)}
 const ut=body.querySelector('.ubt');if(ut)body.insertBefore(box,ut);else body.append(box);
 const z=ub.querySelector('.uebz');if(z){const nq=D[f].modules[m].mcq.length,nc=C.filter(x=>x.f===f&&x.m===m).length;
  z.textContent=nq+' Check-Fragen'+(nc?' · '+nc+' Rechenaufgabe'+(nc>1?'n':''):'')+(U.length?' · '+U.length+' Übungsaufgaben':'')+(P.length?' · '+P.length+' Prüfungsaufgabe'+(P.length>1?'n':''):'')}}

/* ---------- Nachschlagen übersichtlicher: Kacheln „Auf einen Blick“, Gliederung, Stichwort fett, Paragrafen als Marke ---------- */
const NSPAR=/\s*\(((?:§|§§|Art\.)\s[^()]{1,42})\)/g;
function ns17li(t){let s=esc(t),par=[];s=s.replace(NSPAR,(a,b)=>{par.push(b);return''});
 const i=s.indexOf(': ');if(i>0&&i<46&&!/[.;]/.test(s.slice(0,i)))s='<b>'+s.slice(0,i)+':</b>'+s.slice(i+1);
 return '<li>'+s+par.map(p=>' <span class="n17p">'+p+'</span>').join('')+'</li>'}
function ns17(mod){const wb=document.querySelector('.nsl .wib');if(!wb)return;const rb=wb.querySelector('button'),S=NS17[mod.t],P=mod.pts;
 const ul=a=>'<ul>'+a.map(ns17li).join('')+'</ul>',isF=x=>!mod.fo&&x.includes('=');let h='';
 if(S&&S.grp){const used=new Set();S.grp.forEach(g=>{g[1].forEach(i=>used.add(i));const L=g[1].map(i=>P[i]).filter(x=>x&&!isF(x));if(L.length)h+='<div class="n17g">'+esc(g[0])+'</div>'+ul(L)});
  const rest=P.filter((x,i)=>!used.has(i)&&!isF(x));if(rest.length)h+='<div class="n17g">Weiteres</div>'+ul(rest)}
 else h=ul(wb.querySelector('ul')?[...wb.querySelectorAll('li')].map(l=>l.textContent):P);
 wb.innerHTML=h;wb.classList.add('n17');if(rb)wb.append(rb);
 if(S&&S.blk){const ns=document.querySelector('.nsl');const b=el('<h3 class="n17h">⚡ Auf einen Blick</h3><div class="n17t">'+S.blk.map(x=>'<div><b>'+esc(x[0])+'</b><span>'+esc(x[1])+'</span></div>').join('')+'</div>','n17b');ns.querySelector('h2').after(b)}}

/* ---------- Abspieler „Lösung erklärt“ (wie Kurz erklärt, mit Pause zum Mitrechnen) ---------- */
const XSAY=t=>String(t).replace(/§§/g,'Paragrafen').replace(/§/g,'Paragraf').replace(/Abs\./g,'Absatz').replace(/Nr\./g,'Nummer').replace(/Art\./g,'Artikel').replace(/z\. B\./g,'zum Beispiel').replace(/ggf\./g,'gegebenenfalls').replace(/bzw\./g,'beziehungsweise').replace(/d\. h\./g,'das heißt').replace(/u\. a\./g,'unter anderem')
 .replace(/\bKSchG\b/g,'Kündigungsschutzgesetz').replace(/\bBetrVG\b/g,'Betriebsverfassungsgesetz').replace(/\bTzBfG\b/g,'Teilzeit- und Befristungsgesetz').replace(/\bArbZG\b/g,'Arbeitszeitgesetz').replace(/\bJArbSchG\b/g,'Jugendarbeitsschutzgesetz').replace(/\bMuSchG\b/g,'Mutterschutzgesetz').replace(/\bBUrlG\b/g,'Bundesurlaubsgesetz').replace(/\bEFZG\b/g,'Entgeltfortzahlungsgesetz').replace(/\bArbSchG\b/g,'Arbeitsschutzgesetz').replace(/\bProdHaftG\b/g,'Produkthaftungsgesetz').replace(/\bBBiG\b/g,'Berufsbildungsgesetz').replace(/\bGewO\b/g,'Gewerbeordnung').replace(/\bKrWG\b/g,'Kreislaufwirtschaftsgesetz').replace(/\bBDSG\b/g,'Bundesdatenschutzgesetz').replace(/\bSGB\b/g,'Sozialgesetzbuch').replace(/\bArbGG\b/g,'Arbeitsgerichtsgesetz')
 .replace(/\b(BGB|HGB|AGG|DSGVO|GmbH|BAB|PSA|TOP|EMAS|ISO)\b/g,m=>m.split('').join(' ')).replace(/→/g,',').replace(/ · /g,' mal ').replace(/ × /g,' mal ').replace(/ ÷ /g,' geteilt durch ').replace(/ \/ /g,' durch ').replace(/ − /g,' minus ').replace(/ = /g,' gleich ').replace(/€/g,'Euro').replace(/%/g,'Prozent').replace(/\{([^|}]*)\|([^}]*)\}/g,'$1 durch $2');
const xvD=t=>Math.max(7,Math.min(13,Math.round(String(t).split(/\s+/).length/2.7+2.5)));
/* Szene: st Schritt (0, 1 …; 99 = Merke, -1 = Aufgabe), Untertitel t, Zeichenfunktion f(k,t), pz = Pause vor dem Ergebnis (Anteil der Szene) */
const XS=(st,t,f,o={})=>({st,t,s:XSAY(t),f,d:(o.d||xvD(t))+(o.plus||0),pz:o.pz,pt:o.pt,nn:o.nn||(st<0?'Aufgabe':st===99?'Merke':'Schritt '+(st+1))});
let xvP=null;
function xvShow(w,t,S){if(xvP)xvP.stop();xvP=null;w.innerHTML='';const tot=S.reduce((a,x)=>a+x.d,0),mm=s=>Math.floor(s/60)+':'+String(Math.round(s%60)).padStart(2,'0');
 const b=document.createElement('button');b.type='button';b.className='einb xvb';b.innerHTML='<span class="einpl" aria-hidden="true">▶</span><span aria-hidden="true">🎬</span> Ganze Lösung als Video <span class="einz">'+mm(tot)+' min</span>';w.append(b);
 b.onclick=()=>{b.remove();xvP=xvPlay(w,t,S)}}
function xvPlay(w,name,S){const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,SPK=typeof speechSynthesis!=='undefined'&&typeof SpeechSynthesisUtterance!=='undefined';
 const p=document.createElement('div');p.className='panel einp xvp';
 p.innerHTML=`<div class="einh xvh"><b class="xvt"><span aria-hidden="true">🎬</span> Lösung erklärt</b><span class="xvs"><span class="xvn"></span><span class="xvc"></span></span><button type="button" class="einx" aria-label="Video schließen">✕</button></div><svg class="einsv" viewBox="0 0 480 270" role="img" aria-label="Lösungsvideo zu ${esc(name)}"></svg><div class="einbar">${S.map(()=>'<i><b></b></i>').join('')}</div><p class="einc" aria-live="polite"></p><div class="einctl"><button type="button" data-a="v" aria-label="Zurück">⏮</button><button type="button" class="einpp" data-a="p">⏸ Pause</button><button type="button" data-a="w" aria-label="Weiter">⏭</button>${SPK?'<button type="button" data-a="s" aria-pressed="false">🔇 Ton aus</button>':''}</div>`;
 w.append(p);const sv=p.querySelector('.einsv'),cap=p.querySelector('.einc'),nn=p.querySelector('.xvn'),cn=p.querySelector('.xvc'),seg=[...p.querySelectorAll('.einbar b')],pp=p.querySelector('[data-a=p]');
 let i=0,el=0,run=!RM,snd=false,last=0,raf=0,end=false,wait=false,pass=false;
 const hush=()=>{if(SPK)try{speechSynthesis.cancel()}catch(e){}};
 const speak=s=>{try{const u=new SpeechSynthesisUtterance(s);u.lang='de-DE';const v=speechSynthesis.getVoices().find(x=>/^de/i.test(x.lang));if(v)u.voice=v;u.rate=.95;speechSynthesis.speak(u)}catch(e){}};
 const say=()=>{hush();if(snd)speak(S[i].s||S[i].t)};
 const btn=()=>{pp.textContent=end?'↻ Nochmal':run?'⏸ Pause':'▶ Weiter'};
 const BAN='<g class="xvban"><rect x="96" y="226" width="288" height="34" rx="17" fill="var(--acc)"/><text x="240" y="249" text-anchor="middle" class="einw" style="font-size:16px">✏️ Rechne selbst, dann ▶ Weiter</text></g>';
 const draw=()=>{const k=RM?1:Math.min(1,el/S[i].d);sv.innerHTML=S[i].f(k,performance.now()/1000)+(wait?BAN.replace('Rechne selbst',S[i].pt||'Rechne selbst'):'');seg.forEach((s,j)=>s.style.width=(j<i?100:j>i?0:k*100)+'%')};
 const to=j=>{i=Math.max(0,Math.min(S.length-1,j));el=0;end=false;wait=false;pass=false;cap.textContent=S[i].t;nn.textContent=S[i].nn+' ·';cn.textContent=(i+1)+' / '+S.length;say();btn();draw()};
 const tick=ts=>{raf=0;if(!p.isConnected)return;if(!p.offsetParent){run=false;hush();btn();return}
  const dt=last?Math.min(.1,(ts-last)/1000):0;last=ts;
  if(run){const pz=S[i].pz;if(pz!=null&&!pass&&!RM&&el+dt>=pz*S[i].d){if(!(snd&&SPK&&speechSynthesis.speaking)){el=pz*S[i].d;run=false;wait=true;pass=true;if(snd)speak((S[i].pt||'Rechne selbst')+', dann tippe auf Weiter.')}}
   else{el+=dt;if(el>=S[i].d&&!(snd&&SPK&&speechSynthesis.speaking)){if(i<S.length-1)to(i+1);else{el=S[i].d;run=false;end=true}}}btn()}
  draw();if(run||!RM)loop()};
 const loop=()=>{if(!raf){raf=requestAnimationFrame(tick)}};
 p.querySelector('.einx').onclick=()=>{stop();xvShow(w,name,S)};
 p.querySelector('.einctl').onclick=e=>{const a=e.target.closest('button');if(!a)return;const c=a.dataset.a;last=0;
  if(c==='v')to(i-(el<1.5?1:0));else if(c==='w'){if(i<S.length-1)to(i+1)}
  else if(c==='p'){if(end){to(0);run=true}else if(wait){wait=false;run=true;hush()}else{run=!run;if(!run)hush();else if(snd&&!(SPK&&speechSynthesis.speaking))say()}}
  else if(c==='s'){snd=!snd;a.setAttribute('aria-pressed',snd);a.textContent=snd?'🔊 Ton an':'🔇 Ton aus';if(snd)say();else hush()}
  btn();loop()};
 function stop(){if(raf)cancelAnimationFrame(raf);raf=0;run=false;hush()}
 to(0);loop();return{stop,seek:(j,k)=>{run=false;to(j);el=k*S[j].d;wait=false;draw();btn()},wait:()=>{wait=true;draw()}}}

/* ---------- Szenenbausteine (Bild 480 × 270) ---------- */
/* Formelzeile: Text mit {Zähler|Nenner} als echtem Bruch */
const xfParts=s=>{const out=[];let r=String(s),m;while((m=/\{([^|{}]*)\|([^{}]*)\}/.exec(r))){if(m.index)out.push(r.slice(0,m.index));out.push({n:m[1],d:m[2]});r=r.slice(m.index+m[0].length)}if(r)out.push(r);return out};
const xfW=(s,fs)=>xfParts(s).reduce((a,p)=>a+(typeof p==='string'?TW(p,fs):Math.max(TW(p.n,fs*.85),TW(p.d,fs*.85))+12),0);
function xfLine(x,y,s,fs,col,wt){const P=xfParts(s);let cx=x,o='';P.forEach(p=>{if(typeof p==='string'){o+=`<text x="${F(cx)}" y="${F(y)}" style="font-size:${fs}px;font-weight:${wt};fill:${col};white-space:pre">${p}</text>`;cx+=TW(p,fs)}
  else{const f2=fs*.85,wd=Math.max(TW(p.n,f2),TW(p.d,f2))+12,m=cx+wd/2;o+=`<text x="${F(m)}" y="${F(y-fs*.48)}" text-anchor="middle" style="font-size:${F(f2)}px;font-weight:${wt};fill:${col}">${p.n}</text><path d="M${F(cx+2)} ${F(y-fs*.3)}h${F(wd-4)}" stroke="${col}" stroke-width="1.6"/><text x="${F(m)}" y="${F(y+fs*.62)}" text-anchor="middle" style="font-size:${F(f2)}px;font-weight:${wt};fill:${col}">${p.d}</text>`;cx+=wd}});return o}
/* Rechnungs-Szene: L = [[Text, 'h'|'m'|'r'], …], H = graue Hinweise; Zeile i erscheint ab k = i · 0,2 */
function XFX(k,L,H=[],top){const FS={h:24,m:19,r:24},fr=l=>!!l&&/\{/.test(l[0]),lh=(l,i)=>FS[l[1]]*(fr(l)||fr(L[i+1])?2.35:1.55);
 let sc=1;for(const s of [1,.88,.78,.7]){sc=s;if(L.every(l=>xfW(l[0],FS[l[1]]*s)<=440)&&(H||[]).every(h=>TW(h,18*s)<=440))break}
 let y=(top||34)+FS[L[0][1]]*sc,o=top?'':'';L.forEach((l,i)=>{const a=cl((k-i*.2)/.15),fs=FS[l[1]]*sc;if(a>0)o+=OP(a,xfLine(24,y,l[0],fs,l[1]==='r'?'var(--ok)':'var(--ink)',l[1]==='m'?600:700));y+=lh(l,i)*sc});
 const a2=cl((k-L.length*.2)/.15);(H||[]).forEach((h,j)=>{if(a2>0)o+=OP(a2,`<text x="24" y="${F(y+6+j*26)}" style="font-size:${F(18*sc)}px;fill:var(--mute)">${h}</text>`)});return o}
const xfPz=L=>{const r=L.findIndex(l=>l[1]==='r');return r>0?r*.2-.02:undefined};
/* Prüfschema: R = [[Stichwort, Text, 'ok'|'no'|'i'], …], E = [Ergebnis, 'ok'|'no'|'i'] am Schluss nach der Pause */
function XPS(k,title,R,E){let o=T(24,32,title,'ein1');const n=R.length,rh=Math.min(44,(E?168:206)/Math.max(1,n));
 R.forEach((r,i)=>{const a=cl((k-.08-i*.6/n)/.12),y=50+i*rh;if(a<=0)return;const ic=r[2]==='ok'?OK(38,y+rh/2-2,11):r[2]==='no'?NO(38,y+rh/2-2,11):`<circle cx="38" cy="${F(y+rh/2-2)}" r="11" fill="var(--flow)"/><text x="38" y="${F(y+rh/2+3)}" text-anchor="middle" class="einw" style="font-size:14px">i</text>`;
  let fs=Math.min(17,rh*.42);const lw=TW(r[0],fs)*1.1,mx=r[1]?294:394;if(lw>mx)fs=fs*mx/lw;const tw=TW(r[0],fs)*1.1+10,av=462-58-tw,f2=r[1]?Math.min(fs,fs*av/Math.max(1,TW(r[1],fs))):fs;
  o+=OP(a,ic+`<text x="58" y="${F(y+rh/2+4)}" style="font-size:${F(fs)}px;font-weight:700;fill:var(--ink)">${r[0]}</text>`+(r[1]?`<text x="${F(58+tw)}" y="${F(y+rh/2+4)}" style="font-size:${F(f2)}px;fill:var(--mute)">${r[1]}</text>`:''))});
 if(E){const a=cl((k-.78)/.12);if(a>0){const c=E[1]==='ok'?'var(--ok)':E[1]==='no'?'var(--red)':'var(--flow)',fs=TW(E[0],19)>420?Math.max(14,19*420/TW(E[0],19)):19;o+=POP(240,236,a,RC(20,216,440,40,`color-mix(in srgb,${c} 16%,var(--card))`,c,12,2)+`<text x="240" y="${F(242+fs*.05)}" text-anchor="middle" style="font-size:${F(fs)}px;font-weight:800;fill:var(--ink)">${E[0]}</text>`)}}
 return o}
/* Zeitstrahl für Fristen: P = [[Beschriftung oben, Datum unten, Lage 0…1, Farbe]], B = [von, bis, Text] Klammer für die Frist */
function XTL(k,title,P,B){let o=T(24,32,title,'ein1')+`<path d="M24 160H456" stroke="var(--ink)" stroke-width="2"/>`;for(let i=0;i<=12;i++)o+=`<path d="M${F(24+i*36)} 155v10" stroke="var(--mute)" stroke-width="1.2"/>`;
 P.forEach((q,i)=>{const a=cl((k-.08-i*.22)/.14),x=24+q[2]*432;if(a<=0)return;const up=i%2===0,hw=Math.max(TW(q[0],16),TW(q[1],15))/2+4,tx=Math.max(4+hw,Math.min(476-hw,x));o+=OP(a,`<circle cx="${F(x)}" cy="160" r="7" fill="${q[3]||'var(--acc)'}"/>`+T(tx,up?118:206,q[0],'ein3','middle','font-size:16px')+T(tx,up?140:228,q[1],'ein2','middle','font-size:15px'))});
 if(B){const a=ph(k,.55,.8),x1=24+B[0]*432,x2=24+B[1]*432;if(a>0)o+=`<path d="M${F(x1)} 76v8H${F(x1+(x2-x1)*a)}v-8" fill="none" stroke="var(--amber)" stroke-width="3"/>`+OP(cl((k-.75)/.1),T((x1+x2)/2,70,B[2],'ein3','middle','font-size:16px;fill:var(--ink)'))}
 return o}
/* Aufgabe: kleine Szene links, gegebene Werte rechts nacheinander */
const XPIC={
 fab:(x,y)=>`<path d="M${x} ${y+70}V${y+28}l30-18v18l30-18v18l30-18v58Z" fill="color-mix(in srgb,var(--acc) 22%,var(--card))" stroke="var(--ink)" stroke-width="1.5"/>`+RC(x+92,y-12,14,40,'var(--line)','var(--ink)',2),
 per:(x,y)=>PER(x+30,y+76,'var(--acc)',.8)+PER(x+76,y+76,'var(--flow)',.8),
 doc:(x,y)=>DOC(x+20,y-4,64,84,{n:5,sig:1}),
 kal:(x,y)=>RC(x+14,y,80,72,'var(--card)','var(--ink)',8)+RC(x+14,y,80,20,'var(--acc)','var(--ink)',8)+[0,1,2,3].map(r=>[0,1,2,3].map(c=>RC(x+22+c*18,y+28+r*10,12,6,'var(--line)','none',2,0)).join('')).join(''),
 par:(x,y)=>`<text x="${x+52}" y="${y+70}" text-anchor="middle" style="font-size:92px;font-weight:800;fill:var(--acc)">§</text>`,
 hlm:(x,y)=>`<path d="M${x+14} ${y+56}a40 40 0 0 1 80 0Z" fill="var(--amber)" stroke="var(--ink)" stroke-width="1.5"/>`+RC(x+6,y+54,96,10,'var(--amber)','var(--ink)',4),
 eur:(x,y)=>`<circle cx="${x+54}" cy="${y+36}" r="36" fill="color-mix(in srgb,var(--amber) 40%,var(--card))" stroke="var(--ink)" stroke-width="1.5"/><text x="${x+54}" y="${y+50}" text-anchor="middle" style="font-size:40px;font-weight:800;fill:var(--ink)">€</text>`,
 box:(x,y)=>`<path d="M${x+10} ${y+20}l44-18 44 18v52l-44 18-44-18Z" fill="color-mix(in srgb,var(--amber) 30%,var(--card))" stroke="var(--ink)" stroke-width="1.5"/><path d="M${x+10} ${y+20}l44 18 44-18M${x+54} ${y+38}v52" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`,
 dat:(x,y)=>RC(x+10,y+6,88,62,'var(--card)','var(--ink)',6)+RC(x+18,y+14,72,40,'color-mix(in srgb,var(--flow) 25%,var(--card))','none',3,0)+RC(x+40,y+68,28,8,'var(--line)','var(--ink)',2)+`<path d="M${x+30} ${y+86}h48" stroke="var(--ink)" stroke-width="3"/>`,
 eco:(x,y)=>`<path d="M${x+54} ${y+84}V${y+40}" stroke="var(--ok)" stroke-width="4"/><path d="M${x+54} ${y+50}c-30-4-40-28-36-46 22 2 36 20 36 46Zm0-10c22-6 32-24 30-40-20 2-30 18-30 40Z" fill="color-mix(in srgb,var(--ok) 55%,var(--card))" stroke="var(--ok)" stroke-width="1.5"/>`,
 azu:(x,y)=>PER(x+54,y+80,'var(--flow)',.85)+`<path d="M${x+28} ${y+8}l26-10 26 10-26 10Z" fill="var(--ink)"/>`};
function XAUF(k,pics,W){let o='';pics.forEach((p,i)=>{o+=POP(70,80+i*96+40,ph(k,.02+i*.08,.18+i*.08),XPIC[p](16,48+i*96))});
 const fs=W.reduce((m,w)=>Math.min(m,TW(w,17)>270?17*270/TW(w,17):17),17);
 W.forEach((w,i)=>{const a=cl((k-.15-i*.1)/.12);if(a>0)o+=OP(a,`<circle cx="186" cy="${F(42+i*(220/Math.max(5,W.length))-5)}" r="3.5" fill="var(--acc)"/><text x="196" y="${F(42+i*(220/Math.max(5,W.length)))}" style="font-size:${F(fs)}px;fill:var(--ink);font-weight:${i?500:700}">${w}</text>`)});return o}
/* Merke mit optionalem „Häufiger Fehler“: E = [falsche Aussage, Kurzgrund] */
function XMRK(k,t,pic,z1,z2,E){const pu=1+.03*Math.sin(t*2.4);let o='';
 if(!E){o+=OP(ph(k,0,.2),`<g transform="translate(210 8) scale(.55)">${XPIC[pic](0,10)}</g>`);
  o+=POP(240,190,ph(k,.15,.35),`<g transform="translate(240 190) scale(${F(pu)}) translate(-240 -190)">`+RC(30,140,420,100,'color-mix(in srgb,var(--amber) 14%,var(--card))','var(--amber)',16,3)+xfLine(240-xfW(z1,22)/2,180,z1,TW(z1,22)>390?22*390/TW(z1,22):22,'var(--ink)',800)+`<text x="240" y="218" text-anchor="middle" style="font-size:${F(TW(z2,18)>390?18*390/TW(z2,18):18)}px;fill:var(--mute)">${z2}</text></g>`)}
 else{o+=OP(ph(k,0,.2),`<g transform="translate(14 4) scale(.47)">${XPIC[pic](0,10)}</g>`);
  const fa=ph(k,.2,.4),fs=Math.min(17,17*190/Math.max(1,TW(E[0],17)));o+=OP(fa,`<rect x="150" y="10" width="316" height="112" rx="12" fill="color-mix(in srgb,var(--red) 8%,var(--card))" stroke="var(--red)" stroke-width="2" stroke-dasharray="7 5"/>`+T(308,36,'✗ Häufiger Fehler','ein3','middle','fill:var(--red)')+
   `<text x="308" y="70" text-anchor="middle" style="font-size:${F(Math.min(18,18*290/Math.max(1,TW(E[0],18))))}px;font-weight:700;fill:var(--red)">${E[0]}</text><path d="M170 80L446 54" stroke="var(--red)" stroke-width="2.5"/>`+`<text x="308" y="104" text-anchor="middle" style="font-size:${F(Math.min(16,16*290/Math.max(1,TW(E[1],16))))}px;fill:var(--mute)">${E[1]}</text>`);
  o+=POP(240,196,ph(k,.35,.55),`<g transform="translate(240 196) scale(${F(pu)}) translate(-240 -196)">`+RC(30,146,420,96,'color-mix(in srgb,var(--amber) 14%,var(--card))','var(--amber)',16,3)+xfLine(240-xfW(z1,22)/2,186,z1,TW(z1,22)>390?22*390/TW(z1,22):22,'var(--ink)',800)+`<text x="240" y="222" text-anchor="middle" style="font-size:${F(TW(z2,18)>390?18*390/TW(z2,18):18)}px;fill:var(--mute)">${z2}</text></g>`)}
 return o}
/* Kurzformen für die Videodaten */
const VA=(t,pics,W)=>XS(-1,t,k=>XAUF(k,pics,W));
const VR=(st,t,L,H,o={})=>XS(st,t,k=>XFX(k,L,H),{pz:xfPz(L),...o});
const VP=(st,t,title,R,E,o={})=>XS(st,t,k=>XPS(k,title,R,E),{pz:E?.74:undefined,pt:'Überlege selbst',d:Math.max(xvD(t),Math.min(13,Math.round(5+R.length*1.4+(E?1.5:0)))),...o});
const VT=(st,t,title,P,B,o={})=>XS(st,t,k=>XTL(k,title,P,B),o);
const VM=(t,pic,z1,z2,E)=>XS(99,t+(E?' Häufiger Fehler: '+E[2]:''),(k,tt)=>XMRK(k,tt,pic,z1,z2,E),{plus:E?5:0});

/* ---------- Prüfungsaufgabe: Thema anzeigen, Video unter der Lösung (erst, wenn alle Erwartungshorizonte offen sind) ---------- */
function fall17(v){const c=CASES[fIdx],h=v.querySelector('.panel h2');if(!c||!h)return;const hp=h.closest('.panel');if(hp.dataset.v17)return;hp.dataset.v17=1;const mi=caseM(c);
 if(mi!=null&&D[c.f].modules[mi]){const b=el('<button type="button" class="chip">📖 Thema: '+esc(D[c.f].modules[mi].t)+'</button>','u17th');b.firstChild.onclick=()=>{modSel[c.f]=mi;go(c.f);scrollTo(0,0)};h.after(b)}
 const mk=VID[c.t];if(!mk)return;const tot=[...v.querySelectorAll('.sol')];if(!tot.length)return;const w=el('','xvw');w.hidden=true;const last=tot[tot.length-1].closest('.q');(last.nextElementSibling||last).after(w);
 let S=null;const chk=()=>{if(w.hidden&&tot.every(s=>!s.hidden)){w.hidden=false;S=S||mk();xvShow(w,c.t,S)}};
 const mo=new MutationObserver(chk);tot.forEach(s=>mo.observe(s,{attributes:true,attributeFilter:['hidden']}));chk()}
{const f0=fall;fall=function(v){f0(v);fall17(v);new MutationObserver(()=>fall17(v)).observe(v,{childList:true,subtree:true})}}
{const f0=fach;fach=function(f){f0(f);try{const m=modSel[f],mod=D[f].modules[m];ub17Topic(f,m,f+':'+m);if(!mod.wip)ns17(mod)}catch(e){console.error(e)}}}
/* Üben & Prüfen: Typ „Anwenden“ */
{const u0=uben;uben=function(v){u0(v);const ut=$('#ut'),nx=$('#nx');if(!ut)return;ut.insertAdjacentHTML('beforeend','<option value="a">Anwenden</option>');ut.value=uT;const bar=ut.closest('.panel'),area=bar.nextElementSibling,oc=ut.onchange,on=nx.onclick;
 const ra=()=>{area.innerHTML='';const fs=uF==='alle'?FACH:[uF],P=UEB.filter(u=>fs.includes(u.f)&&(!uM||(uM[0]===u.f&&uM[1]===u.m)));if(!P.length){area.append(el('<p>Zu dieser Auswahl gibt es noch keine Übungsaufgaben. Wähle oben einen anderen Typ.</p>','panel'));return}
  const o=ubG();const open=P.filter(u=>!o[u.id]);const u=R.p(open.length?open:P);area.append(el('<span class="tag" style="background:'+D[u.f].col+'">'+D[u.f].kurz+'</span>'+esc(D[u.f].modules[u.m].t),'sub'),ubCard(u))};
 ut.onchange=e=>{uT=e.target.value;if(uT==='a')ra();else oc(e)};nx.onclick=()=>uT==='a'?ra():on();if(uT==='a')ra()}}
