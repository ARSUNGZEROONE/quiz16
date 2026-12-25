// ตัวละคร 3D: ยกมาจากหน้าเลือกคาแรคเตอร์ (ข้อมูลสัตว์ โทนสี และตัวปั้น)
THREE.ColorManagement.enabled=false;
const AT=[
['INTJ',['owl','นกฮูก','เฝ้ามองเงียบๆ เห็นภาพรวมในความมืด'],['crow','อีกา','ฉลาด วางแผนหลายชั้น ไม่ค่อยไว้ใจใคร']],
['INTP',['octopus','หมึกยักษ์','แปดหนวดเหมือนแปดความคิดที่ไปพร้อมกัน'],['bat','ค้างคาว','มองโลกกลับหัว หาทางด้วยวิธีของตัวเอง']],
['ENTJ',['lion','สิงโต','เดินเข้ามาแล้วทุกคนรู้ว่าใครนำ'],['eagle','นกอินทรี','เห็นเป้าหมายจากไกลแล้วพุ่งตรงไป']],
['ENTP',['fox','จิ้งจอก','ไหวพริบไว ชอบลองกติกาว่ายืดได้แค่ไหน'],['raccoon','แรคคูน','รื้อทุกอย่างออกดูเพราะอยากรู้']],
['INFJ',['deer','กวาง','นิ่ง อ่อนโยน เหมือนรู้อะไรบางอย่าง'],['whale','วาฬ','ลึก สงบ ส่งเสียงถึงคนที่อยู่ไกล']],
['INFP',['moth','ผีเสื้อกลางคืน','บอบบาง แต่บินหาแสงของตัวเองเสมอ'],['jellyfish','แมงกะพรุน','ล่องลอยในโลกของตัวเอง สว่างจากข้างใน']],
['ENFJ',['swan','หงส์','สง่า โอบคนอื่นไว้ใต้ปีก'],['crane','นกกระเรียน','กางปีกชวนทั้งฝูงให้เต้นไปด้วยกัน']],
['ENFP',['hummingbird','นกฮัมมิงเบิร์ด','พลังล้น แวะทุกดอกไม้ที่น่าสนใจ'],['otter','นาก','ทำทุกเรื่องให้เป็นเรื่องเล่น']],
['ISTJ',['turtle','เต่า','ช้าแต่ชัวร์ แบกความรับผิดชอบไว้บนหลัง'],['beaver','บีเวอร์','สร้างทีละท่อนจนเสร็จตามแผน']],
['ISFJ',['bear','หมี','ตัวใหญ่ใจดี ปกป้องคนของตัวเอง'],['sheep','แกะ','นุ่มนวล อยู่ใกล้แล้วสบายใจ']],
['ESTJ',['bull','กระทิง','หนักแน่น ตั้งใจแล้วเดินหน้า'],['rhino','แรด','ตรงไปตรงมา ไม่อ้อมค้อม']],
['ESFJ',['elephant','ช้าง','จำทุกคนได้ และดูแลทั้งโขลง'],['dog','สุนัข','ดีใจที่ได้เจอทุกคน']],
['ISTP',['snake','งู','นิ่ง ประหยัดแรง ขยับเมื่อถึงจังหวะ'],['panther','เสือดำ','เงียบ แม่น พึ่งตัวเอง']],
['ISFP',['redpanda','แพนด้าแดง','ขี้อาย แต่มีสีสันของตัวเอง'],['cat','แมว','อ่อนโยนในแบบที่ไม่ยอมให้ใครบังคับ']],
['ESTP',['cheetah','ชีตาห์','เร็ว กล้า คิดไปวิ่งไป'],['goat','แพะภูเขา','เห็นหน้าผาแล้วอยากลองปีน']],
['ESFP',['peacock','นกยูง','ทุกที่คือเวที'],['flamingo','ฟลามิงโก','โดดเด่น สนุกเมื่ออยู่กับเพื่อน']]];
// main = สีตัวของ 4 กลุ่ม NT, NF, SJ, SP
const P=[
{n:'กลางคืนใต้แสงจันทร์',css:['#0d1436','#18214f','#b4bde6','#cfe0ff'],top:'#0b1030',bot:'#4a4a9c',main:['#6a63c8','#8f7fd6','#4f78c4','#5a9ad0'],light:'#dfe6ff',dark:'#2a2f78',glow:'#d6ecff',eye:'#fff6cf',rock:'#343b7c'},
{n:'ป่าเรืองแสง',css:['#06231f','#0e3a33','#a5d3c5','#e6f58a'],top:'#04201d',bot:'#1f7a6c',main:['#2f9c94','#59b58a','#3d8f5e','#8fb54a'],light:'#d5f5dc',dark:'#0e4a48',glow:'#eaff7a',eye:'#fffbd0',rock:'#1c5a4c'},
{n:'ฟ้าก่อนรุ่งสาง',css:['#38244a','#533762','#e6c6d8','#ffd0b0'],top:'#4a3566',bot:'#dd8f96',main:['#a678c4','#dc86aa','#e59a80','#eeb478'],light:'#ffeade',dark:'#6b3f7c',glow:'#fff0c0',eye:'#ffffff',rock:'#8a5684'}];
const grp=c=>c[1]=='N'?(c[2]=='T'?0:1):(c[3]=='J'?2:3);
const S=PICK,T=S.kind=='a'?AT:HT;
const glowTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)})();
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;

function toGeo(tris,colour){const n=tris.length,p=new Float32Array(n*9),c=new Float32Array(n*9);tris.forEach((t,i)=>{const k=colour(t,i);for(let j=0;j<3;j++){p.set([t[j].x,t[j].y,t[j].z],i*9+j*3);c.set([k.r,k.g,k.b],i*9+j*3)}});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('color',new THREE.BufferAttribute(c,3));g.computeVertexNormals();return g}
const mat=()=>new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true,side:THREE.DoubleSide});

function make(ti,ai,sys,pal){if(S.kind=='p')return makePlush(ti,ai,sys,P[pal],grp(T[ti][0]),{rnd,glowTex});
  const code=T[ti][0],p=P[pal],s1=sys==0,E=code[0]=='E',N=code[1]=='N',F=code[2]=='F',J=code[3]=='J',R=rnd(ti*97+ai*31+7);
  const b=new Mesh3(s1?{n:N,f:F,p:!J}:{n:false,f:true,p:false});A[T[ti][ai+1][0]](b);
  const box=new THREE.Box3();b.tris.forEach(t=>{for(let j=0;j<3;j++)box.expandByPoint(t[j])});
  const sz=box.getSize(V(0,0,0)),ct=box.getCenter(V(0,0,0)),k=2.5/Math.max(sz.y,Math.hypot(sz.x,sz.z)*.88);
  b.tris.forEach(t=>{for(let j=0;j<3;j++)t[j].sub(ct).multiplyScalar(k)});const h=b.heart.sub(ct).multiplyScalar(k),H=sz.y*k,lo=-H/2;
  const C=[p.main[grp(code)],p.light,p.dark,p.glow,p.eye].map(x=>new THREE.Color(x)),g3=C[3],id=T[ti][ai+1][0],lk=LOOK[id];
  if(lk){const mix=(x,y,q)=>new THREE.Color(x).lerp(new THREE.Color(y),q);C.push(mix(['#ffd9c4','#eebb98','#cf946c','#a86c4c','#74483a'][lk[0]],p.main[grp(code)],.12),[mix(p.dark,'#140f28',.55),mix('#8a4f3c',p.dark,.2),mix(p.main[(grp(code)+1)%4],p.glow,.35),mix(p.main[(grp(code)+2)%4],'#ffffff',.1),mix(p.light,p.main[0],.25)][lk[1]]);C.push(C[5].clone().lerp(new THREE.Color('#f0506e'),.42))}
  const col=t=>{const y=((t[0].y+t[1].y+t[2].y)/3-lo)/H,c=C[t[3]].clone();if(t[3]==4)return c.multiplyScalar(1.9);
    c.multiplyScalar(t[3]==5?.95+R()*.05:.78+.36*y+R()*.16);
    if(s1&&!E){const d=t[0].distanceTo(h);const q=Math.max(0,1-d/(lk?.62:1.05));c.lerp(g3.clone().multiplyScalar(lk?1.15:1.5),q*q*(lk?.8:.95))}return c};
  const root=new THREE.Group(),body=new THREE.Group(),fx=new THREE.Group();root.add(body,fx);body.add(new THREE.Mesh(toGeo(b.tris,col),mat()));
  root.userData={body,fx,float:s1?N:false,spin:null};
  const sp=(par,pos,s,o)=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:p.glow,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false}));m.position.copy(pos);m.scale.set(s,s,1);par.add(m);return m};
  const bits=(f,tint,par)=>{const q=new Mesh3({f:false});f(q);const c0=new THREE.Color(tint),m=new THREE.Mesh(toGeo(q.tris,t=>(t[3]==1?C[1]:t[3]==3?C[3]:c0).clone().multiplyScalar(.8+R()*.35)),mat());par.add(m);return m};
  const rock=(r,y)=>bits(q=>{const L=[[y,r],[y-.12,r*1.08],[y-.34,r*.78],[y-.55,r*.35]],n=9,j=L.map(l=>Array.from({length:n},(_,i)=>{const a=i/n*6.283,w=l[1]*(.9+R()*.2);return V(Math.cos(a)*w,l[0],Math.sin(a)*w)}));
    for(let i=0;i<3;i++)for(let a=0;a<n;a++){const d=(a+1)%n;q.tri(j[i][a],j[i][d],j[i+1][d],0);q.tri(j[i][a],j[i+1][d],j[i+1][a],0)}for(let a=0;a<n;a++){q.tri(V(0,y,0),j[0][a],j[0][(a+1)%n],0);q.tri(V(0,y-.7,0),j[3][a],j[3][(a+1)%n],0)}},p.rock,fx);
  if(s1){
    if(N){const m=new THREE.Mesh(new THREE.RingGeometry(.75,.8,b.n+1),new THREE.MeshBasicMaterial({color:p.glow,transparent:true,opacity:.55,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.y=lo-.42;fx.add(m);const d=sp(fx,V(0,lo-.42,0),2.2,.28);d.scale.y=.6}
    else rock(1.3,lo+.02);
    if(E){const o=new THREE.Group();fx.add(o);root.userData.spin=o;bits(q=>{for(let i=0;i<22;i++){const a=i/22*6.283,r=1.75+R()*.35;q.ico([Math.cos(a)*r,(R()-.4)*1.9,Math.sin(a)*r],.03+R()*.055,3,0)}},p.glow,o).material=new THREE.MeshBasicMaterial({color:p.glow});sp(fx,V(0,.1,0),5.4,.34)}
    else sp(body,h,1.7,lk?.3:.5).material.depthTest=false;
  }else{
    if(N)bits(q=>{for(let i=0;i<13;i++){const a=i/13*6.283,r=i%2?1.05:.72;q.ico([Math.cos(a)*r,lo-.2-R()*.1,Math.sin(a)*r],[.42,.22,.42],1,1)}q.ico([0,lo-.2,0],[.9,.22,.9],1,1)},p.light,fx);else rock(1.6,lo+.02);
    bits(q=>{for(let i=0;i<8;i++){const a=J?i/8*6.283+.39:R()*6.283,r=J?1.38:.95+R()*.5,x=Math.cos(a)*r,z=Math.sin(a)*r,s=J?.8:.45+R()*.8;
      if(N)q.ico([x,lo+(J?.32:.1+R()*1.6),z],.075*s+.02,3,0);
      else if(i%2)q.ico([x,lo+.07,z],[.13*s,.12*s,.13*s],0,0);else q.loft([[x,lo,z,.16*s],[x,lo+.2*s,z,.2*s],[x,lo+.62*s,z,.01]],0,5)}},p.main[(grp(code)+2)%4],fx);
    if(!E)bits(q=>{const n=9,at=(i,r,w)=>{const g=(i/n)*Math.PI;return V(-1.05+w,lo-.1+Math.sin(g)*(H+.75)*r,Math.cos(g)*1.75*r)};for(let i=0;i<n;i++){const a=at(i,1,0),c=at(i+1,1,0),d=at(i,1.16,-.12),e=at(i+1,1.16,-.12),f=at(i,1,.55),g=at(i+1,1,.55);q.tri(a,c,e,0);q.tri(a,e,d,0);q.tri(d,e,g,0);q.tri(d,g,f,0);q.tri(f,g,c,0);q.tri(f,c,a,0)}},p.rock,fx);
    else sp(fx,V(-1.2,.6,0),3,.2);
  }
  root.userData.h=H;return root}

const pickOf=ti=>(S.kind=='a'?S.pick:S.ph)[ti];