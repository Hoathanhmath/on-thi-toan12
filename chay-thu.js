/* ==========================================================
   CHẾ ĐỘ CHẠY THỬ
   Chỉ bật khi firebase-config.js CHƯA điền thông tin Firebase. Khi đã điền, file này không làm gì.
   Dữ liệu thử chỉ nằm trên trình duyệt đang mở (onthi12.chaythu), không gửi đi đâu.
   ========================================================== */
(()=>{
const C=window.FIREBASE_CONFIG;if(C&&C.apiKey&&!/DAN_/.test(C.apiKey))return;
const KEY="onthi12.chaythu",clone=x=>x==null?x:JSON.parse(JSON.stringify(x));
const VAI={khach:null,hs:{uid:"hs-thu",displayName:"Học sinh thử",email:"hocsinh@chaythu.vn"},vip:{uid:"vip-thu",displayName:"Học sinh VIP thử",email:"vip@chaythu.vn"},ad:{uid:"ad-thu",displayName:"Thầy cô (thử)",email:"quantri@chaythu.vn"}};
window.ADMIN_EMAILS=["quantri@chaythu.vn"];
const seed=()=>({role:"khach",d:{"pro/vip-thu":{pro:true,at:1},"stats/visits":{total:0,users:0},
 "users/hs-thu":{name:"Học sinh thử",email:"hocsinh@chaythu.vn"},"users/vip-thu":{name:"Học sinh VIP thử",email:"vip@chaythu.vn"},
 "pay/plans":{plans:{p1:{name:"VIP Học kỳ",sc:"hk",price:29000,sale:19000,saleEnd:"2026-12-28",days:30,date:""},p2:{name:"VIP Tốt nghiệp",sc:"tn",price:39000,days:30,date:""},p3:{name:"VIP Tổng hợp",sc:"all",price:49000,days:30,date:""}},note:"Đây là bản chạy thử, em đừng chuyển tiền thật."}}});
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!S||!S.d)S=seed();
{const p=((S.d["pay/plans"]||{}).plans||{}).p1;if(p&&/^(Gói|Tài khoản) /.test(p.name))S.d["pay/plans"]=seed().d["pay/plans"]}
const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
class Ts{constructor(m){this.m=m}toMillis(){return this.m}toJSON(){return {_ts:this.m}}static fromMillis(m){return new Ts(m)}}
const out=x=>Array.isArray(x)?x.map(out):x&&typeof x==="object"?("_ts" in x?new Ts(x._ts):Object.fromEntries(Object.entries(x).map(([k,v])=>[k,out(v)]))):x;
const isO=x=>x&&typeof x==="object"&&!Array.isArray(x)&&!(x instanceof Ts)&&!x._inc&&!x._now;
const val=(v,old)=>v&&v._inc!==undefined?(+old||0)+v._inc:v&&v._now?new Ts(Date.now()):Array.isArray(v)?v:isO(v)?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,val(x)])):v;
const merge=(a,b)=>{a=isO(a)?Object.assign({},a):{};for(const k in b)a[k]=isO(b[k])?merge(a[k],b[k]):val(b[k],a[k]);return a};
let subs=[],tm=null;const fire=()=>{persist();clearTimeout(tm);tm=setTimeout(()=>subs.slice().forEach(f=>f()),0)};
const snap=p=>({id:p.split("/").pop(),exists:p in S.d,data:()=>out(clone(S.d[p])),metadata:{fromCache:false}});
const watch=(get,cb)=>{let last;const f=()=>{const s=get(),k=s.docs?JSON.stringify(s.docs.map(d=>[d.id,d.data()])):JSON.stringify([s.exists,s.data()]);if(k!==last){last=k;cb(s)}};subs.push(f);setTimeout(f,0);return()=>{subs=subs.filter(x=>x!==f)}};
const doc=p=>({id:p.split("/").pop(),path:p,
 get:async()=>snap(p),
 set:async(v,o)=>{const old=S.d[p]||{};let n;
  if(o&&o.mergeFields){n=clone(old);o.mergeFields.forEach(f=>{const ks=f.split("."),z=ks.pop();let a=n,b=v;ks.forEach(k=>{a=a[k]=a[k]||{};b=b[k]});a[z]=val(b[z])})}
  else n=o&&o.merge?merge(old,v):val(v);
  S.d[p]=clone(n);fire()},
 update:async v=>{if(!(p in S.d))throw new Error("Không có dữ liệu");S.d[p]=clone(merge(S.d[p],v));fire()},
 delete:async()=>{delete S.d[p];fire()},
 onSnapshot:cb=>watch(()=>snap(p),cb)});
const query=(c,F=[],ord,lim)=>{const get=()=>{let L=Object.keys(S.d).filter(p=>p.startsWith(c+"/")&&p.slice(c.length+1).indexOf("/")<0).map(snap).filter(s=>F.every(([k,v])=>s.data()[k]===v)&&(!ord||s.data()[ord[0]]!==undefined));
  if(ord){const g=s=>{const x=s.data()[ord[0]];return x&&x.toMillis?x.toMillis():x};L.sort((a,b)=>(g(a)-g(b))*(ord[1]==="desc"?-1:1))}if(lim)L=L.slice(0,lim);return {docs:L,metadata:{fromCache:false}}};
 return {doc:id=>doc(c+"/"+(id||"d"+Date.now()+Math.random().toString(36).slice(2,8))),where:(k,_,v)=>query(c,F.concat([[k,v]]),ord,lim),orderBy:(k,d)=>query(c,F,[k,d],lim),limit:n=>query(c,F,ord,n),get:async()=>get(),onSnapshot:cb=>watch(get,cb)}};
const tx=()=>{const W=[];return {get:r=>r.get(),set:(r,v,o)=>W.push(()=>r.set(v,o)),update:(r,v)=>W.push(()=>r.update(v)),delete:r=>W.push(()=>r.delete()),run:async()=>{for(const w of W)await w()}}};
const db={doc,collection:query,batch:()=>{const t=tx();return {set:t.set,update:t.update,delete:t.delete,commit:t.run}},runTransaction:async f=>{const t=tx(),r=await f(t);await t.run();return r}};
let authCb=null;const user=()=>{const u=VAI[S.role];return u?Object.assign({emailVerified:true},u):null};
const login=r=>{S.role=r;persist();if(authCb)authCb(user());draw()};
const auth={onAuthStateChanged:cb=>{authCb=cb;setTimeout(()=>cb(user()),0)},signOut:async()=>login("khach")};
const firestore=()=>db;firestore.FieldValue={increment:n=>({_inc:n}),serverTimestamp:()=>({_now:1})};firestore.Timestamp=Ts;
window.firebase={auth:()=>auth,firestore};
window.CHAY_THU={login};
/* Thanh chọn vai trò */
let bar;
function draw(){if(!bar)return;bar.querySelectorAll("[data-vai]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.vai===S.role))}
addEventListener("DOMContentLoaded",()=>{
 const st=document.createElement("style");st.textContent=`.thu{background:#ffe27a;color:#3a2600;font-size:14px}.thu .wrap{display:flex;gap:6px 8px;flex-wrap:wrap;align-items:center;padding-block:8px}.thu b{margin-right:4px}.thu button{min-height:36px;border:1px solid #a87a00;background:#fff8de;color:#3a2600;border-radius:999px;padding:4px 12px;font-weight:700}.thu button[aria-pressed=true]{background:#3a2600;color:#fff;border-color:#3a2600}.thu .xoa{margin-left:auto;background:none;border-color:transparent;text-decoration:underline}`;document.head.appendChild(st);
 bar=document.createElement("div");bar.className="thu";bar.innerHTML=`<div class="wrap"><b>Bản chạy thử.</b><span>Xem app với vai trò:</span><button data-vai="khach">Khách</button><button data-vai="hs">Học sinh</button><button data-vai="vip">★ VIP</button><button data-vai="ad">Quản trị</button><button class="xoa" data-xoa="1">Xóa dữ liệu thử</button></div>`;
 document.body.prepend(bar);draw();
 bar.onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.vai)login(b.dataset.vai);
  else if(b.dataset.chac){try{Object.keys(localStorage).filter(k=>k.startsWith("onthi12.")).forEach(k=>localStorage.removeItem(k))}catch(x){}location.reload()}
  else{b.dataset.chac=1;b.textContent="Bấm lần nữa để xóa hết";setTimeout(()=>{delete b.dataset.chac;b.textContent="Xóa dữ liệu thử"},4000)}}});
})();
