// หน้าแรก: ตัวละคร 16 ตัวบินไปทั่วจอ เข้าออกเฟรมอิสระ ใช้ภาพที่ปั้นไว้แล้วในโฟลเดอร์ fly (ตัวละ 5 มุม หันซ้ายไปขวา)
{
const c=document.getElementById('sky16'),x=c.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const codes='INTJ INTP ENTJ ENTP INFJ INFP ENFJ ENFP ISTJ ISFJ ESTJ ESFJ ISTP ISFP ESTP ESFP'.split(' ');
// สลับลำดับให้สีชุดกระจาย
const ring=[0,7,10,13,2,5,8,15,3,9,14,4,11,1,6,12];
const all=ring.map((k,i)=>{const im=new Image();im.src=`fly/${codes[k]}${PICK.ph[k]+1}.webp`;im.onload=()=>{if(still)frame(0)};return{im,i,face:0,p:i*2.4}});
let on=false,leave=0,run=0;
// ตำแหน่ง ณ เวลา t (วินาที): แต่ละตัวมีเส้นทางและความเร็วของตัวเอง กว้างกว่าจอ จึงหลุดเฟรมแล้ววกกลับมา
// ปรับได้: SPEED = ความเร็ว, OUT = ออกนอกเฟรมไกลแค่ไหน (เท่าของขนาดตัว)
const SPEED=1,OUT=.6;
function at(b,t,w,h,s){
  if(!still){const i=b.i,T=t*SPEED*(w>800?.8:1),d=i%2?1:-1,fx=.2+(i*7%16)*.009,fy=.17+(i*11%16)*.01;
    const u=Math.sin(d*T*fx+i*2.4)*.82+Math.sin(T*fx*2.3+i*1.3)*.18,v=Math.sin(T*fy+i*3.9+1)*.8+Math.sin(T*fy*2.1+i*.7)*.2;
    return[w/2+u*(w/2+s*OUT),h/2+v*(h/2+s*OUT)+Math.sin(t*1.5+b.p)*6,Math.sin(T*.33+b.p*2.3)]}
  const a=b.i/16*6.2832+t*.16+Math.sin(t*.5+b.p)*.06,r=1+Math.sin(t*.7+b.p*1.7)*.11,z=Math.sin(t*.45+b.p*2.3);
  return[w/2+Math.cos(a)*(w/2-s*.42)*r,h*.47+Math.sin(a)*(h*.47-s*.5)*r+Math.sin(t*1.5+b.p)*7,z]}
function frame(t){
  const w=c.clientWidth,h=c.clientHeight,k=Math.min(devicePixelRatio||1,2);if(!w||!h)return;
  if(c.width!=Math.round(w*k)||c.height!=Math.round(h*k)){c.width=Math.round(w*k);c.height=Math.round(h*k)}
  x.setTransform(k,0,0,k,0,0);x.clearRect(0,0,w,h);x.imageSmoothingQuality='high';
  const s=Math.max(96,Math.min(200,Math.sqrt(w*h)*.19)),out=leave?Math.min(1,(performance.now()-leave)/650):0;
  all.map(b=>{const[p,q,z]=at(b,t,w,h,s),[p2,q2]=at(b,t+.12,w,h,s);return{b,p,q,z,vx:(p2-p)/.12,vy:(q2-q)/.12}}).sort((a,b)=>a.z-b.z).forEach(({b,p,q,z,vx,vy})=>{
    if(!b.im.complete||!b.im.naturalWidth)return;
    const want=Math.max(-1,Math.min(1,vx/38));b.face=still?want:b.face+(want-b.face)*.05;
    const f=Math.max(0,Math.min(4,Math.round(b.face*2+2))),e=out*out,dx=p-w/2,dy=q-h/2,l=Math.hypot(dx,dy)||1,u=s*(1+z*.28);
    x.save();x.translate(p+dx/l*e*w*.9,q+dy/l*e*h*.9);x.rotate(b.face*.2+Math.sin(t*1.3+b.p)*.06+Math.max(-.12,Math.min(.12,vy/400))*b.face);
    x.drawImage(b.im,f*240,0,240,240,-u/2,-u/2,u,u);x.restore()})}
function loop(id){if(id!=run)return;if(!document.hidden)frame(performance.now()/1000);requestAnimationFrame(()=>loop(id))}
window.flock={
  start(){if(on&&!leave)return;on=true;leave=0;c.hidden=false;const id=++run;if(still)frame(0);else loop(id)},
  stop(){on=false;leave=0;run++;c.hidden=true},
  // ทุกตัวบินแยกออกนอกจอ แล้วค่อยเข้าคำถาม
  scatter(done){if(still||!on){this.stop();return done()}if(leave)return;leave=performance.now();setTimeout(()=>{this.stop();done()},620)}};
const ro=new ResizeObserver(()=>{if(on&&still)frame(0)});ro.observe(c);
}
