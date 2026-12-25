// วางตัวละคร 3D ลงในวิวที่คำตอบสร้างไว้ โดยใช้ภาพวิวเป็นพื้นหลังของฉาก
{
const c=document.getElementById('gl'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let R,sc,rt,yaw,yaw0,pitch=.12,drag=null,turned=false,seen=true,run=0;
const cam=new THREE.PerspectiveCamera(32,1,.1,60);
const drop=s=>s&&s.traverse(o=>{if(o.geometry&&!o.isSprite)o.geometry.dispose()});
function draw(t){
  const w=c.clientWidth,h=c.clientHeight,z=R.getSize(new THREE.Vector2());if(!w||!h||!rt)return;
  if(z.x!=w||z.y!=h)R.setSize(w,h,false);
  cam.aspect=w/h;const d=Math.max(7.6,6.2/cam.aspect);cam.position.set(0,Math.sin(pitch)*d,Math.cos(pitch)*d);cam.lookAt(0,.05,0);cam.updateProjectionMatrix();
  const u=rt.userData;rt.rotation.y=yaw;uT.value=still?0:t/1000;
  if(!still){if(u.sway)u.body.rotation.x=Math.sin(t/800)*.035;u.body.position.y=u.float?Math.sin(t/900)*.07:0;if(u.spin)u.spin.rotation.y=t/6000}
  R.render(sc,cam)}
function loop(t,id){if(id!=run)return;
  if(seen&&!document.hidden){if(!drag&&!still)yaw=turned?yaw+.0035:yaw0+Math.sin(t/2600)*.45;draw(t)}
  requestAnimationFrame(x=>loop(x,id))}
let shot=0;
async function back(){const id=++shot,cv=await viewPicture();if(id!=shot||!sc)return;sc.background?.dispose?.();sc.background=new THREE.CanvasTexture(cv);sc.background.generateMipmaps=false;sc.background.minFilter=THREE.LinearFilter}
window.showCharacter=async(code,live)=>{
  const ti=T.findIndex(t=>t[0]==code),p=P[S.pal];
  if(!R){R=new THREE.WebGLRenderer({canvas:c,antialias:true});R.outputColorSpace=THREE.LinearSRGBColorSpace;R.useLegacyLights=true;R.setPixelRatio(Math.min(devicePixelRatio,2))}
  drop(sc);sc=new THREE.Scene();
  const plush=S.kind=='p',cool=S.sys&&code[2]=='T',warm=S.sys&&code[2]=='F';
  sc.add(new THREE.HemisphereLight(warm?'#ffd9c0':cool?'#b8dcff':'#fff',plush?new THREE.Color(p.main[1]).lerp(new THREE.Color('#fff'),.45):p.main[1],plush?.86:.72));
  const d=new THREE.DirectionalLight(warm?'#ffb98a':cool?'#8fc4ff':'#fff7ec',.75);d.position.set(3,4,4);const r=new THREE.DirectionalLight(p.glow,.5);r.position.set(-4,2,-3);sc.add(d,r);
  rt=make(ti,pickOf(ti),S.sys,S.pal);sc.add(rt);
  yaw=yaw0={p:-1.28,h:-1.05,a:-.75}[S.kind];pitch=.12;turned=false;
  await back();if(!live())return;draw(performance.now());c.classList.add('on');
  if(!window.NOLOOP&&!still){const id=++run;requestAnimationFrame(t=>loop(t,id))}};
// ถ่ายตัวละครลงการ์ดแนวตั้ง แล้วคืนฉากเดิม
window.cardShot=(view,w,h,x)=>{
  if(!R||!sc||!rt)return false;
  const bg=sc.background,pr=R.getPixelRatio(),y=rt.rotation.y,bx=rt.userData.body.rotation.x,tex=new THREE.CanvasTexture(view);tex.generateMipmaps=false;tex.minFilter=THREE.LinearFilter;
  const k=new THREE.PerspectiveCamera(32,w/h,.1,60),d=(h/300)/(2*Math.tan(16*Math.PI/180));k.position.set(0,.12*d,d);k.lookAt(0,0,0);k.setViewOffset(w,h,0,-135,w,h);
  try{R.setPixelRatio(1);R.setSize(w,h,false);sc.background=tex;rt.rotation.y=yaw0;rt.userData.body.rotation.x=0;R.render(sc,k);x.drawImage(R.domElement,0,0)}
  finally{sc.background=bg;rt.rotation.y=y;rt.userData.body.rotation.x=bx;R.setPixelRatio(pr);tex.dispose();draw(performance.now())}
  return true};
window.stopCharacter=()=>{run++;shot++;c.classList.remove('on')};
window.characterInfo=code=>{const ti=T.findIndex(t=>t[0]==code);return T[ti][pickOf(ti)+1]};
c.onpointerdown=e=>{drag=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)};
c.onpointermove=e=>{if(!drag)return;turned=true;yaw+=(e.clientX-drag[0])*.01;if(e.pointerType=='mouse')pitch=Math.max(-.05,Math.min(.6,pitch+(e.clientY-drag[1])*.006));drag=[e.clientX,e.clientY];if(still)draw(0)};
c.onpointerup=c.onpointercancel=()=>drag=null;
c.onkeydown=e=>{const k={ArrowLeft:-.2,ArrowRight:.2}[e.key];if(k){turned=true;yaw+=k;e.preventDefault();draw(performance.now())}};
const io=new IntersectionObserver(e=>seen=e[0].isIntersecting);io.observe(c);
let later;const ro=new ResizeObserver(()=>{if(rt&&c.classList.contains('on')){draw(performance.now());clearTimeout(later);later=setTimeout(()=>back().then(()=>draw(performance.now())),120)}});ro.observe(c);
dispatchEvent(new Event('character-ready'));
}
