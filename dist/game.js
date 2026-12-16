const $=s=>document.querySelector(s),dlg=$('dialog')
let log=[],saved=[],locked=false
try{({log,saved}=JSON.parse(localStorage.edition89)||{log:[],saved:[]})}catch{}
function write(){try{localStorage.edition89=JSON.stringify({log,saved})}catch{}}
function render(){
let i=log.length,{trust,reach,ending}=result(log),s=scenes[i],e=ends[ending]
art(i,log)
document.querySelector('.strip span:nth-child(2)').textContent=i===7?'Saturday • 16 July 2089':'Friday • 15 July 2089'
$('#time').textContent=i===7?'00:00 • Final':s[0]+' • '+(i+1)+'/7'
$('#stats').innerHTML=[['Trust',trust],['Reach',reach]].map(([name,v],j)=>'<div class=metric><small>'+name+' '+v+'</small><progress class="'+(j?'hot':'')+'" max=150 value="'+Math.max(0,v)+'"></progress></div>').join('')
if(i===7){
if(!saved.includes(ending))saved.push(ending)
$('#story').innerHTML='<div class=tag>'+e[0]+'</div><h2>'+e[1]+'</h2><p>'+e[2]+'</p>'
$('#desk').innerHTML='<small class=red>Editor’s record • '+saved.length+' of 6 endings</small><ol>'+log.map((x,k)=>'<li>'+(k===6&&log[5]===0&&x===1?'Send a verified digital edition':scenes[k][4+x][0])+'</li>').join('')+'</ol><div class=note>'+scenes[6][4+log[6]][1]+'</div><button class=choice onclick="fresh()">Play another shift</button><button onclick="window.print()">Print edition</button>'
}else{
let copy=s[3],choices=s.slice(4)
if(i===2&&log[1]===1)copy='The Council knows you traced the signal to the roof. They offer an emergency channel if you bury the tape.'
if(i===3&&log[2]===0)copy='The red phone rings. On the Council’s private line, your own voice whispers “Don’t print the second edition.” The caller knows what’s in your drawer.'
if(i===4&&log[0]===1)copy='The engineer calls back. Hillbrow’s lights are out, yet the grid is stable. A caretaker says the residents want to see the stars.'
if(i===5&&log[3]===2)copy='All three readers call at once. Their headlines now match yours. “EDITOR ORDERS CITY INTO DARKNESS”. The press downstairs starts rolling.'
if(i===6&&log[5]===0){copy='The press is dead. Vera can still broadcast your digital edition. “Don’t let a headline make the decision for you,” says the voice on the tape.';choices=choices.slice();choices[1]=['Send a verified digital edition',...choices[1].slice(1)]}
$('#story').innerHTML='<div class=tag>'+s[1]+'</div><h2>'+s[2]+'</h2><p>'+copy+'</p>'
let a=i&&scenes[i-1][4+log[i-1]],delta=x=>(x>0?'+':'')+x
$('#desk').innerHTML='<div class=note>'+(i?'<b class=red>WIRE • '+delta(a[2])+' trust / '+delta(a[3])+' reach</b><br>'+a[1]:'<b class=red>VERA &nbsp;/&nbsp; STUDIO 01</b><br>“You’re the editor. Seven calls before midnight. Give people a reason to listen and a reason to believe us.”')+'</div><small>Your call</small>'+choices.map((v,k)=>'<button class=choice onclick="pick('+k+')"><b>'+'ABC'[k]+'</b>'+v[0]+'</button>').join('')
}
write()
}
function pick(k){if(locked||log.length===7)return;locked=true;log.push(k);render();window.scrollTo(0,0);setTimeout(()=>locked=false,150)}
function pop(html){dlg.innerHTML=html+'<button onclick="dlg.close()">Close</button>';dlg.showModal()}
function archive(){pop('<h2>Archive</h2><p>Final editions recovered on this device</p><ol>'+ends.map((e,k)=>'<li>'+(saved.includes(k)?'<b>'+e[0]+'</b><br>'+e[1]:'Sealed edition')+'</li>').join('')+'</ol>')}
function guide(){pop('<h2>Night shift</h2><p>Choose one action at each deadline. There’s no real timer. Read the wire for the consequences of your last decision.</p><p>Trust measures credibility. Reach measures audience. Finish with at least 95 trust and 75 reach and run a verified final edition to unlock the rarest story.</p><p>There are six endings. Progress saves in this browser. Use A, B or C or tap your choice.</p>')}
function restart(){pop('<p>Start a new shift? Your archived endings will stay.</p><button onclick="fresh()">Start over</button>')}
function fresh(){dlg.close();log=[];render();window.scrollTo(0,0)}
addEventListener('keydown',e=>{if(!dlg.open&&!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&/^[abc]$/i.test(e.key))pick('abc'.indexOf(e.key.toLowerCase()))})
render()
