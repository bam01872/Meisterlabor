#!/usr/bin/env python3
"""Baut die Version-17-Bausteine (werkzeug/v17/, ab v17) in index.html ein. Mehrfach aufrufbar.
Aufruf im Repo-Ordner: python3 werkzeug/v17/einbauen.py"""
import os,re
APPV,APPD=20,'29.11.2026'
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
W=os.path.join(R,'werkzeug','v17')
rd=lambda n:open(os.path.join(W,n),encoding='utf-8').read()
p=os.path.join(R,'index.html');s=open(p,encoding='utf-8').read()
s=re.sub(r'\n?<!--V17-->.*?<!--/V17-->\n?','\n',s,flags=re.S)
s=re.sub(r"<script>const APPV=\d+,APPD='[^']*'</script>","<script>const APPV="+str(APPV)+",APPD='"+APPD+"'</script>",s,count=1)
FILES=['v17.js']+[f'v17-{fa}-{t}.js' for fa in ('reha','beha','mikp','zib') for t in ('ueb','pa','vid') if os.path.exists(os.path.join(W,f'v17-{fa}-{t}.js'))]
blk='<!--V17-->\n<style>'+rd('v17.css')+'</style>\n<script>(()=>{const {F,cl,ez,ph,T,RC,OP,POP,OK,NO,PER,DOC,ENV,TW,lsG,lsS,rfMark}=ML5.G;\n'+'\n'.join(rd(n) for n in FILES)+'\nwindow.V17={UEB,CASEM,VID,NS17,XSAY,caseM,xvPlay,cur:()=>xvP};})();</script>\n<!--/V17-->\n'
mk='<style>/* ===== Version 6'
assert mk in s;s=s.replace(mk,blk+mk,1)
NEU17='<h3>🆕 Neu in Version 17</h3><ul><li>Recht und Handeln: Auf jeder Themenseite gibt es jetzt „🧩 Übungsaufgaben“ mit Fällen aus dem Betrieb. Du entscheidest, bestimmst oder formulierst und vergleichst mit dem Erwartungshorizont.</li><li>Jedes Thema zeigt seine Prüfungsaufgaben. Es gibt 12 neue Prüfungsaufgaben in Recht und Handeln.</li><li>🎬 Lösung als Video: Hast Du alle Lösungen einer Prüfungsaufgabe aufgedeckt, erklärt Dir ein kurzes Video die ganze Lösung Schritt für Schritt.</li><li>Die Themenseiten sind übersichtlicher: „Auf einen Blick“ mit den wichtigsten Zahlen, „Wichtiges“ in Abschnitten.</li><li>Beim Üben gibt es die Auswahl „Anwenden“.</li></ul>'
if 'Neu in Version 17' not in s:
  s=s.replace("<h3>🆕 Neu in Version 16</h3>",NEU17+"<h3>Version 16</h3>",1)
NEU18='<h3>🆕 Neu in Version 18</h3><ul><li>Betriebswirtschaftliches Handeln: Auf jeder Themenseite gibt es jetzt „🧩 Übungsaufgaben“, dazu neue Prüfungsaufgaben mit Lösungsvideo.</li><li>Die Themenseiten in Betriebswirtschaftlichem Handeln sind übersichtlicher: „Auf einen Blick“ und „Wichtiges“ in Abschnitten.</li></ul>'
if 'Neu in Version 18' not in s:
  s=s.replace("<h3>🆕 Neu in Version 17</h3>",NEU18+"<h3>Version 17</h3>",1)
NEU19='<h3>🆕 Neu in Version 19</h3><ul><li>Information, Kommunikation und Planung: Auf jeder Themenseite gibt es jetzt „🧩 Übungsaufgaben“, dazu neue Prüfungsaufgaben mit Lösungsvideo.</li><li>Die Themenseiten in Information, Kommunikation und Planung sind übersichtlicher: „Auf einen Blick“ und „Wichtiges“ in Abschnitten.</li></ul>'
if 'Neu in Version 19' not in s:
  s=s.replace("<h3>🆕 Neu in Version 18</h3>",NEU19+"<h3>Version 18</h3>",1)
NEU20='<h3>🆕 Neu in Version 20</h3><ul><li>Zusammenarbeit im Betrieb: Auf jeder Themenseite gibt es jetzt „🧩 Übungsaufgaben“, dazu neue Prüfungsaufgaben mit Lösungsvideo.</li><li>Die Themenseiten in Zusammenarbeit im Betrieb sind übersichtlicher: „Auf einen Blick“ und „Wichtiges“ in Abschnitten.</li></ul>'
if 'Neu in Version 20' not in s:
  s=s.replace("<h3>🆕 Neu in Version 19</h3>",NEU20+"<h3>Version 19</h3>",1)
open(p,'w',encoding='utf-8').write(s)
sw=os.path.join(R,'sw.js');t=open(sw,encoding='utf-8').read();t=re.sub(r"meisterlabor-v\d+","meisterlabor-v"+str(APPV),t);open(sw,'w',encoding='utf-8').write(t)
print('ok',APPV,len(s))
