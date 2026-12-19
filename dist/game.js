// Bay 7 v1. Read only a validated city snapshot and chapter outcomes.
const bayParam=new URLSearchParams(location.search).get('bay')||''
const bayCode=/^1[0-4]{8}[0-2][0-5]$/.test(bayParam)?bayParam:''
const bayBoard=[...bayCode.slice(1,9)].map(Number)
bayBoard.splice(4,0,5)
const bayNeed=+bayCode[9],bayStars=+bayCode[10]
function bayMap(board,selected=-1,latest=-1,festival=false){
 let svg='<svg style="width:100%;height:auto;display:block;border-radius:12px" viewBox="0 0 720 450" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#302855"/><stop offset=".43" stop-color="#b46884"/><stop offset=".66" stop-color="#f9a577"/><stop offset="1" stop-color="#193e5c"/></linearGradient><linearGradient id="bay" x2="0" y2="1"><stop stop-color="#547e92"/><stop offset="1" stop-color="#09273f"/></linearGradient></defs>'
 const path=(d,c,s='none',w=1)=>'<path d="'+d+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>'
 const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
 const group=(x,y,body,cls='')=>'<g transform="translate('+x+' '+y+')"><g class="'+cls+'">'+body+'</g></g>'
 function block(x,y,w,d,h,top,left,right){
  return group(x,y,path('M-'+w+' 0L0 '+d+'V'+(d-h)+'L-'+w+' -'+h+'Z',left)+path('M'+w+' 0L0 '+d+'V'+(d-h)+'L'+w+' -'+h+'Z',right)+path('M-'+w+' -'+h+'l'+w+' -'+d+' '+w+' '+d+' -'+w+' '+d+'Z',top))
 }
 const tree=(x,y,s=1)=>group(x,y,'<g transform="scale('+s+')">'+path('M0 0V-18','none','#4c3744',4)+dot(0,-19,11,'#176866')+dot(-3,-23,9,'#40b589')+dot(-6,-25,5,'#a5df8a')+'</g>')
 function tower(x,y,h,w=19){
  let b=block(x,y,w,w/2,h,'#ffdea2','#bf7972','#493e65')
  for(let j=7;j<h-3;j+=10)for(let i=4;i<w-1;i+=6)b+=dot(i,w/2-i/2-j,1.9,(i+j)%7?'#ffdb85':'#76639b')+dot(-i,w/2-i/2-j,1.8,'#ffe8bb')
  return b+block(x,y-h,w*.55,w*.28,4,'#fff0bb','#e39e72','#74536a')
 }
 svg+='<rect width="720" height="450" fill="url(#sky)"/>'
 for(let i=0;i<66;i++)svg+=dot(i*137%720,i*i*13%107,1,'#ffefda99')
 svg+=dot(560,94,65,'#ffca7744')+dot(560,94,49,'#ffe0a4')
 for(let i=0;i<2;i++){
  let ridge='M0 185'
  for(let j=0;j<=720;j+=20)ridge+='L'+j+' '+(115+i*21+17*Math.sin(j*.026+i)+6*Math.sin(j*.11))
  svg+=path(ridge+'V200H0Z',i?'#49385d':'#774c70')
 }
 for(let i=0;i<53;i++){
  let x=i*14,h=12+i*i*7%54
  svg+=path('M'+x+' 193v-'+h+'h13v'+h,'#302e51')
  for(let j=6;j<h-4;j+=9)svg+=dot(x+4,193-j,1.2,'#ffc786')
 }
 svg+='<rect y="185" width="720" height="265" fill="url(#bay)"/>'
 for(let i=0;i<170;i++)svg+=path('M'+(i*173%720)+' '+(191+i*i*3%258)+'h'+(4+i%28),'none','#9eeaff44',1.6)
 svg+=group(0,351,path('M0 0h32l-7 7H6Z','#ffd582')+path('M14 -3v-23L28 -3Z','#fff2c6'),'ferry')
 for(const p of [0,1,3,2,4,6,5,7,8]){
  const x=360+(p%3-Math.floor(p/3))*111,y=139+(p%3+Math.floor(p/3))*55,k=board[p]
  let b=block(0,0,108,54,16,p===selected?'#f6cc75':k<0?'#668774':k===0?'#51c0bd':'#83b777','#295667','#18354f')
  b+=path('M-96 -16L0 -64 96 -16 0 32Z','none',p===selected?'#fff5be':'#e7edb877',3)
  if(k<0)b+=tree(-47,-12,.68)+tree(44,-20,.8)
  if(k===0){
   for(let i=0;i<4;i++)b+=path('M-42 '+(-22+i*8)+'q12 6 24 0t24 0t24 0','none','#b9ffe5',3)
   b+=tree(-48,-25)+tree(35,-32)+tree(49,-18,.76)+tree(5,13,.68)
  }
  if(k===1){
   for(let j=0;j<3;j++)for(let i=0;i<3;i++)b+=block((i-j)*25,-39+(i+j)*12,23,11,8,'#445da8','#213c70','#162440')+path('M'+((i-j)*25-11)+' '+(-52+(i+j)*12)+'l22 11m0 -11l-22 11','none','#88dcff',1.6)
  }
  if(k===2)b+=block(-12,-13,46,23,25,'#e87b56','#fff2bc','#85435c')+block(15,-24,11,5,48,'#ffe0a2','#d39163','#80455b')+block(23,1,17,8,13,'#ffce69','#97475b','#452e50')+tree(-58,-8)
  if(k===3)for(let i=0;i<4;i++)for(let j=0;j<4;j++)b+=tree((j-i)*20,-44+(j+i)*10,.8+(i+j)%3*.19)+dot((j-i)*20,-62+(j+i)*10,3,'#ffab52')
  if(k===4)b+=tower(-22,-20,63)+tower(17,-16,85)+tree(-47,-4)+tree(33,4)
  if(k===5)b+=tower(-18,-20,76,25)+tower(20,-15,45)+block(-4,0,34,16,15,'#feaa61','#fbe4aa','#ac5962')+tree(-52,-12)+tree(42,-11)+dot(-18,-107,4,'#fff5b7')
  svg+=group(x,y,b,p===latest?'rise':'')
 }
 if(festival)for(let j=0;j<5;j++){
  let sparks=''
  for(let i=0;i<20;i++)sparks+=dot(Math.sin(i*.314)*46,Math.cos(i*.314)*46,3,['#ffdf73','#acffee','#ff89cb'][i%3])
  svg+=group(75+j*143,55+j%2*50,sparks,'fire f'+j)
 }
 return svg+'</svg>'
}

const deskKey=bayCode?'edition89.bay.'+bayCode:'edition89'
if(bayCode){
 const trouble=[
  ['The last water truck leaves at midnight','Naledi has filled the bath in the old market so the clinic can wash its sheets.'],
  ['The bakery goes dark first','Sipho unplugs the bread ovens. For eleven minutes, the lifts in the flats next door start working again.'],
  ['The last shift walks home','The night bus is empty. Sipho has walked eight kilometres to save the fare for his first day at the yard.']
 ][bayNeed]
 const success=[
  ['Bay 7 opens its taps to the city','The clinic still has water. Naledi is taking the names of every family that needs a lift to the tanks.'],
  ['One district can lend the grid a night','Sipho offers the spare power to the hospital. The engineer asks him to wait until she can check the lines.'],
  ['Bay 7 volunteers an entire night shift','The repair crews are ready. Sipho spreads a map across the market stalls and hands out chalk.']
 ][bayNeed]
 const [headline,story]=bayStars>=3?success:trouble
 scenes[0][1]='Bay 7 · 31 years later · '+bayStars+'/5 stars'
 scenes[0][2]=headline
 scenes[0][3]=story+' Tomorrow’s paper predicts a blackout across Johannesburg. Your name is on the story. You haven’t written it yet.'
 scenes[0][4][0]='Warn the city now'
 scenes[0][5][0]='Verify the report with the grid desk'
 scenes[0][6][0]='Show tomorrow’s front page'
}
const $=s=>document.querySelector(s),dlg=$('dialog')
let log=[],saved=[],locked=false
try{({log,saved}=JSON.parse(localStorage[deskKey])||{log:[],saved:[]})}catch{}
function write(){try{localStorage[deskKey]=JSON.stringify({log,saved})}catch{}}
function render(){
let i=log.length,{trust,reach,ending}=result(log),s=scenes[i],e=ends[ending]
art(i,log)
if(bayCode){
 const canvas=$('canvas')
 canvas.hidden=i===0
 canvas.style.display=i===0?'none':''
 let district=$('#district')
 if(!district){
  district=document.createElement('div')
  district.id='district'
  district.innerHTML=bayMap(bayBoard)+'<small>Bay 7 · Your 2058 street plan</small>'
  canvas.before(district)
 }
 district.hidden=i!==0
}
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
if(bayCode&&i===7){
 const handoff=['The pilots doubt your warning.','Only a handful of medics heard the broadcast.','Growers recognise the night sky on the blank page.','Pilots volunteer for the festival flight.','The medics trust your records.','All three delegations have read the correction.'][ending]
 $('#story').insertAdjacentHTML('beforeend','<div class=note><b>Next · The Council</b><p>'+handoff+'</p><a style="display:block;padding:14px;background:#20231f;color:#fff5d8" href="../tg-the-council/?bay='+bayCode+ending+'">Take this edition to Mars →</a></div>')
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
