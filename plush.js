// คนขนปุยสไตล์น้องแอปเปิ้ล: หัวกลมโต ตาใหญ่ แก้มชมพู แขนขาเล็ก ผิวเป็นขนตุ๊กตา
// Soft รับคำสั่งปั้นชุดเดียวกับ Mesh3 (loft, ico, fan) แต่ให้ผิวโค้งมน จึงใช้ผม หมวก และของในมือชุดเดิมได้
const uT={value:0};
class Soft extends Mesh3{
  constructor(tr){super(tr);this.prims=[];this.fur=0;this.flat=true}
  scale(s){const M=this.m[this.m.length-1];M.scale(new THREE.Vector3(...(s.length?s:[s,s,s])))}
  add(pos,idx,ctr,t){const M=this.m[this.m.length-1],g=new THREE.BufferGeometry(),P=[],A=V(0,0,0);
    pos.forEach(p=>{A.copy(p).applyMatrix4(M);P.push(A.x,A.y,A.z)});g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(idx);g.computeVertexNormals();
    const N=g.attributes.normal;let d=0;for(let i=0;i<pos.length;i++){const c=(Array.isArray(ctr)?ctr[i]:ctr).clone().applyMatrix4(M);d+=(P[i*3]-c.x)*N.getX(i)+(P[i*3+1]-c.y)*N.getY(i)+(P[i*3+2]-c.z)*N.getZ(i)}
    if(d<0){for(let i=0;i<idx.length;i+=3){const q=idx[i];idx[i]=idx[i+1];idx[i+1]=q}for(let i=0;i<N.array.length;i++)N.array[i]*=-1}
    this.prims.push({P,N:N.array,idx,t,fur:this.fur})}
  loft(r,t=0){
    r=r.map(q=>[q[0],q[1],q[2],q[3],q[4]??q[3]]);const mx=Math.max(...r.map(q=>Math.max(q[3],q[4]))),n=mx>.2?26:mx>.07?14:8,sub=r.length>12?1:mx>.07?4:3,R=[];
    const at=i=>r[Math.max(0,Math.min(r.length-1,i))];
    for(let i=0;i<r.length-1;i++)for(let k=0;k<sub;k++){const u=k/sub,a=at(i-1),b=at(i),c=at(i+1),d=at(i+2);R.push(b.map((_,j)=>.5*(2*b[j]+(c[j]-a[j])*u+(2*a[j]-5*b[j]+4*c[j]-d[j])*u*u+(3*b[j]-a[j]-3*c[j]+d[j])*u*u*u)))}R.push(r[r.length-1]);
    R.forEach(q=>{q[3]=Math.max(.003,q[3]);q[4]=Math.max(.003,q[4])});
    const pos=[],ctr=[],idx=[];let last=null;
    R.forEach((q,i)=>{const a=R[Math.max(0,i-1)],b=R[Math.min(R.length-1,i+1)],d=V(b[0]-a[0],b[1]-a[1],b[2]-a[2]);if(d.length()<1e-6)d.set(0,1,0);d.normalize();if(Math.abs(d.y)>.6)d.set(0,Math.sign(d.y),0);
      let s=V(0,1,0).cross(d);if(s.length()<.15)s=V(0,0,1);s.normalize();if(last&&s.dot(last)<0)s.negate();last=s;const u=d.clone().cross(s).normalize(),c=V(q[0],q[1],q[2]);
      for(let k=0;k<n;k++){const g=k/n*6.28319;pos.push(c.clone().addScaledVector(u,Math.sin(g)*q[3]).addScaledVector(s,Math.cos(g)*q[4]));ctr.push(c)}});
    for(let i=0;i<R.length-1;i++)for(let k=0;k<n;k++){const a=i*n+k,b=i*n+(k+1)%n;idx.push(a,b,b+n,a,b+n,a+n)}
    // ปลายปิดแบบนูนเล็กน้อย
    [[0,1],[R.length-1,R.length-2]].forEach(([e,f],w)=>{const c=V(R[e][0],R[e][1],R[e][2]),o=c.clone().sub(V(R[f][0],R[f][1],R[f][2])).normalize().multiplyScalar(Math.min(R[e][3],R[e][4])*.22),j=pos.length;pos.push(c.clone().add(o));ctr.push(c.clone());for(let k=0;k<n;k++){const a=e*n+k,b=e*n+(k+1)%n;w?idx.push(a,b,j):idx.push(b,a,j)}});
    this.add(pos,idx,ctr,t)}
  ico(p,s,t=0){const S=Array.isArray(s)?s:[s,s,s],big=Math.max(...S),g=new THREE.SphereGeometry(1,big>.5?44:big>.15?24:12,big>.5?30:big>.15?16:8),a=g.attributes.position,pos=[];for(let i=0;i<a.count;i++)pos.push(V(a.getX(i)*S[0]+p[0],a.getY(i)*S[1]+p[1],a.getZ(i)*S[2]+(p[2]||0)));
    this.add(pos,[...g.index.array],V(p[0],p[1],p[2]||0),t);
    const q=this.prims[this.prims.length-1];const M=this.m[this.m.length-1],NM=new THREE.Matrix3().getNormalMatrix(M),N=g.attributes.normal,v=V(0,0,0);for(let i=0;i<a.count;i++){v.set(N.getX(i)/S[0],N.getY(i)/S[1],N.getZ(i)/S[2]).applyMatrix3(NM).normalize();q.N.set([v.x,v.y,v.z],i*3)}}
  fan(pts,t=0,lift=.05){const P=pts.map(p=>V(...p)),c=P.reduce((a,b)=>a.add(b),V(0,0,0)).divideScalar(P.length),nn=P[1].clone().sub(P[0]).cross(P[2].clone().sub(P[0])).normalize().multiplyScalar(Math.max(.045,lift)),n=P.length;
    const pos=[...P,...P.map(p=>p.clone().lerp(c,.35).addScaledVector(nn,.8)),...P.map(p=>p.clone().lerp(c,.35).addScaledVector(nn,-.8)),c.clone().add(nn),c.clone().sub(nn)],idx=[];
    for(let i=0;i<n;i++){const j=(i+1)%n;idx.push(i,j,n+j,i,n+j,n+i,n+i,n+j,3*n, j,i,2*n+j,i,2*n+i,2*n+j,2*n+j,2*n+i,3*n+1)}this.add(pos,idx,c,t)}
  tri(a,b,c,t){const M=this.m[this.m.length-1],P=[a,b,c].map(v=>v.clone().applyMatrix4(M)),n=P[1].clone().sub(P[0]).cross(P[2].clone().sub(P[0])).normalize();this.prims.push({P:P.flatMap(v=>[v.x,v.y,v.z]),N:new Float32Array([n.x,n.y,n.z,n.x,n.y,n.z,n.x,n.y,n.z]),idx:[0,1,2],t,fur:0})}
}
// ขน: ซ้อนเปลือกบางหลายชั้น วิธีเดียวกับหน้า "คริสต์มาสของน้องแอปเปิ้ล"
const furCache={};
function furMat(len,dens){const key=len+'_'+dens;if(furCache[key])return furCache[key];
  const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,alphaToCoverage:true,side:THREE.DoubleSide});m.userData={uLen:{value:len},uDens:{value:dens},uN:{value:12},uT};
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,m.userData);
    s.vertexShader='uniform float uLen,uN,uT;varying float vH;varying vec3 vR,vQ;\n'+s.vertexShader.replace('#include <begin_vertex>',`vH=(float(gl_InstanceID)+1.)/uN;vR=position;vQ=normal;
      vec3 transformed=position+normal*uLen*vH;transformed.y-=.3*uLen*vH*vH;transformed.x+=sin(uT*1.6+position.y*6.+position.z*4.)*uLen*.1*vH*vH;`);
    s.fragmentShader='uniform float uDens;varying float vH;varying vec3 vR,vQ;float vA;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      vec3 an=abs(vQ);vec2 q=an.y>an.x&&an.y>an.z?vR.xz:an.x>an.z?vR.zy:vR.xy;
      q=mat2(.8,.6,-.6,.8)*q*uDens*1.55;q+=vec2(sin(q.y*.83)+sin(q.y*.37+q.x*.21),cos(q.x*.71)+cos(q.x*.29-q.y*.33))*.55;
      float fw=max(length(dFdx(q)),length(dFdy(q)));
      vec2 id=floor(q);vec3 k=fract(sin(vec3(dot(id,vec2(127.1,311.7)),dot(id,vec2(269.5,183.3)),dot(id,vec2(419.2,371.9))))*43758.5453);
      float hh=vH/(.5+.5*k.x),d=length(fract(q)-.5-(k.yz-.5)*.5),r=.74*sqrt(max(0.,1.-hh));
      vA=smoothstep(r+.02,r-.16-fw*.3,d)*step(hh,1.);vA=mix(vA,(1.-vH)*.8,smoothstep(.45,1.2,fw));if(vA<.06)discard;
      diffuseColor.rgb*=mix(.82,1.1,vH)*(.93+.14*k.y);`).replace('#include <dithering_fragment>','#include <dithering_fragment>\n gl_FragColor.a=vA;')};
  m.customProgramCacheKey=()=>'fur';return furCache[key]=m}
const FN=12;
function build(prims,colour,par,furs){
  furs.forEach((f,fi)=>{const L=prims.filter(p=>p.fur==fi);if(!L.length)return;const P=[],N=[],C=[],I=[];let o=0;
    for(const q of L){for(const x of q.P)P.push(x);for(const x of q.N)N.push(x);for(let i=0;i<q.P.length;i+=3){const c=colour(q.t,q.P[i],q.P[i+1],q.P[i+2]);C.push(c.r,c.g,c.b)}for(const i of q.idx)I.push(i+o);o+=q.P.length/3}
    const set=g=>{g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);return g};
    par.add(new THREE.Mesh(set(new THREE.BufferGeometry()),new THREE.MeshStandardMaterial({vertexColors:true,roughness:f?1:.5,color:f?0xdadada:0xffffff,side:THREE.DoubleSide})));
    if(f){const g=set(new THREE.InstancedBufferGeometry());g.instanceCount=FN;g.boundingSphere=new THREE.Sphere(V(0,0,0),9);par.add(new THREE.Mesh(g,furMat(...f)))}})}

const HX=.8,HY=.74,HZ=.86,CY=1.66;
function onFace(b,z,y,k,f){const x=HX*Math.sqrt(Math.max(0,1-(y/HY)**2-(z/HZ)**2)),n=V(x/HX/HX,y/HY/HY,z/HZ/HZ).normalize().lerp(V(1,0,0),1-k).normalize();b.push([x,y,z],-Math.atan2(n.z,n.x),Math.asin(n.y));f();b.pop()}
function doll(b,o){
  const side=o.c[3]=='P'&&!o.both||o.prop=='banner',P=o.c[3]=='P',S=o.c[1]=='S',b0=b;b.heart=V(.25,.85,0);
  // ขาและรองเท้าปลายงอน
  both(s=>{const k=b.tr.n?-.07*(s+1.4):0;b.fur=0;b.loft([[0,.5,s*.15,.065],[k*.5,.28,s*.16,.06],[k,.12,s*.16,.06]],5);b.fur=1;b.ico([k+.03,.1,s*.16],[.15,.11,.13],2);b.loft([[k+.08,.09,s*.17,.1],[k+.25,.09,s*.18,.07],[k+.33,.17,s*.18,.045],[k+.27,.24,s*.18,.035]],2);
    b.fur=0;b.ico([k+.2,.18,s*.175],.045,3)});
  // ชุดกลีบหยัก
  b.fur=1;const fit=o.fit||'pants',R={coat:[.5,.34,0],robe:[.52,.2,0],dress:[.62,.36,.1],pants:[.42,.44,.05]}[fit],pos=[],ctr=[],idx=[],nu=60,nv=9;
  for(let j=0;j<=nv;j++)for(let i=0;i<nu;i++){const v=j/nv,a=i/nu*6.28319,c=Math.abs(Math.cos(a*4)),r=.2+(R[0]-.2)*Math.pow(v,.8)+R[2]*v*c,y=1.12+(R[1]+R[2]*1.3*(1-c)*v-1.12)*v;pos.push(V(Math.cos(a)*r,y,Math.sin(a)*r));ctr.push(V(0,y,0))}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*nu+i,c=j*nu+(i+1)%nu;idx.push(a,c,c+nu,a,c+nu,a+nu)}const e=pos.length;pos.push(V(0,R[1]+.12,0));ctr.push(V(0,R[1]+.3,0));for(let i=0;i<nu;i++)idx.push(nv*nu+(i+1)%nu,nv*nu+i,e);b.add(pos,idx,ctr,0);
  both(s=>b.ico([0,.99,s*.27],[.14,.13,.14],0));
  const X=y=>.2+(R[0]-.2)*Math.pow(Math.max(0,(1.12-y)/(1.12-R[1])),.8);
  if(fit=='coat'||fit=='robe'){b.fur=0;for(let i=0;i<3;i++){const y=.92-i*.16;b.ico([X(y)+.035,y,0],[.03,.042,.042],3)}}
  if(o.apron){b.fur=1;b.fan([[X(.98)+.03,.98,-.13],[X(.98)+.03,.98,.13],[X(.7)+.03,.7,.2],[X(.42)+.05,.42,.22],[X(.42)+.05,.42,-.22],[X(.7)+.03,.7,-.2]],1,.05)}
  if(o.belt){b.fur=0;const y=.8;b.loft([[0,y-.045,0,X(y)+.045],[0,y+.045,0,X(y)+.02]],3)}
  if(o.over){b.fur=0;both(s=>b.loft([[X(.7)+.02,.7,s*.13,.035],[X(.98)+.03,.98,s*.14,.035],[.02,1.13,s*.17,.035]],3));b.fur=1;b.ico([X(.68)+.02,.68,0],[.05,.09,.13],3)}
  if(o.cape){b.fur=1;b.loft([[-.12,1.1,0,.08,.24],[-.38,.8,0,.07,.42],[-.56,.42,0,.07,.55],[-.62,.24,0,.05,.55]],o.cape)}
  if(o.pack){b.fur=1;b.ico([-.46,.74,0],[.24,.33,.33],2);b.loft([[-.46,1.08,-.3,.09],[-.46,1.08,.3,.09]],3);if(o.pack==2){b.fur=0;b.ico([-.5,1.2,.5],.12,3);b.ico([-.62,.7,.32],.09,1)}}
  // ปกหรือผ้าพันคอ
  b.fur=1;if(o.scarf){for(let i=0;i<14;i++){const a=i/14*6.283;b.ico([Math.cos(a)*.27,1.08,Math.sin(a)*.29],[.12,.1,.12],i&1?1:3)}for(let i=0;i<5;i++)b.ico([.33+.035*i,.98-i*.09,.17],[.055,.07,.1],i&1?1:3)}
  else for(let i=0;i<9;i++){const a=i/9*6.283;b.ico([Math.cos(a)*.2,1.07,Math.sin(a)*.22],[.1,.06,.1],1)}
  // แขนเล็ก
  const hold=side?[.42,.8,1.02]:[.84,.6,0];
  both(s=>{const h=side?(s>0?[.4,.78,.98]:o.arm=='up'?[.22,.98,-1.02]:[.2,.62,-.72]):[.74,.6,s*Math.max(.15,(o.gap??.17)*1.05)],m=side?(s>0?[.22,.74,.68]:o.arm=='up'?[.12,.78,-.68]:[.08,.76,-.52]):[.42,.72,s*.42];
    b.fur=0;b.loft([[0,.97,s*.28,.055],[...m,.052],[...h,.05]],5);b.ico(h,[.085,.085,.085],5);b.ico([h[0]+.03,h[1]+.07,h[2]-s*.03],[.03,.05,.03],5)});
  b.fur=0;b.push(o.prop=='guitar'?[.38,-.26,0]:hold);b.scale(o.ps??(side?1.05:.88));PROP[o.prop](b,[0,0,0]);b.pop();
  // หัว
  b.push([0,CY,0],b.tr.p?-.1:0,0,b.tr.p?.11:0);b.fur=2;b.ico([0,0,0],[HX,HY,HZ],5);b.fur=0;
  both(s=>{onFace(b,s*.34,-.1,.6,()=>{b.eyeStart=b.prims.length;b.ico([0,0,0],[.12,.235,.225],4);b.ico([.085,-.0,-s*.02],[.06,.14,.13],8);b.ico([.135,.055,.035-s*.02],[.02,.045,.045],4);b.ico([.137,-.05,-.045-s*.02],[.015,.022,.022],4);
      [[.42,.1],[.75,.13],[1.1,.1]].forEach(([a,l])=>{const c=Math.cos(a)*s,q=Math.sin(a);b.loft([[.035,q*.225,c*.215,.018],[.06,q*(.225+l*.5),c*(.215+l*.6),.014],[.06,q*(.225+l)+.02,c*(.215+l*.85),.008]],8)});
      if(o.glass)ring(b,[.13,0,0],.27,.02,3,20)});
    onFace(b,s*.56,-.35,.9,()=>b.ico([.045,0,0],[.035,.07,.1],7))});
  onFace(b,0,-.4,.8,()=>{const w=.1+(o.smile??.045)*.8,h=.05;b.loft([[.045,h,-w,.018],[.07,-h*.5,-w*.55,.02],[.075,-h,0,.02],[.07,-h*.5,w*.55,.02],[.045,h,w,.018]],8)});
  b.scale(1.86);b.fur=3;
  if(o.hair=='long'){HAIR.shell(b,-.3);b.loft([[-.24,.1,0,.2,.42],[-.32,-.3,0,.15,.42],[-.34,-.52,0,.12,.36],[-.34,-.64,0,.04,.2]],6);both(s=>b.loft([[.1,.2,s*.44,.1,.06],[.08,-.2,s*.47,.09,.06],[.08,-.48,s*.43,.03]],6))}else if(o.hair)HAIR[o.hair](b);
  b.fur=o.hat=='goggles'?0:1;
  if(o.hat=='veil'){b.loft([[-.02,.24,0,.5],[-.02,.3,0,.49]],3);b.fur=0;star(b,.53,.27,0,.1);b.fur=1;b.loft([[-.28,.32,0,.24,.44],[-.44,-.15,0,.08,.5],[-.5,-.55,0,.04,.46]],1)}else if(o.hat)HAT[o.hat](b);b.pop();
}
// สีชุด, สีรอง
const WEAR=[['#5a4fb0','#ffd76a'],['#33508f','#ffe08a'],['#4fa3a0','#ffb347'],['#7b62c9','#ff9fb5'],['#c23b4e','#ffd05a'],['#40386e','#ffd98a'],['#7a3fae','#ff6f91'],['#d98836','#5fd0c0'],
['#7c86d8','#ffd34d'],['#a88be0','#ffe89a'],['#f2a0b8','#fff0c2'],['#8fc7e8','#ffe066'],['#ef7d57','#ffd35c'],['#f4b63f','#ff6b6b'],['#ff8fa8','#5cc9e6'],['#5cc4b4','#ffb3d1'],
['#5b87b5','#f2c14e'],['#e0b23c','#e8574a'],['#8dbb6a','#f7a8b8'],['#e39ab0','#ff7f6b'],['#3f6fb8','#ffcf4a'],['#f09a3e','#ffd84d'],['#f58ab0','#ff5f7a'],['#7fbf78','#ff9ac0'],
['#5f7f96','#ff9d4d'],['#d9634b','#ffd05a'],['#6fb4d9','#ff8a5c'],['#b58a5e','#e8574a'],['#ff6b57','#ffe04d'],['#a9824f','#ff9440'],['#e85a9a','#ffd84d'],['#a56be0','#ffb0d8']];
const HAIRC=['#3d2736','#96543a','#ee9dba','#5fb4c9','#f3d49a'],SKIN=['#ffdcc6','#f5c4a0','#d99b70','#b0724f','#83523d'];
function makePlush(ti,ai,sys,p,g,ctx){
  const code=PPL[ti][0],o=PPL[ti][ai+1][2],s1=sys==0,E=code[0]=='E',N=code[1]=='N',F=code[2]=='F',J=code[3]=='J',id=code+(ai+1),lk=LOOK[id],R=ctx.rnd(ti*97+ai*31+7);
  const b=new Soft({n:s1&&N,f:true,p:s1&&!J});doll(b,o);
  const box=new THREE.Box3(),v=V(0,0,0);b.prims.forEach(q=>{for(let i=0;i<q.P.length;i+=3)box.expandByPoint(v.set(q.P[i],q.P[i+1],q.P[i+2]))});
  const lo0=box.min.y,H0=Math.max(2.45,box.max.y-lo0),k=2.55/H0,cy=lo0+(box.max.y-lo0)/2;b.prims.forEach(q=>{for(let i=0;i<q.P.length;i+=3){q.P[i]*=k;q.P[i+1]=(q.P[i+1]-cy)*k;q.P[i+2]*=k}});const lo=(lo0-cy)*k,heart=V(b.heart.x*k,(b.heart.y-cy)*k,0);
  const w=WEAR[ti*2+ai],K=(x,y,q)=>new THREE.Color(x).lerp(new THREE.Color(y),q),c0=K(w[0],p.main[g],.18);
  const C=[c0,new THREE.Color('#fff6e6'),K(w[0],'#2c1a3a',.55),new THREE.Color(w[1]),new THREE.Color('#fffaf2'),new THREE.Color(SKIN[lk[0]]),new THREE.Color(HAIRC[lk[1]]),K(SKIN[lk[0]],'#ff6f92',.62),new THREE.Color('#2b1a1e')],gl=new THREE.Color('#fff2cf');
  const col=(t,x,y,z)=>{const c=C[t].clone();if(t==4||t==8||t==7)return c;if(t==5&&y>heart.y+.25){return c.multiplyScalar(.97+.05*Math.sin(x*5+z*3)*Math.sin(y*4))}
    c.multiplyScalar(.93+.12*Math.sin(x*4.3+z*2)*Math.sin(y*5+x*2));if(s1&&!E&&t<2){const d=1-Math.hypot(x-heart.x,y-heart.y,z)/.5;if(d>0)c.lerp(gl,d*.45)}return c};
  const root=new THREE.Group(),body=new THREE.Group(),fx=new THREE.Group();root.add(body,fx);root.userData={body,fx,float:s1&&N,spin:null,h:2.55,sway:true};
  const L=F?1.55:.75;build(b.prims,col,body,[null,[.05*L,F?34:46],[.024*L,F?46:58],[.062*L,F?28:42]]);
  const sp=(par,pos,s,a)=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:ctx.glowTex,color:p.glow,transparent:true,opacity:a,blending:THREE.AdditiveBlending,depthWrite:false}));m.position.copy(pos);m.scale.set(s,s,1);par.add(m);return m};
  const bit=(f,cols,par,fur=[.07,26])=>{const q=new Soft({f:true});q.fur=1;f(q);const cc=cols.map(c=>new THREE.Color(c));build(q.prims,(t,x,y,z)=>cc[t].clone().multiplyScalar(.92+.12*Math.sin(x*5+z*3)),par,[null,fur])};
  const mound=r=>bit(q=>{q.ico([0,lo-.2,0],[r,.22,r])},[new THREE.Color(p.main[(g+1)%4]).lerp(new THREE.Color(p.light),.25)],fx,[.09,22]);
  if(s1){
    if(N){bit(q=>{q.fur=0;ring(q,[0,lo-.36,0],.78,.02,0,40,'y')},[p.glow],fx);sp(fx,V(0,lo-.36,0),2.4,.3).scale.y=.6}else mound(1.2);
    if(E){const s=new THREE.Group();fx.add(s);root.userData.spin=s;bit(q=>{q.fur=0;for(let i=0;i<16;i++){const a=i/16*6.283,r=1.6+R()*.35,y=(R()-.45)*2.1;q.push([Math.cos(a)*r,y,Math.sin(a)*r],-a);i%3?q.ico([0,0,0],.03+R()*.035,i%2):star(q,0,0,0,.1+R()*.05,0);q.pop()}},['#ffe28a',p.light],s);sp(fx,V(0,.1,0),5,.26)}else sp(fx,V(-.5,.1,0),3.6,.3);
  }else{
    if(N)bit(q=>{for(let i=0;i<13;i++){const a=i/13*6.283,r=i&1?1:.66;q.ico([Math.cos(a)*r,lo-.2-R()*.08,Math.sin(a)*r],[.42,.24,.42],0)}q.ico([0,lo-.18,0],[.85,.2,.85],0)},['#fff8f4'],fx,[.08,22]);else mound(1.55);
    bit(q=>{for(let i=0;i<8;i++){const a=J?i/8*6.283+.39:R()*6.283,r=J?1.3:1+R()*.4,x=Math.cos(a)*r,z=Math.sin(a)*r,s=J?.8:.5+R()*.7;if(Math.cos(a)>.75&&!N)continue;
      if(N){q.fur=0;q.push([x,lo+(J?.28:.1+R()*1.5),z],-a);star(q,0,0,0,.11*s+.04,0);q.pop()}else if(i&1){q.fur=0;q.loft([[x,lo-.05,z,.05*s],[x,lo+.17*s,z,.045*s]],1);q.fur=1;q.ico([x,lo+.22*s,z],[.16*s,.1*s,.16*s],2)}else{q.fur=1;q.loft([[x,lo-.05,z,.2*s],[x,lo+.16*s,z,.24*s],[x,lo+.45*s,z,.13*s],[x,lo+.7*s,z,.02]],3)}}},['#ffe28a','#fff6e6','#f07a86',new THREE.Color('#5aa86a').lerp(new THREE.Color(p.main[1]),.25)],fx,[.05,30]);
    if(!E)bit(q=>{const P=[];for(let i=0;i<=11;i++){const a=i/11*Math.PI;P.push(q.ico([-.85,lo+Math.sin(a)*2.9-.1,Math.cos(a)*1.55],.27+.05*(i&1),i&1))}},N?['#fff8f4',K(p.light,p.main[g],.35)]:['#6fb072','#8cc47e'],fx,[.09,20]);else sp(fx,V(-1.1,.6,0),3.4,.22)}
  return root}
