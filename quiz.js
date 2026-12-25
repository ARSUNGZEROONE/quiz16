// ควิซ: คำถามและการคิดคะแนนชุดเดิม + วิวกลางคืนที่เปลี่ยนตามคำตอบ
{
const $=i=>document.getElementById(i);
// แกน, คำถาม, ตัวเลือกฝั่ง E S T J, ตัวเลือกฝั่ง I N F P
const Q=[
['EI','ทำงานหนักมาทั้งสัปดาห์ วันเสาร์นี้ว่างพอดี อยากใช้ยังไง?','ชวนเพื่อนออกไปกินข้าว เดินเล่น เจอคนแล้วหายเหนื่อย','อยู่ห้อง ทำสิ่งที่ชอบคนเดียว ไม่ต้องคุยกับใคร'],
['SN','มีคนแนะนำแอปใหม่ที่ไม่เคยใช้ อยากรู้อะไรก่อน?','ใช้ยังไง ช่วยเรื่องอะไรในชีวิตตอนนี้ได้บ้าง','แนวคิดของมันคืออะไร แล้วเอาไปทำอะไรแปลกๆ ได้อีก'],
['TF','เพื่อนโทรมาร้องไห้เพราะโดนหัวหน้าดุ ประโยคแรกที่จะพูดคือแนวไหน?','เกิดอะไรขึ้น เล่ามาทีละขั้น จะได้ช่วยคิดว่าแก้ยังไง','เหนื่อยแย่เลย อยากระบายอะไรระบายมาได้เลยนะ'],
['JP','อีกสองสัปดาห์จะไปเที่ยวต่างจังหวัด ตอนนี้เตรียมไปถึงไหน?','จองที่พักแล้ว มีลิสต์ว่าวันไหนไปที่ไหน','รู้แค่ว่าจะไปจังหวัดไหน ที่เหลือไปดูหน้างาน'],
['EI','ไปงานวันเกิดที่รู้จักแค่เจ้าของงาน ครึ่งชั่วโมงแรกทำอะไร?','เดินไปแนะนำตัว คุยกับคนโต๊ะข้างๆ','หามุมนั่งสบายๆ ดูบรรยากาศ รอให้มีคนเข้ามาคุย'],
['SN','เพื่อนถามว่าหนังที่เพิ่งดูเป็นยังไง จะเล่าแบบไหน?','เล่าว่าใครทำอะไร เกิดอะไรขึ้นก่อนหลัง ฉากไหนเด่น','เล่าว่าหนังพูดถึงอะไร แล้วทำให้นึกถึงเรื่องอื่นยังไง'],
['TF','เพื่อนร่วมทีมส่งงานที่ยังไม่ดีมาให้ดู และเขาตั้งใจทำมาก จะบอกยังไง?','บอกตรงๆ ว่าจุดไหนต้องแก้ เพราะอะไร งานจะได้ดีขึ้น','ชมส่วนที่ดีก่อน แล้วค่อยๆ บอก ระวังไม่ให้เสียกำลังใจ'],
['JP','ได้งานชิ้นใหญ่ มีเวลาทำหนึ่งเดือน มักจะเป็นแบบไหน?','แบ่งงานเป็นส่วนๆ แล้วทยอยทำตั้งแต่สัปดาห์แรก','คิดวนๆ ไปก่อน แล้วมาลุยจริงตอนใกล้ส่ง'],
['EI','มีปัญหาที่คิดไม่ตก ทำยังไงถึงจะคิดออก?','หาคนคุยด้วย พูดออกมาแล้วเริ่มเห็นทาง','เดินคนเดียว เขียน หรือนั่งเงียบๆ จนตกผลึก'],
['SN','ต้องเรียนทักษะใหม่ เรียนแบบไหนเข้าใจเร็วกว่า?','มีตัวอย่างจริงและขั้นตอนชัดเจนให้ทำตาม','เข้าใจหลักการใหญ่ก่อน แล้วไปลองผสมเอง'],
['TF','กลุ่มเลือกร้านอาหาร ร้านที่คุ้มที่สุดมีคนหนึ่งไม่ชอบ จะเลือกยังไง?','ไปร้านที่คุ้มที่สุด เพราะส่วนใหญ่ได้ประโยชน์','เปลี่ยนไปร้านที่ทุกคนกินได้ แม้จะคุ้มน้อยกว่า'],
['JP','นัดกันไว้แล้ว แต่เพื่อนขอเปลี่ยนแผนก่อนออกจากบ้านหนึ่งชั่วโมง รู้สึกยังไง?','เสียจังหวะ เพราะเตรียมทุกอย่างไว้แล้ว','ไม่เป็นไร เผลอๆ แผนใหม่สนุกกว่า'],
['EI','เรื่องส่วนตัวของตัวเอง คนรอบข้างรู้แค่ไหน?','รู้กันเยอะ เพราะเล่าให้ฟังเป็นปกติ','รู้ไม่กี่คน ต้องสนิทจริงๆ ถึงจะเล่า'],
['SN','นั่งรถนานๆ โดยไม่มีมือถือ ในหัวมักมีอะไร?','สิ่งที่เห็นข้างทาง หรือเรื่องที่ต้องทำวันนี้','เรื่องสมมติ อนาคต หรือไอเดียที่โยงกันไปเรื่อยๆ'],
['TF','ทะเลาะกับคนใกล้ตัว สิ่งที่คาใจที่สุดคืออะไร?','ใครพูดถูก และเหตุผลข้อไหนไม่สมเหตุสมผล','เขารู้สึกยังไง และเรายังโอเคกันอยู่ไหม'],
['JP','โต๊ะทำงานหรือไฟล์ในเครื่องเป็นแบบไหน?','มีที่ของมัน แยกหมวดไว้ หาเจอทันที','กองๆ ไว้ แต่รู้ว่าอะไรอยู่ตรงไหน'],
['EI','ทำงานกลุ่มยาวทั้งวันจนเย็น เพื่อนชวนไปต่อ ตอบว่าอะไร?','ไปสิ กำลังสนุก','ขอกลับก่อน วันนี้ใช้พลังกับคนไปหมดแล้ว'],
['SN','จะซื้อของชิ้นใหญ่ เชื่ออะไรมากที่สุด?','สเปก รีวิวจากคนใช้จริง และการได้ลองเอง','ความรู้สึกว่าใช่ และภาพว่ามันจะเปลี่ยนชีวิตเรายังไง'],
['TF','ได้คำชมแบบไหนแล้วดีใจกว่า?','เก่งมาก คิดได้ขาดและแก้ปัญหาตรงจุด','อยู่ด้วยแล้วสบายใจ ขอบคุณที่ใส่ใจกัน'],
['JP','ต้องตัดสินใจเรื่องสำคัญ แต่ยังมีเวลาอีกหลายวัน ทำยังไง?','รีบตัดสินใจให้จบ จะได้ไม่ค้างในหัว','เปิดไว้ก่อน เผื่อมีข้อมูลหรือตัวเลือกที่ดีกว่า']];
const X={
EI:['EI','ถ้าเลือกได้อย่างเดียวไปตลอดเดือนนี้ เอาแบบไหน?','มีคนอยู่ด้วยเกือบทุกวัน','มีเวลาอยู่คนเดียวเกือบทุกวัน'],
SN:['SN','ถ้าต้องเลือก อยากให้คนมองว่าเป็นคนแบบไหน?','อยู่กับความจริง ทำได้จริง','ช่างคิด มองเห็นสิ่งที่คนอื่นไม่เห็น'],
TF:['TF','ถ้าต้องเลือก ยอมเป็นแบบไหนมากกว่า?','พูดความจริงแล้วเขาเสียใจ','ถนอมน้ำใจแล้วไม่ได้พูดทั้งหมด'],
JP:['JP','วันหยุดยาวแบบไหนดีกว่า?','รู้ล่วงหน้าว่าแต่ละวันทำอะไร','ว่างโล่ง ตื่นมาค่อยคิด']};
const L={
E:['ได้พลังจากผู้คน','เจอคนแล้วมีแรง คิดออกตอนได้พูดคุย'],I:['ได้พลังจากการอยู่คนเดียว','ชอบวงเล็กๆ และต้องมีเวลาเงียบๆ ไว้ชาร์จแบต'],
S:['มองสิ่งที่จับต้องได้','เชื่อสิ่งที่เห็นและเคยลองจริง ใส่ใจรายละเอียดตรงหน้า'],N:['มองความเป็นไปได้','ชอบภาพรวม ไอเดีย และคิดต่อว่าจะเป็นอะไรได้อีก'],
T:['ตัดสินด้วยเหตุผล','ดูว่าอะไรสมเหตุสมผลก่อน แล้วค่อยดูความรู้สึก'],F:['ตัดสินด้วยความรู้สึก','นึกถึงใจคนและสิ่งที่ตัวเองให้คุณค่าก่อน'],
J:['ชอบวางแผน','สบายใจเมื่อรู้ว่าจะเกิดอะไร และทำเสร็จก่อนเวลา'],P:['ชอบยืดหยุ่น','เปิดทางเลือกไว้ก่อน ปรับตามหน้างานได้']};
// ชื่อ, ตัวตน, ข้อเตือนใจ ใช้ตอนคัดลอกผล (ถ้าแก้คำ ให้แก้ ABOUT ใน card.js ด้วย)
const T={
INTJ:['นักวางกลยุทธ์','คิดล่วงหน้าไปไกล เห็นอะไรยังไม่ดีพอก็วางแผนแก้ในหัวทันที','แค่ลืมบอกคนอื่นว่ากำลังคิดอะไรอยู่'],
INTP:['นักคิด','อยู่กับคำว่า "ทำไม" ได้ทั้งวัน ชอบแกะทุกอย่างจนเข้าใจ','แต่บางเรื่องต้องลงมือก่อน คำตอบถึงจะตามมา'],
ENTJ:['ผู้นำ','เห็นเป้าหมายแล้วกล้าตัดสินใจ พาคนไปถึงที่หมายได้','ถ้าหันมาถามว่า "ไหวไหม" บ้าง ทั้งทีมจะไปถึงพร้อมกัน'],
ENTP:['นักโต้แย้ง','ไอเดียมาไม่หยุด ชอบถามว่า "แล้วถ้ากลับกันล่ะ"','เริ่มไว้หลายเรื่องแล้ว ลองเลือกสักเรื่องทำให้สุด'],
INFJ:['ผู้ให้คำปรึกษา','ได้ยินแม้แต่สิ่งที่คนอื่นไม่ได้พูด ใครมีเรื่องหนักก็อยากมาหา','วันไหนตัวเองเหนื่อย ก็เป็นฝ่ายเล่าบ้างได้'],
INFP:['นักฝัน','มีโลกอีกใบอยู่ในหัว อ่อนโยน และซื่อตรงกับใจตัวเอง','คำพูดบางคำที่เก็บมาคิดนาน คนพูดอาจลืมไปแล้ว'],
ENFJ:['ผู้สร้างแรงบันดาลใจ','เห็นข้อดีของคนอื่นก่อนเจ้าตัว แล้วเชียร์จนเขากล้าลอง','อย่าลืมแบ่งความใจดีนั้นให้ตัวเองด้วย'],
ENFP:['นักรณรงค์','ตื่นเต้นกับทุกความเป็นไปได้ และทำให้คนรอบตัวอยากลุกตาม','แต่งานเก่าที่ค้างอยู่ก็ยังรอเราเหมือนกัน'],
ISTJ:['คนเจ้าระเบียบ','รับปากแล้วทำจนเสร็จ เรื่องสำคัญใครๆ ก็นึกถึงคนนี้ก่อน','เผื่อที่ว่างไว้ในแผนสักนิด วันที่อะไรเปลี่ยนจะได้ไม่เหนื่อย'],
ISFJ:['ผู้ปกป้อง','จำได้ว่าใครชอบอะไร แล้วดูแลให้แบบไม่ประกาศ','ถ้าอยากได้อะไรก็บอกบ้าง คนอื่นเขาก็อยากดูแลกลับ'],
ESTJ:['ผู้บริหาร','งานวุ่นแค่ไหนก็จัดให้เข้าที่ได้ พูดตรงและทำจริง','เติมคำชมลงไปหน่อย งานก็ยังเดินเหมือนเดิม'],
ESFJ:['ผู้ดูแล','เป็นคนที่ทำให้กลุ่มยังเป็นกลุ่ม ใครเงียบไปก็รู้ก่อนเพื่อน','ไม่ต้องทำให้ทุกคนพอใจ เขาก็รักอยู่ดี'],
ISTP:['ช่างฝีมือ','นิ่งที่สุดตอนคนอื่นตกใจ อะไรพังก็แกะแล้วซ่อมจนใช้ได้','เวลาหายไปเงียบๆ ส่งข้อความบอกสักคำก็พอ'],
ISFP:['ศิลปิน','บอกความรู้สึกผ่านสิ่งที่ทำมากกว่าคำพูด และรักอิสระ','แต่เรื่องที่อยากได้จริงๆ ต้องพูด คนอื่นถึงจะรู้'],
ESTP:['นักลุย','คนอื่นยังชั่งใจอยู่ คนนี้ลงไปลองแล้ว อยู่ด้วยไม่มีเบื่อ','หยุดคิดสักสิบวินาทีก่อน ก็ยังเร็วกว่าใครอยู่ดี'],
ESFP:['นักสร้างความบันเทิง','มาถึงเมื่อไหร่บรรยากาศก็สนุกขึ้นเมื่อนั้น','ส่วนเรื่องหนักของตัวเอง ไม่ต้องยิ้มรับคนเดียวก็ได้']};
let s={v:2,a:[]};
const sum=k=>list().reduce((n,q,i)=>n+(q[0]===k?(s.a[i]||0):0),0);
function list(){ // คู่ไหนเสมอหลังครบทุกข้อ จะมีข้อตัดสินเพิ่ม
  if(s.a.length<Q.length)return Q;
  return Q.concat(['EI','SN','TF','JP'].filter(k=>Q.reduce((n,q,i)=>n+(q[0]===k?s.a[i]:0),0)===0).map(k=>X[k]));
}

const KS=['EI','SN','TF','JP'];
// ---------- วิว: ของสำคัญอยู่กลางภาพ (120-480) ขอบซ้ายขวายืดตามจอ ----------
const PAL=[{top:'#0b1030',bot:'#4a4a9c',far:'#3a3f8c',mid:'#29307a',dark:'#1a2258',css:['#0d1436','#1d2760','#b4bde6','#cfe0ff']},
{top:'#04201d',bot:'#1f7a6c',far:'#1b6458',mid:'#144d44',dark:'#0c3730',css:['#06231f','#12463d','#a5d3c5','#e6f58a']},
{top:'#4a3566',bot:'#dd8f96',far:'#9c6890',mid:'#75507f',dark:'#523a66',css:['#38244a','#5c3f6d','#e6c6d8','#ffd0b0']}][PICK.pal];
['--bg','--panel','--dim','--acc'].forEach((n,i)=>document.documentElement.style.setProperty(n,PAL.css[i]));
const STARS=[[142,58],[158,112],[176,30],[192,78],[210,46],[226,100],[240,22],[254,66],[268,116],[282,40],[296,84],[310,24],[324,62],[338,108],[350,36],[362,80],[448,28],[462,96],[384,118],[430,122]].map(([x,y])=>[x,y<44?y+24:y]);
const flower=(x,y,c)=>`<path d="M${x} ${y}V236" stroke="#5fae9a" stroke-width="3"/><circle cx="${x}" cy="${y}" r="22" fill="url(#gl0)"/>`+[0,72,144,216,288].map(d=>`<circle cx="${x}" cy="${y-8}" r="6.5" fill="${c}" transform="rotate(${d} ${x} ${y})"/>`).join('')+`<circle cx="${x}" cy="${y}" r="5" fill="#ffe28a"/>`;
$('pic').innerHTML=`<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${PAL.top}"/><stop offset="1" stop-color="${PAL.bot}"/></linearGradient>
<linearGradient id="way" gradientUnits="userSpaceOnUse" x1="0" y1="213" x2="0" y2="320"><stop offset="0" stop-color="#7a84d2"/><stop offset="1" stop-color="${PAL.css[0]}"/></linearGradient>
<radialGradient id="gl0"><stop offset="0" stop-color="#fff2cf" stop-opacity=".7"/><stop offset="1" stop-color="#fff2cf" stop-opacity="0"/></radialGradient></defs>
<rect x="-900" y="-1500" width="2400" height="1200" fill="${PAL.top}"/><rect x="-900" y="-400" width="2400" height="700" fill="url(#sky)"/>
${Array.from({length:110},(_,i)=>`<circle cx="${(i*397)%1900-650}" cy="${(i*83)%690-540}" r="${1+i%3*.4}" fill="#cfd6ff" opacity=".5"/>`).join('')}
${STARS.map(p=>`<path class="st" transform="translate(${p})" d="M0-5L1.4-1.4L5 0L1.4 1.4L0 5L-1.4 1.4L-5 0L-1.4-1.4Z"/>`).join('')}
<g data-k="M"><circle cx="405" cy="66" r="24" fill="#fff2cf"/></g>
<g data-k="I"><path d="M409 42A24 24 0 1 0 429 70A21 21 0 1 1 409 42Z" fill="#fff2cf"/></g>
<g data-k="E"><circle cx="405" cy="66" r="78" fill="url(#gl0)"/><circle cx="405" cy="66" r="30" fill="#fff2cf"/></g>
<path d="M-900 180C-600 130-300 200 0 176S220 152 330 160S560 190 760 160S1200 150 1500 180V900H-900Z" fill="${PAL.far}"/>
<g data-k="S"><path d="M110 212L190 88L276 212Z" fill="#59549f"/><path d="M190 88L276 212H204Z" fill="#433f88"/><path d="M190 88L168 122L182 116L192 128L204 116L214 122Z" fill="#eef1ff"/></g>
<g data-k="N"><ellipse cx="195" cy="118" rx="80" ry="34" fill="url(#gl0)"/><path d="M140 108H250Q240 134 208 146Q196 162 186 144Q152 134 140 108Z" fill="#5b4a86"/><path d="M134 109Q146 88 172 95Q192 78 216 93Q246 86 256 109Z" fill="#5fae9a"/><path d="M196 92V70" stroke="#3b2f63" stroke-width="4"/><circle cx="196" cy="64" r="14" fill="#8f7fd6"/></g>
<path d="M-900 205C-500 170-200 170 60 196S300 206 420 186S700 178 900 196S1300 190 1500 200V900H-900Z" fill="${PAL.mid}"/>
<g data-k="T"><circle cx="408" cy="186" r="46" fill="url(#gl0)"/><path d="M376 164H440V222H376Z" fill="#6a63c8"/><path d="M420 164H440V222H420Z" fill="#524ba8"/><path d="M367 166L408 134L449 166Z" fill="#2a2f78"/><path d="M388 176H406V194H388Z" fill="#ffe28a"/><path d="M396 176H398V194H396ZM388 184H406V186H388Z" fill="#6a63c8"/></g>
<path d="M-900 226C-500 200-100 232 140 220S420 204 600 214S1100 232 1500 214V900H-900Z" fill="${PAL.css[0]}"/>
<g data-k="J"><path d="M295 213H305L420 400H180Z" fill="url(#way)"/></g>
<g data-k="P"><path d="M297 213C326 218 274 224 280 233C286 243 330 246 306 272C296 300 262 340 230 400H440C420 350 352 310 350 272C372 242 306 238 303 230C301 224 334 218 304 213Z" fill="url(#way)"/></g>
<g data-k="F">${flower(368,200,'#ff9fb5')+flower(392,186,'#eef1ff')+flower(416,198,'#ff9fb5')+flower(438,188,'#eef1ff')}</g>`;
function fit(){const w=$('pic').clientWidth,h=$('pic').clientHeight;if(!w||!h)return;const a=w/h,vw=Math.max(255*a,340),vh=vw/a;$('pic').setAttribute('viewBox',`${300-vw/2} ${255-vh} ${vw} ${vh}`)}
const ro=new ResizeObserver(fit);ro.observe($('pic'));fit();
function draw(){
  KS.forEach(k=>{const v=sum(k);[...k].forEach((c,i)=>$('pic').querySelector(`[data-k=${c}]`).classList.toggle('on',i?v<0:v>0))});
  $('pic').querySelector('[data-k=M]').classList.toggle('on',sum('EI')===0);
  $('pic').querySelectorAll('.st').forEach((e,i)=>e.classList.toggle('lit',i<s.a.length))}

// ถ่ายวิวเป็นภาพ ให้ฉาก 3D ใช้เป็นพื้นหลัง (ขนต้องมีพื้นหลังทึบถึงจะไม่โปร่ง)
window.viewPicture=async(cw,ch,up=0)=>{
  fit();const v=$('pic'),n=v.cloneNode(true),w=cw||v.clientWidth,h=ch||v.clientHeight,k=cw?1:Math.min(devicePixelRatio||1,2);
  if(cw){const vh=340*ch/cw;n.setAttribute('viewBox',`130 ${382-vh+up*340/cw} 340 ${vh}`)}
  n.setAttribute('xmlns','http://www.w3.org/2000/svg');n.setAttribute('width',w*k);n.setAttribute('height',h*k);
  n.querySelectorAll('[data-k]').forEach(g=>g.classList.contains('on')||g.remove());
  n.querySelectorAll('.st').forEach(e=>e.setAttribute('fill','#fff2cf'));
  const i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(n));await i.decode();
  const c=document.createElement('canvas');c.width=w*k;c.height=h*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);return c};

// ---------- ตัวละคร ----------
let now=null;
function character(ty){
  now=ty;const m=$('msg');
  if(!ty){window.stopCharacter?.();$('gl').hidden=true;m.hidden=true;$('stage').className='';return}
  $('stage').className='end';$('gl').hidden=false;m.hidden=false;m.textContent='กำลังเดินมาหา…';
  setTimeout(async()=>{if(now!==ty)return;
    if(!window.showCharacter){if(failed)m.textContent='เครื่องนี้เปิดภาพ 3D ไม่ได้ แต่อ่านผลด้านล่างได้ตามปกติ';return}
    try{await showCharacter(ty,()=>now===ty);if(now!==ty)return;m.hidden=true;name(ty)}catch(e){console.error(e);if(now!==ty)return;$('gl').hidden=true;m.textContent='เครื่องนี้เปิดภาพ 3D ไม่ได้ แต่อ่านผลด้านล่างได้ตามปกติ'}},60)}
let failed=false;
const who=ty=>window.characterInfo?.(ty);
function name(ty){const w=who(ty),e=$('who');if(w&&e)e.textContent=`${w[1]}: `}
addEventListener('character-ready',()=>now&&character(now));
addEventListener('load',()=>{failed=!window.showCharacter;if(failed&&now)character(now)});

function show(focus){
  const intro=!s.go&&!s.a.length;
  if(intro){if(now)character(null);$('quiz').hidden=$('result').hidden=true;$('stage').className='intro';draw();flock.start();if(focus)$('start').focus({preventScroll:true});return}
  flock.stop();if($('stage').classList.contains('intro'))$('stage').className='';
  const l=list(),i=s.a.length,done=i>=l.length;
  $('quiz').hidden=done;$('result').hidden=!done;draw();
  if(!done){
    if(now)character(null);
    const q=l[i];
    $('count').textContent=i<Q.length?`ข้อ ${i+1} จาก ${Q.length}`:'ข้อตัดสิน เพราะคะแนนเสมอกัน';
    $('bar').firstChild.style.width=Math.min(100,i/Q.length*100)+'%';
    $('q').textContent=q[1];
    const o=[[q[2],1],[q[3],-1]];if((i>>2)%2)o.reverse();if(i<Q.length)o.push(['กลางๆ / ไม่แน่ใจ',0]);
    $('opts').innerHTML=o.map(([t,v])=>`<button data-v="${v}"${v?'':' class="mid"'}>${t}</button>`).join('');
    $('back').hidden=!i;if(focus)$('q').focus({preventScroll:true});
  }else{
    const ty=KS.map(k=>k[sum(k)>0?0:1]).join(''),r=T[ty],near=KS.filter(k=>Math.abs(sum(k))===1);
    $('result').innerHTML=`<div class="head"><h2 id="type" tabindex="-1">${ty}</h2><h2>${r[0]}</h2><p class="about"><span><i id="who"></i>${ABOUT[ty].join('</span> <span>')}</span></p><button id="mkcard" class="go">บันทึกรูป</button></div>`+
    [...ty].map(c=>`<div class="ax"><b>${c}</b><div><strong>${L[c][0]}</strong><p>${L[c][1]}</p></div></div>`).join('')+
    (near.length?`<p>ตัวที่ยังก้ำกึ่ง: ${near.map(k=>k[0]+'/'+k[1]).join(', ')}</p>`:'')+
    `<div class="row"><button id="copy" class="plain">คัดลอกผล</button><button id="again" class="plain">เล่นใหม่</button><button id="undo" class="plain">แก้ข้อล่าสุด</button></div>`;
    name(ty);character(ty);
    $('mkcard').onclick=e=>openCard(ty,r[0],e.currentTarget);
    $('copy').onclick=async()=>{let m='คัดลอกแล้ว';const w=who(ty);try{await navigator.clipboard.writeText(`เราได้ ${ty} (${r[0]})${w?' ตัวละคร: '+w[1]:''} ${r[1]} ${r[2]}`)}catch(e){m='คัดลอกไม่ได้ ลองแคปหน้าจอแทน'}$('copy').textContent=m};
    $('again').onclick=()=>{s={v:2,a:[]};show(1);scrollTo(0,0)};$('undo').onclick=()=>{s.a.pop();show(1);scrollTo(0,0)};
    if(focus){stat('finish','เล่นจบ');stat('type-'+ty,'ได้ '+ty);$('type').focus({preventScroll:true});scrollTo(0,0)}
  }
}
$('start').onclick=()=>{stat('start','เริ่มเล่น');$('stage').classList.add('go');flock.scatter(()=>{s.go=1;show(1);scrollTo(0,0)})};
$('opts').onclick=e=>{const b=e.target.closest('button');if(b){s.a.push(+b.dataset.v);show(1)}};
$('back').onclick=()=>{s.a.pop();show(1)};
const hot=window.claude?.hot,start=d=>{if(d?.v===2&&Array.isArray(d.a))s={v:2,a:d.a,go:d.go};show()};
hot?.snapshot?.(()=>s);show();
hot?.ready?hot.ready(start):start(hot?.data);
}
