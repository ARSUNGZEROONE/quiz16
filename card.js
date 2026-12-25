// การ์ดผล 1080x1920 สำหรับสตอรี่: วิวที่คนเล่นสร้างไว้ + ตัวละคร 3D + ไทป์
{
const $=i=>document.getElementById(i),W=1080,H=1920;let file=null,busy=false;
const F='"Bai Jamjuree","Noto Sans Thai",sans-serif',F2='Anuphan,"Noto Sans Thai",sans-serif';
async function paint(ty,name){
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),w=window.characterInfo?.(ty);
  const view=await viewPicture(W,H);x.fillStyle='#000';x.fillRect(0,0,W,H);
  let ok=false;try{ok=!!window.cardShot&&cardShot(view,W,H,x)}catch(e){console.error(e)}
  if(!ok)x.drawImage(view,0,0);
  const say=(t,y,font,col,sp='0px')=>{x.font=font;x.fillStyle=col;x.letterSpacing=sp;x.textAlign='center';x.shadowColor='rgba(8,12,40,.55)';x.shadowBlur=18;
    const m=x.measureText(t).width;x.save();x.translate(W/2,y);if(m>940)x.scale(940/m,940/m);x.fillText(t,0,0);x.restore()};
  await Promise.all([`700 200px ${F}`,`600 60px ${F2}`,`400 40px ${F2}`].map(f=>document.fonts.load(f,'กAไ').catch(()=>{})));
  say('เล่นควิซทายไทป์ แล้วได้',300,`600 46px ${F2}`,'#eef1ff');
  say(ty,500,`700 220px ${F}`,'#fff2cf','6px');
  say(name,592,`700 68px ${F}`,'#eef1ff');
  if(w)say(w[1],654,`400 42px ${F2}`,'#cfe0ff');
  if(PICK.credit)say(PICK.credit,1720,`400 36px ${F2}`,'#cfe0ff');
  return c}
window.openCard=async(ty,name,btn)=>{
  if(busy)return;busy=true;const old=btn.textContent;btn.textContent='กำลังทำการ์ด…';await new Promise(r=>setTimeout(r,40));
  try{
    const c=await paint(ty,name);$('cardimg').src=c.toDataURL('image/jpeg',.92);$('cardimg').alt=`การ์ดผล ${ty} ${name}`;
    const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.92));file=new File([b],`${ty}.jpg`,{type:'image/jpeg'});
    // ปุ่มแชร์และบันทึกใช้ได้เมื่อหน้าเปิดบนเว็บของตัวเอง ในหน้า claude.ai ให้กดค้างหรือแคปแทน
    let top=false;try{top=window.top===window.self}catch(e){}
    $('cshare').hidden=!(top&&navigator.canShare?.({files:[file]}));$('csave').hidden=!top;
    $('card').showModal();btn.textContent=old}
  catch(e){console.error(e);btn.textContent='ทำการ์ดไม่ได้ ลองแคปหน้าจอแทน'}
  busy=false};
$('cshare').onclick=()=>navigator.share({files:[file]}).catch(()=>{});
$('csave').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
$('cclose').onclick=()=>$('card').close();
}
