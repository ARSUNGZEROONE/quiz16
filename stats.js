// ตัวนับคนเล่นแบบไม่เก็บว่าเป็นใคร: เข้าเว็บ เริ่มเล่น เล่นจบ (แยกไทป์) เปิดการ์ด (แยกไทป์)
{
const q=[];let ready=false;
const send=e=>{try{window.goatcounter.count(e)}catch(x){}};
window.stat=(path,title)=>{if(!PICK.stats||me)return;const e={path,title,event:true};ready?send(e):q.push(e)};
// เจ้าของเว็บเปิด https://เว็บ/#notme หนึ่งครั้งต่อเบราว์เซอร์ แล้วเครื่องนั้นจะไม่ถูกนับ (skipgc เป็นชื่อที่ GoatCounter ใช้)
let me=false;try{if(location.hash==='#notme')localStorage.setItem('skipgc','t');me=localStorage.getItem('skipgc')==='t'}catch(x){}
if(location.hash==='#notme'){const d=document.createElement('p');d.setAttribute('role','status');
  d.textContent=me?'เครื่องนี้จะไม่ถูกนับแล้ว':'เบราว์เซอร์นี้จำค่าไม่ได้ ลองเปิดใน Safari หรือ Chrome';
  d.style.cssText='position:fixed;z-index:9;left:16px;right:16px;top:12px;margin:0;padding:12px 16px;border-radius:14px;background:#fff2cf;color:#0d1436;text-align:center;font-weight:600';
  document.body.append(d);setTimeout(()=>d.remove(),6000)}
// นับเฉพาะเว็บจริง ไม่นับตอนทดสอบในเครื่องหรือหน้าพรีวิว
if(!me&&PICK.stats&&location.hostname===PICK.credit){
  const s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';
  s.dataset.goatcounter=`https://${PICK.stats}.goatcounter.com/count`;
  s.onload=()=>{ready=true;q.splice(0).forEach(send)};document.head.append(s)}
}
