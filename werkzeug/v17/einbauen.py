#!/usr/bin/env python3
"""Baut Version 17 (werkzeug/v17/) in index.html ein. Mehrfach aufrufbar.
Aufruf im Repo-Ordner: python3 werkzeug/v17/einbauen.py"""
import os,re
APPV,APPD=17,'29.11.2026'
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
W=os.path.join(R,'werkzeug','v17')
rd=lambda n:open(os.path.join(W,n),encoding='utf-8').read()
p=os.path.join(R,'index.html');s=open(p,encoding='utf-8').read()
s=re.sub(r'\n?<!--V17-->.*?<!--/V17-->\n?','\n',s,flags=re.S)
s=re.sub(r"<script>const APPV=\d+,APPD='[^']*'</script>","<script>const APPV="+str(APPV)+",APPD='"+APPD+"'</script>",s,count=1)
FILES=['v17.js','v17-reha-ueb.js','v17-reha-pa.js','v17-reha-vid.js']
blk='<!--V17-->\n<style>'+rd('v17.css')+'</style>\n<script>(()=>{const {F,cl,ez,ph,T,RC,OP,POP,OK,NO,PER,DOC,ENV,TW,lsG,lsS,rfMark}=ML5.G;\n'+'\n'.join(rd(n) for n in FILES)+'\nwindow.V17={UEB,CASEM,VID,NS17,XSAY,caseM,xvPlay,cur:()=>xvP};})();</script>\n<!--/V17-->\n'
mk='<style>/* ===== Version 6'
assert mk in s;s=s.replace(mk,blk+mk,1)
open(p,'w',encoding='utf-8').write(s)
sw=os.path.join(R,'sw.js');t=open(sw,encoding='utf-8').read();t=re.sub(r"meisterlabor-v\d+","meisterlabor-v"+str(APPV),t);open(sw,'w',encoding='utf-8').write(t)
print('ok',APPV,len(s))
