// การ์ดผล 1080x1920 สำหรับสตอรี่: วิวที่คนเล่นสร้างไว้ + ตัวละคร 3D + ไทป์
{
const $=i=>document.getElementById(i),W=1080,H=1920;let file=null,busy=false;
const F='"Bai Jamjuree","Noto Sans Thai",sans-serif',F2='Anuphan,"Noto Sans Thai",sans-serif';
// ข้อความบนการ์ดและหน้าผล: 2 บรรทัดแรกบอกตัวตน 2 บรรทัดหลังเป็นข้อเตือนใจ
const ABOUT=window.ABOUT={
INTJ:['คิดล่วงหน้าไปไกล เห็นอะไรยังไม่ดีพอ','ก็วางแผนแก้ในหัวทันที','แค่ลืมบอกคนอื่น','ว่ากำลังคิดอะไรอยู่'],
INTP:['อยู่กับคำว่า "ทำไม" ได้ทั้งวัน','ชอบแกะทุกอย่างจนเข้าใจ','แต่บางเรื่องต้องลงมือก่อน','คำตอบถึงจะตามมา'],
ENTJ:['เห็นเป้าหมายแล้วกล้าตัดสินใจ','พาคนไปถึงที่หมายได้','ถ้าหันมาถามว่า "ไหวไหม" บ้าง','ทั้งทีมจะไปถึงพร้อมกัน'],
ENTP:['ไอเดียมาไม่หยุด','ชอบถามว่า "แล้วถ้ากลับกันล่ะ"','เริ่มไว้หลายเรื่องแล้ว','ลองเลือกสักเรื่องทำให้สุด'],
INFJ:['ได้ยินแม้แต่สิ่งที่คนอื่นไม่ได้พูด','ใครมีเรื่องหนักก็อยากมาหา','วันไหนตัวเองเหนื่อย','ก็เป็นฝ่ายเล่าบ้างได้'],
INFP:['มีโลกอีกใบอยู่ในหัว','อ่อนโยน และซื่อตรงกับใจตัวเอง','คำพูดบางคำที่เก็บมาคิดนาน','คนพูดอาจลืมไปแล้ว'],
ENFJ:['เห็นข้อดีของคนอื่นก่อนเจ้าตัว','แล้วเชียร์จนเขากล้าลอง','อย่าลืมแบ่งความใจดีนั้น','ให้ตัวเองด้วย'],
ENFP:['ตื่นเต้นกับทุกความเป็นไปได้','และทำให้คนรอบตัวอยากลุกตาม','แต่งานเก่าที่ค้างอยู่','ก็ยังรอเราเหมือนกัน'],
ISTJ:['รับปากแล้วทำจนเสร็จ','เรื่องสำคัญใครๆ ก็นึกถึงคนนี้ก่อน','เผื่อที่ว่างไว้ในแผนสักนิด','วันที่อะไรเปลี่ยนจะได้ไม่เหนื่อย'],
ISFJ:['จำได้ว่าใครชอบอะไร','แล้วดูแลให้แบบไม่ประกาศ','ถ้าอยากได้อะไรก็บอกบ้าง','คนอื่นเขาก็อยากดูแลกลับ'],
ESTJ:['งานวุ่นแค่ไหนก็จัดให้เข้าที่ได้','พูดตรงและทำจริง','เติมคำชมลงไปหน่อย','งานก็ยังเดินเหมือนเดิม'],
ESFJ:['เป็นคนที่ทำให้กลุ่มยังเป็นกลุ่ม','ใครเงียบไปก็รู้ก่อนเพื่อน','ไม่ต้องทำให้ทุกคนพอใจ','เขาก็รักอยู่ดี'],
ISTP:['นิ่งที่สุดตอนคนอื่นตกใจ','อะไรพังก็แกะแล้วซ่อมจนใช้ได้','เวลาหายไปเงียบๆ','ส่งข้อความบอกสักคำก็พอ'],
ISFP:['บอกความรู้สึกผ่านสิ่งที่ทำ','มากกว่าคำพูด และรักอิสระ','แต่เรื่องที่อยากได้จริงๆ ต้องพูด','คนอื่นถึงจะรู้'],
ESTP:['คนอื่นยังชั่งใจอยู่ คนนี้ลงไปลองแล้ว','อยู่ด้วยไม่มีเบื่อ','หยุดคิดสักสิบวินาทีก่อน','ก็ยังเร็วกว่าใครอยู่ดี'],
ESFP:['มาถึงเมื่อไหร่','บรรยากาศก็สนุกขึ้นเมื่อนั้น','ส่วนเรื่องหนักของตัวเอง','ไม่ต้องยิ้มรับคนเดียวก็ได้']};
async function paint(ty,name){
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),w=window.characterInfo?.(ty);
  const view=await viewPicture(W,H,125);x.fillStyle='#000';x.fillRect(0,0,W,H); // พื้นดำจำเป็น ไม่งั้นขนกึ่งโปร่งจะเพี้ยนเป็นสีเทา

  let ok=false;try{ok=!!window.cardShot&&cardShot(view,W,H,x)}catch(e){console.error(e)}
  if(!ok)x.drawImage(view,0,0);
  const say=(t,y,font,col,sp='0px')=>{x.font=font;x.fillStyle=col;x.letterSpacing=sp;x.textAlign='center';x.shadowColor='rgba(8,12,40,.55)';x.shadowBlur=18;
    const m=x.measureText(t).width;x.save();x.translate(W/2,y);if(m>940)x.scale(940/m,940/m);x.fillText(t,0,0);x.restore()};
  await Promise.all([`700 200px ${F}`,`600 60px ${F2}`,`400 40px ${F2}`].map(f=>document.fonts.load(f,'กAไ').catch(()=>{})));
  say(ty,526,`700 220px ${F}`,'#fff2cf','6px');
  say(name,610,`700 64px ${F}`,'#eef1ff');
  if(w)say(w[1],684,`400 42px ${F2}`,'#cfe0ff');
  ABOUT[ty].forEach((t,i)=>say(t,[1472,1526,1586,1640][i],`${i<2?600:400} 42px ${F2}`,i<2?'#eef1ff':'#fff2cf'));
  if(PICK.credit)say(PICK.credit,1886,`400 36px ${F2}`,'#cfe0ff');
  return c}
window.openCard=async(ty,name,btn)=>{
  if(busy)return;busy=true;const old=btn.textContent;btn.textContent='กำลังทำการ์ด…';await new Promise(r=>setTimeout(r,40));
  try{
    const c=await paint(ty,name);$('cardimg').src=c.toDataURL('image/jpeg',.92);$('cardimg').alt=`การ์ดผล ${ty} ${name}`;
    const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.92));file=new File([b],`${ty}.jpg`,{type:'image/jpeg'});
    // ปุ่มแชร์และบันทึกใช้ได้เมื่อหน้าเปิดบนเว็บของตัวเอง ในหน้า claude.ai ให้กดค้างหรือแคปแทน
    let top=false;try{top=window.top===window.self}catch(e){}
    $('cshare').hidden=!(top&&navigator.canShare?.({files:[file]}));$('csave').hidden=!top;
    $('card').showModal();btn.textContent=old;stat('card','เปิดการ์ด')}
  catch(e){console.error(e);btn.textContent='ทำการ์ดไม่ได้ ลองแคปหน้าจอแทน'}
  busy=false};
$('cshare').onclick=()=>navigator.share({files:[file]}).catch(()=>{});
$('csave').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
$('cclose').onclick=()=>$('card').close();
}
