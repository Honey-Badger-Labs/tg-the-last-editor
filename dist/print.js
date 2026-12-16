function art(n,log){
const c=document.querySelector('canvas'),g=c.getContext('2d'),ink='#1b211e',paper='#f5efdb',red='#ce3b26'
let seed=7,r=()=>((seed=Math.imul(16807,seed)>>>0)/4294967296)
function box(x,y,w,h,f=ink){g.fillStyle=f;g.fillRect(x,y,w,h)}
function disk(x,y,a,f=ink){g.fillStyle=f;g.beginPath();g.arc(x,y,a,0,7);g.fill()}
function line(x,y,a,b,w=2,f=ink){g.strokeStyle=f;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke()}
box(0,0,1000,540,paper)
for(let i=0;i<1000;i+=6)for(let j=0;j<540;j+=6)disk(i+(j%12?3:0),j,Math.max(.15,1.6-j/250),'#746b54')
g.save();g.translate(636-n*13,216+n*9);disk(0,0,194,red);g.clip()
for(let i=0;i<900;i++){let x=r()*400-200,y=r()*400-200;box(x,y,r()*29,1,'#ffe8c15c')}
for(let i=-200;i<200;i+=6)for(let j=-200;j<200;j+=6)disk(i,j,Math.max(0,(j+60)/95),'#692319')
g.restore()
for(let i=0;i<17;i++){let x=r()*1000,y=r()*215;line(x,y,x,y+16,2);line(x-6,y+8,x+6,y+8)}
for(let i=0;i<40;i++){let x=r()*1000,y=230+r()*155;box(x,y,r()*200,2)}
for(let t=0;t<2;t++)for(let x=0;x<1000;){
 let w=17+r()*47,h=35+r()*111,y=485-h+35*t
 box(x,y,w,215,t?ink:'#58554b');box(x+6,y-8,w/3,12,t?ink:'#58554b')
 for(let a=x+5;a<x+w-4;a+=9)for(let b=y+7;b<510;b+=11){let p=r();if(p>.42+n*.066)box(a,b,4,5,p>.94?red:paper)}
 x+=w+2
}
box(730,164,12,281);box(734,58,4,132);disk(736,58,6,red)
for(let i=0;i<4;i++)box(699+i*4,150+i*12,74-i*8,9)
box(842,249,76,181);for(let i=0;i<7;i++)box(843,256+i*11,74,3,paper)
box(0,490,1000,50)
for(let a of [190,311])line(a,515,260,283,22)
for(let i=0;i<4;i++){line(215-i*7,395+i*30,286+i*7,425+i*30,6);line(286+i*7,395+i*30,215-i*7,425+i*30,6)}
g.save();g.translate(241,226);g.rotate(.62-.035*n)
g.beginPath();g.arc(0,0,167,0,Math.PI);g.fillStyle=ink;g.fill()
for(let i=1;i<6;i++){g.beginPath();g.ellipse(0,0,27*i,160,0,0,Math.PI);g.strokeStyle=paper;g.lineWidth=2;g.stroke()}
g.beginPath();g.ellipse(0,0,171,27,0,0,7);g.fillStyle=ink;g.fill();g.stroke()
for(let x of [-127,0,127])line(x,0,0,-134,5)
disk(0,-134,12);disk(0,-134,6,red)
for(let i=0;i<3+n%3;i++){g.beginPath();g.arc(0,-134,25+i*17,-2.27,-.87);g.strokeStyle=red;g.lineWidth=5;g.stroke()}
g.restore()
for(let i=0;i<25000;i++)box(r()*1000,r()*540,1+r()*2,1,r()<.5?'#fff6db45':'#261c142b')
}
