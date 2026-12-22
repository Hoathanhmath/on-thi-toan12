/* ==========================================================
   CÂU HỎI CÀI SẴN CỦA APP ÔN THI TOÁN 12 (tự biên soạn)
   set: "tn" = đề mẫu tốt nghiệp THPT, "hk1" / "hk2" = đề mẫu học kỳ
   type: tn = nhiều lựa chọn, ds = đúng/sai, tl = trả lời ngắn, tuluan = tự luận
   Câu tự luận: items là các bước chấm, key là điểm của từng bước.
   ========================================================== */
window.CAU_HOI=(()=>{
const R=String.raw,Q=[];
const HS="Hàm số – Đạo hàm",ML="Mũ – Logarit",TP="Nguyên hàm – Tích phân",KG="Hình học không gian",OX="Tọa độ Oxyz",VT="Vectơ và hệ tọa độ",TK="Thống kê",XS="Xác suất",DK="Xác suất có điều kiện",DS="Dãy số",LG="Lượng giác";
let S="";const no={};
/* Dấu < trong công thức phải viết thành &lt; để trình duyệt không hiểu nhầm là thẻ HTML */
const an=v=>typeof v==="string"?v.replace(/\$[^$]+\$/g,m=>m.replace(/</g,"&lt;")):Array.isArray(v)?v.map(an):v;
const add=(type,topic,o)=>{const k=S+"-"+type;no[k]=(no[k]||0)+1;Q.push(Object.assign({id:k+no[k],set:S,type,topic},Object.fromEntries(Object.entries(o).map(([k,v])=>[k,an(v)]))))};
const tn=(topic,stem,options,key,sol)=>add("tn",topic,{stem,options,key,sol});
const ds=(topic,stem,items,key,sol)=>add("ds",topic,{stem,items,key,sol});
const tl=(topic,stem,key,sol)=>add("tl",topic,{stem,key,sol});
const tuluan=(topic,stem,items,key,sol)=>add("tuluan",topic,{stem,items,key,sol});

/* Bảng tần số */
const bang=(a,x,b,n)=>`<div style="overflow-x:auto"><table class="ltx"><tr><td>${a}</td>${x.map(v=>`<td>$${v}$</td>`).join("")}</tr><tr><td>${b}</td>${n.map(v=>`<td>${v}</td>`).join("")}</tr></table></div>`;
/* Bảng biến thiên: x gồm các mốc, d dấu từng khoảng, y giá trị tại các mốc */
const bbt=(x,d,y)=>{const W=440,n=x.length,X=i=>85+i*(W-120)/(n-1);
 const T=(a,b,t)=>`<text x="${a}" y="${b}" text-anchor="middle" font-size="16" font-family="Times New Roman,serif">${t}</text>`;
 const up=i=>i===0?d[0]==="-":d[i-1]==="+",yy=i=>up(i)?96:158;
 let h=`<rect x="1" y="1" width="${W-2}" height="172" fill="#fff" stroke="#000"/><path d="M1 34H${W-1}M1 68H${W-1}M52 1V173" stroke="#000"/>`+T(26,23,"<tspan font-style='italic'>x</tspan>")+T(26,57,"<tspan font-style='italic'>y′</tspan>")+T(26,126,"<tspan font-style='italic'>y</tspan>");
 x.forEach((v,i)=>{h+=T(X(i),23,v);if(i>0&&i<n-1)h+=T(X(i),57,"0");h+=T(X(i),yy(i),y[i]);
  if(i<n-1){h+=T((X(i)+X(i+1))/2,57,d[i]==="+"?"+":"−");const a=X(i)+20,b=X(i+1)-20,p=yy(i)-5,q=yy(i+1)-5,s=q>p?1:-1;h+=`<path d="M${a} ${p+s*7}L${b} ${q-s*7}" stroke="#000" marker-end="url(#mt)"/>`}});
 return `<br><span class="fig"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 174" width="${W}" role="img" aria-label="Bảng biến thiên"><defs><marker id="mt" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L8 4L0 8z"/></marker></defs>${h}</svg></span>`};
/* Đồ thị hàm số trên hệ trục, ô vuông 30px */
const doThi=(f,a,b,lo,hi)=>{const u=30,X=v=>(v-a)*u,Y=v=>(hi-v)*u;let p="",on=false;
 for(let v=a;v<=b+1e-9;v+=.05){const y=f(v);if(y<lo||y>hi){on=false;continue}p+=(on?"L":"M")+X(v).toFixed(1)+" "+Y(y).toFixed(1);on=true}
 let g="";const t=(x,y,s)=>`<text x="${x}" y="${y}" font-size="13" font-family="Times New Roman,serif">${s}</text>`;
 for(let i=Math.ceil(a)+1;i<b;i++)if(i)g+=`<path d="M${X(i)} ${Y(0)-3}v6" stroke="#000"/>`+t(X(i)-(i<0?9:3),Y(0)+16,i<0?"−"+-i:i);
 for(let i=Math.ceil(lo)+1;i<hi;i++)if(i)g+=`<path d="M${X(0)-3} ${Y(i)}h6" stroke="#000"/>`+t(X(0)+6,Y(i)+4,i<0?"−"+-i:i);
 return `<br><span class="fig"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${(b-a)*u} ${(hi-lo)*u}" width="${(b-a)*u}" role="img" aria-label="Đồ thị hàm số"><path d="M0 ${Y(0)}H${(b-a)*u}M${X(0)} ${(hi-lo)*u}V0" stroke="#000"/>${g}${t(X(0)-13,Y(0)+16,"O")}${t((b-a)*u-11,Y(0)-7,"<tspan font-style='italic'>x</tspan>")}${t(X(0)+7,12,"<tspan font-style='italic'>y</tspan>")}<path d="${p}" fill="none" stroke="#2136d4" stroke-width="2"/></svg></span>`};

/* ================= ĐỀ MẪU TỐT NGHIỆP THPT ================= */
S="tn";
tn(HS,R`Cho hàm số $y=f(x)$ có bảng biến thiên như hình bên dưới. Giá trị cực đại của hàm số bằng`+bbt(["−∞","−1","3","+∞"],"+-+",["−∞","5","−2","+∞"]),["$-1$","$3$","$5$","$-2$"],2,
 R`$y'$ đổi dấu từ dương sang âm khi qua $x=-1$ nên hàm số đạt cực đại tại $x=-1$, giá trị cực đại là $y(-1)=5$.`);
tn(HS,R`Tiệm cận ngang của đồ thị hàm số $y=\dfrac{3x-1}{x+2}$ là đường thẳng`,["$y=3$","$y=-2$","$x=3$","$x=-2$"],0,
 R`$\lim\limits_{x\to\pm\infty}\dfrac{3x-1}{x+2}=3$ nên tiệm cận ngang là $y=3$.`);
tn(ML,R`Tập nghiệm của bất phương trình $\log_2(x-1)<3$ là`,[R`$(-\infty;9)$`,"$(1;9)$","$(1;7)$",R`$(9;+\infty)$`],1,
 R`Điều kiện $x>1$. Bất phương trình tương đương $x-1<8\Leftrightarrow x<9$. Vậy $1<x<9$.`);
tn(ML,R`Nghiệm của phương trình $3^{2x-1}=27$ là`,["$x=3$","$x=1$","$x=4$","$x=2$"],3,
 R`$3^{2x-1}=3^3\Leftrightarrow 2x-1=3\Leftrightarrow x=2$.`);
tn(TP,R`Họ nguyên hàm của hàm số $f(x)=2x+\cos x$ là`,[R`$x^2+\sin x+C$`,R`$x^2-\sin x+C$`,R`$2+\sin x+C$`,R`$2-\sin x+C$`],0,
 R`$\displaystyle\int(2x+\cos x)\,dx=x^2+\sin x+C$.`);
tn(TP,R`Biết $\displaystyle\int_0^2 f(x)\,dx=3$ và $\displaystyle\int_0^2 g(x)\,dx=-1$. Giá trị của $\displaystyle\int_0^2\big[2f(x)-g(x)\big]dx$ bằng`,["$5$","$7$","$1$","$4$"],1,
 R`$2\cdot3-(-1)=7$.`);
tn(KG,R`Cho hình chóp $S.ABCD$ có đáy là hình vuông cạnh $a$, $SA$ vuông góc với mặt phẳng đáy và $SA=3a$. Thể tích của khối chóp $S.ABCD$ bằng`,["$3a^3$",R`$\dfrac{a^3}{3}$`,"$a^3$","$9a^3$"],2,
 R`$V=\dfrac13\cdot S_{ABCD}\cdot SA=\dfrac13\cdot a^2\cdot3a=a^3$.`);
tn(OX,R`Trong không gian $Oxyz$, cho mặt phẳng $(P):2x-y+3z-5=0$. Vectơ nào dưới đây là một vectơ pháp tuyến của $(P)$?`,["$(2;1;3)$","$(2;-1;-5)$","$(-1;3;-5)$","$(2;-1;3)$"],3,
 R`Mặt phẳng $ax+by+cz+d=0$ có vectơ pháp tuyến $(a;b;c)=(2;-1;3)$.`);
tn(OX,R`Trong không gian $Oxyz$, đường thẳng đi qua $M(1;2;-1)$ và có vectơ chỉ phương $\vec u=(2;1;3)$ có phương trình là`,
 [R`$\dfrac{x-1}{2}=\dfrac{y-2}{1}=\dfrac{z+1}{3}$`,R`$\dfrac{x+1}{2}=\dfrac{y+2}{1}=\dfrac{z-1}{3}$`,R`$\dfrac{x-2}{1}=\dfrac{y-1}{2}=\dfrac{z-3}{-1}$`,R`$\dfrac{x-1}{2}=\dfrac{y-2}{1}=\dfrac{z-1}{3}$`],0,
 R`Thay điểm $M(1;2;-1)$ và $\vec u=(2;1;3)$ vào phương trình chính tắc ta được $\dfrac{x-1}{2}=\dfrac{y-2}{1}=\dfrac{z+1}{3}$.`);
tn(VT,R`Cho hình hộp $ABCD.A'B'C'D'$. Vectơ $\overrightarrow{AB}+\overrightarrow{AD}+\overrightarrow{AA'}$ bằng`,[R`$\overrightarrow{AC}$`,R`$\overrightarrow{AC'}$`,R`$\overrightarrow{A'C}$`,R`$\overrightarrow{BD'}$`],1,
 R`Theo quy tắc hình hộp, $\overrightarrow{AB}+\overrightarrow{AD}+\overrightarrow{AA'}=\overrightarrow{AC'}$.`);
tn(TK,R`Thời gian (phút) đi từ nhà đến trường của 28 học sinh được cho trong bảng sau. Khoảng biến thiên của mẫu số liệu ghép nhóm này bằng`+bang("Thời gian",["[0;10)","[10;20)","[20;30)","[30;40)","[40;50)"],"Số học sinh",[3,7,10,6,2]),["$40$","$10$","$50$","$28$"],2,
 R`Khoảng biến thiên $R=50-0=50$ (phút).`);
tn(DS,R`Cho cấp số nhân $(u_n)$ có $u_1=3$ và công bội $q=2$. Giá trị của $u_5$ bằng`,["$24$","$96$","$48$","$11$"],2,
 R`$u_5=u_1q^4=3\cdot16=48$.`);
ds(HS,R`Cho hàm số $f(x)=x^3-6x^2+9x+1$.`,[R`$f'(x)=3x^2-12x+9$.`,R`Hàm số $f(x)$ đồng biến trên khoảng $(1;3)$.`,R`Giá trị cực đại của hàm số bằng $5$.`,R`Giá trị lớn nhất của hàm số trên đoạn $[0;4]$ bằng $5$.`],[1,0,1,1],
 R`$f'(x)=3x^2-12x+9=0\Leftrightarrow x=1$ hoặc $x=3$. $f'(x)<0$ trên $(1;3)$ nên hàm số nghịch biến trên khoảng này. Hàm số đạt cực đại tại $x=1$, $f(1)=5$. Trên $[0;4]$: $f(0)=1$, $f(1)=5$, $f(3)=1$, $f(4)=5$ nên giá trị lớn nhất bằng $5$.`);
ds(TP,R`Một ô tô đang chạy với tốc độ $20$ m/s thì người lái đạp phanh. Từ thời điểm đó, ô tô chuyển động chậm dần đều với tốc độ $v(t)=20-5t$ (m/s), trong đó $t$ (giây) là thời gian kể từ lúc đạp phanh.`,
 [R`Ô tô dừng hẳn sau $4$ giây kể từ lúc đạp phanh.`,R`Quãng đường ô tô đi được sau $t$ giây ($0\le t\le4$) là $s(t)=20t-5t^2$ (m).`,R`Quãng đường từ lúc đạp phanh đến khi dừng hẳn là $40$ m.`,R`Nếu người lái phát hiện chướng ngại vật đứng yên cách xe $55$ m và mất $1$ giây (vẫn chạy với tốc độ $20$ m/s) rồi mới đạp phanh thì xe dừng lại trước khi chạm chướng ngại vật.`],[1,0,1,0],
 R`$v(t)=0\Leftrightarrow t=4$. $s(t)=\displaystyle\int_0^t(20-5x)\,dx=20t-\dfrac52t^2$, nên $s(4)=80-40=40$ m. Trong $1$ giây phản ứng xe đi thêm $20$ m, tổng quãng đường là $60$ m, lớn hơn $55$ m nên xe không dừng kịp.`);
ds(DK,R`Một nhà máy có hai dây chuyền. Dây chuyền I làm ra $60\%$ số sản phẩm, trong đó $2\%$ bị lỗi. Dây chuyền II làm ra $40\%$ số sản phẩm, trong đó $3\%$ bị lỗi. Chọn ngẫu nhiên một sản phẩm của nhà máy.`,
 [R`Xác suất chọn được sản phẩm của dây chuyền II là $0{,}4$.`,R`Xác suất chọn được sản phẩm bị lỗi là $0{,}025$.`,R`Biết sản phẩm được chọn bị lỗi, xác suất sản phẩm đó của dây chuyền I là $0{,}5$.`,R`Biết sản phẩm được chọn không bị lỗi, xác suất sản phẩm đó của dây chuyền I lớn hơn $0{,}6$.`],[1,0,1,1],
 R`Gọi $A$: "sản phẩm của dây chuyền I", $B$: "sản phẩm bị lỗi". $P(B)=0{,}6\cdot0{,}02+0{,}4\cdot0{,}03=0{,}024$. $P(A\mid B)=\dfrac{0{,}012}{0{,}024}=0{,}5$. $P(A\mid\overline B)=\dfrac{0{,}6\cdot0{,}98}{0{,}976}\approx0{,}602>0{,}6$.`);
ds(OX,R`Trong không gian $Oxyz$, cho mặt cầu $(S):(x-1)^2+(y-2)^2+(z+1)^2=25$ và mặt phẳng $(P):2x-2y+z+9=0$.`,
 [R`$(S)$ có tâm $I(1;2;-1)$ và bán kính $R=5$.`,R`Khoảng cách từ $I$ đến $(P)$ bằng $2$.`,R`$(P)$ cắt $(S)$ theo một đường tròn có bán kính bằng $\sqrt{21}$.`,R`Hình chiếu vuông góc của $I$ trên $(P)$ là điểm $H\left(\dfrac73;\dfrac23;-\dfrac13\right)$.`],[1,1,1,0],
 R`$d(I,(P))=\dfrac{|2-4-1+9|}{3}=2<5$ nên $(P)$ cắt $(S)$ theo đường tròn bán kính $\sqrt{25-4}=\sqrt{21}$. Đường thẳng qua $I$ vuông góc $(P)$: $(1+2t;2-2t;-1+t)$, thay vào $(P)$ được $9t+6=0$, $t=-\dfrac23$. Vậy $H\left(-\dfrac13;\dfrac{10}3;-\dfrac53\right)$.`);
tl(LG,R`Độ sâu của mực nước (mét) ở một cảng biển vào giờ thứ $t$ trong ngày $(0\le t<24)$ được cho bởi công thức $h(t)=3\cos\left(\dfrac{\pi t}{6}+\dfrac{\pi}{3}\right)+12$. Kể từ $0$ giờ, mực nước đạt độ sâu lớn nhất lần đầu tiên vào lúc mấy giờ?`,10,
 R`$h(t)$ lớn nhất khi $\cos\left(\dfrac{\pi t}{6}+\dfrac{\pi}{3}\right)=1\Leftrightarrow\dfrac{\pi t}{6}+\dfrac{\pi}{3}=2k\pi\Leftrightarrow t=12k-2$. Giá trị $t\ge0$ nhỏ nhất ứng với $k=1$ là $t=10$.`);
tl(KG,R`Cho hình chóp $S.ABC$ có đáy là tam giác vuông cân tại $B$, $AB=2$, $SA$ vuông góc với mặt phẳng đáy và $SA=2$. Tính khoảng cách từ $A$ đến mặt phẳng $(SBC)$ (làm tròn kết quả đến hàng phần trăm).`,1.41,
 R`$BC\perp AB$, $BC\perp SA$ nên $BC\perp(SAB)$. Kẻ $AH\perp SB$ thì $AH\perp(SBC)$. Tam giác $SAB$ vuông cân tại $A$ nên $AH=\dfrac{SB}{2}=\dfrac{2\sqrt2}{2}=\sqrt2\approx1{,}41$.`);
tl(HS,R`Từ một tấm bìa hình vuông cạnh $30$ cm, người ta cắt bỏ bốn hình vuông bằng nhau ở bốn góc rồi gấp lại thành một chiếc hộp không nắp. Thể tích lớn nhất của chiếc hộp là bao nhiêu lít?`,2,
 R`Gọi $x$ (cm) là cạnh hình vuông bị cắt, $0<x<15$. $V(x)=x(30-2x)^2$, $V'(x)=(30-2x)(30-6x)=0\Leftrightarrow x=5$. $V_{\max}=5\cdot20^2=2000$ cm³ $=2$ lít.`);
tl(XS,R`Một hộp có $5$ viên bi đỏ, $4$ viên bi xanh và $3$ viên bi vàng, các viên bi cùng kích thước. Lấy ngẫu nhiên đồng thời $3$ viên bi. Tính xác suất để $3$ viên bi lấy được có đủ cả ba màu (làm tròn kết quả đến hàng phần trăm).`,0.27,
 R`$P=\dfrac{5\cdot4\cdot3}{C_{12}^3}=\dfrac{60}{220}=\dfrac{3}{11}\approx0{,}27$.`);
tl(OX,R`Trong không gian $Oxyz$ (đơn vị trên mỗi trục là kilômét), một trạm ra đa đặt tại gốc tọa độ $O$ phát hiện được mọi vật thể cách trạm không quá $65$ km. Một máy bay bay thẳng từ điểm $A(-80;24;7)$ đến điểm $B(80;24;7)$. Quãng đường máy bay bay trong vùng phát hiện của ra đa dài bao nhiêu kilômét?`,120,
 R`Điểm trên đường bay có dạng $M(t;24;7)$ với $-80\le t\le80$. $OM\le65\Leftrightarrow t^2+576+49\le4225\Leftrightarrow t^2\le3600\Leftrightarrow-60\le t\le60$. Quãng đường dài $120$ km.`);
tl(KG,R`Cho hình chóp tứ giác đều có cạnh đáy bằng $6$ và cạnh bên bằng $\sqrt{34}$. Tính thể tích của khối chóp.`,48,
 R`Nửa đường chéo đáy bằng $3\sqrt2$ nên chiều cao $h=\sqrt{34-18}=4$. $V=\dfrac13\cdot36\cdot4=48$.`);

/* ================= ĐỀ MẪU HỌC KỲ 1 ================= */
S="hk1";
tn(HS,R`Cho hàm số $y=f(x)$ có bảng biến thiên như hình bên dưới. Hàm số nghịch biến trên khoảng nào?`+bbt(["−∞","0","2","+∞"],"+-+",["−∞","3","−1","+∞"]),[R`$(-\infty;0)$`,"$(0;2)$","$(-1;3)$",R`$(2;+\infty)$`],1,
 R`$y'<0$ trên khoảng $(0;2)$ nên hàm số nghịch biến trên $(0;2)$.`);
tn(HS,R`Hàm số $y=x^3-3x+2$ đạt cực tiểu tại điểm`,["$x=-1$","$x=0$","$x=1$","$x=2$"],2,
 R`$y'=3x^2-3=0\Leftrightarrow x=\pm1$. $y'$ đổi dấu từ âm sang dương khi qua $x=1$ nên hàm số đạt cực tiểu tại $x=1$.`);
tn(HS,R`Giá trị lớn nhất của hàm số $f(x)=x^4-2x^2+3$ trên đoạn $[0;2]$ bằng`,["$11$","$3$","$2$","$6$"],0,
 R`$f'(x)=4x^3-4x=0\Leftrightarrow x\in\{0;\pm1\}$. $f(0)=3$, $f(1)=2$, $f(2)=11$. Giá trị lớn nhất bằng $11$.`);
tn(HS,R`Tiệm cận đứng của đồ thị hàm số $y=\dfrac{2x-3}{x+1}$ là đường thẳng`,["$x=2$","$x=-1$","$x=1$","$y=2$"],1,
 R`$\lim\limits_{x\to-1^+}y=-\infty$, $\lim\limits_{x\to-1^-}y=+\infty$ nên tiệm cận đứng là $x=-1$.`);
tn(HS,R`Tiệm cận xiên của đồ thị hàm số $y=x-1+\dfrac{2}{x+3}$ là đường thẳng`,["$y=x+3$","$y=-x+1$","$y=x+2$","$y=x-1$"],3,
 R`$\lim\limits_{x\to\pm\infty}\big[y-(x-1)\big]=\lim\limits_{x\to\pm\infty}\dfrac{2}{x+3}=0$ nên tiệm cận xiên là $y=x-1$.`);
tn(HS,R`Đường cong trong hình bên dưới là đồ thị của hàm số nào?`+doThi(x=>x*x*x-3*x+1,-3,3,-3,5),["$y=-x^3+3x+1$","$y=x^3-3x+1$","$y=x^3+3x+1$","$y=x^4-2x^2+1$"],1,
 R`Đồ thị đi lên ở phía phải nên hệ số của $x^3$ dương; hàm số có hai điểm cực trị $x=\pm1$ với $y(-1)=3$, $y(1)=-1$. Vậy $y=x^3-3x+1$.`);
tn(VT,R`Trong không gian $Oxyz$, cho $\vec a=(1;-2;3)$ và $\vec b=(2;1;-1)$. Tọa độ của vectơ $2\vec a-\vec b$ là`,["$(4;-3;5)$","$(0;-3;7)$","$(0;-5;7)$","$(0;-5;5)$"],2,
 R`$2\vec a-\vec b=(2-2;-4-1;6+1)=(0;-5;7)$.`);
tn(VT,R`Trong không gian $Oxyz$, cho $\vec a=(2;-1;2)$ và $\vec b=(1;3;-2)$. Tích vô hướng $\vec a\cdot\vec b$ bằng`,["$5$","$-5$","$-1$","$9$"],1,
 R`$\vec a\cdot\vec b=2\cdot1+(-1)\cdot3+2\cdot(-2)=-5$.`);
tn(VT,R`Trong không gian $Oxyz$, cho $A(1;4;-2)$ và $B(3;0;6)$. Trung điểm của đoạn thẳng $AB$ có tọa độ là`,["$(4;4;4)$","$(1;-2;4)$","$(2;-4;8)$","$(2;2;2)$"],3,
 R`Trung điểm có tọa độ $\left(\dfrac{1+3}2;\dfrac{4+0}2;\dfrac{-2+6}2\right)=(2;2;2)$.`);
tn(TK,R`Chiều cao (cm) của 40 học sinh được cho trong bảng sau. Khoảng biến thiên của mẫu số liệu ghép nhóm này bằng`+bang("Chiều cao",["[150;155)","[155;160)","[160;165)","[165;170)"],"Số học sinh",[6,14,13,7]),["$20$","$15$","$5$","$8$"],0,
 R`$R=170-150=20$ (cm).`);
tn(TK,R`Một mẫu số liệu ghép nhóm có tứ phân vị thứ nhất $Q_1=32$ và tứ phân vị thứ ba $Q_3=57{,}5$. Khoảng tứ phân vị của mẫu số liệu đó bằng`,["$89{,}5$","$44{,}75$","$25{,}5$","$12{,}75$"],2,
 R`$\Delta_Q=Q_3-Q_1=57{,}5-32=25{,}5$.`);
tn(TK,R`Một mẫu số liệu ghép nhóm có phương sai bằng $6{,}25$. Độ lệch chuẩn của mẫu số liệu đó bằng`,["$3{,}125$","$12{,}5$","$39{,}0625$","$2{,}5$"],3,
 R`$s=\sqrt{6{,}25}=2{,}5$.`);
ds(HS,R`Cho hàm số $y=\dfrac{x^2-2x+4}{x-2}$.`,[R`Tập xác định của hàm số là $\mathbb R\setminus\{2\}$.`,R`Hàm số đạt cực tiểu tại $x=0$.`,R`Đồ thị hàm số có tiệm cận xiên là đường thẳng $y=x$.`,R`Giá trị nhỏ nhất của hàm số trên khoảng $(2;+\infty)$ bằng $6$.`],[1,0,1,1],
 R`$y=x+\dfrac{4}{x-2}$, $y'=1-\dfrac{4}{(x-2)^2}=0\Leftrightarrow x=0$ hoặc $x=4$. Hàm số đạt cực đại tại $x=0$ và đạt cực tiểu tại $x=4$, $y(4)=6$. Trên $(2;+\infty)$ hàm số chỉ có một cực trị là cực tiểu tại $x=4$ nên giá trị nhỏ nhất bằng $6$. Vì $\dfrac{4}{x-2}\to0$ nên tiệm cận xiên là $y=x$.`);
ds(VT,R`Trong không gian $Oxyz$, cho ba điểm $A(1;0;2)$, $B(3;-2;1)$, $C(2;2;0)$.`,[R`$\overrightarrow{AB}=(2;-2;-1)$.`,R`$AB=3$.`,R`Tam giác $ABC$ vuông tại $A$.`,R`Tứ giác $ABCD$ là hình bình hành khi $D(4;0;-1)$.`],[1,1,1,0],
 R`$\overrightarrow{AB}=(2;-2;-1)$, $AB=\sqrt{4+4+1}=3$. $\overrightarrow{AC}=(1;2;-2)$, $\overrightarrow{AB}\cdot\overrightarrow{AC}=2-4+2=0$ nên tam giác vuông tại $A$. $ABCD$ là hình bình hành khi $\overrightarrow{AD}=\overrightarrow{BC}=(-1;4;-1)$, suy ra $D(0;4;1)$.`);
ds(HS,R`Một xưởng làm $x$ sản phẩm mỗi ngày ($1\le x\le100$) với tổng chi phí $C(x)=x^2+20x+400$ (nghìn đồng). Mỗi sản phẩm bán được với giá $p(x)=140-x$ (nghìn đồng) và xưởng bán hết số sản phẩm làm ra.`,
 [R`Doanh thu mỗi ngày là $R(x)=140x-x^2$ (nghìn đồng).`,R`Lợi nhuận mỗi ngày là $L(x)=-2x^2+120x+400$ (nghìn đồng).`,R`Lợi nhuận lớn nhất khi xưởng làm $30$ sản phẩm mỗi ngày.`,R`Lợi nhuận lớn nhất mỗi ngày là $1{,}4$ triệu đồng.`],[1,0,1,1],
 R`$R(x)=x(140-x)$. $L(x)=R(x)-C(x)=-2x^2+120x-400$. $L'(x)=-4x+120=0\Leftrightarrow x=30$, $L(30)=-1800+3600-400=1400$ (nghìn đồng).`);
ds(TK,R`Thời gian (giờ) sử dụng điện thoại trong một tuần để học trực tuyến của 20 học sinh được cho trong bảng sau.`+bang("Thời gian",["[0;2)","[2;4)","[4;6)","[6;8)","[8;10)"],"Số học sinh",[2,5,6,5,2]),
 [R`Số trung bình của mẫu số liệu bằng $5$.`,R`Phương sai của mẫu số liệu bằng $5{,}2$.`,R`Độ lệch chuẩn của mẫu số liệu lớn hơn $2{,}5$.`,R`Khoảng tứ phân vị của mẫu số liệu bằng $3{,}6$.`],[1,1,0,1],
 R`Giá trị đại diện $1;3;5;7;9$ nên $\bar x=5$. $s^2=\dfrac{2\cdot16+5\cdot4+6\cdot0+5\cdot4+2\cdot16}{20}=5{,}2$, $s\approx2{,}28$. $Q_1=2+\dfrac{5-2}{5}\cdot2=3{,}2$; $Q_3=6+\dfrac{15-13}{5}\cdot2=6{,}8$; $\Delta_Q=3{,}6$.`);
tl(HS,R`Người ta làm một chiếc thùng không nắp dạng hình hộp chữ nhật, đáy là hình vuông, thể tích $32$ dm³. Diện tích vật liệu ít nhất để làm thùng (không tính mép nối) là bao nhiêu đề-xi-mét vuông?`,48,
 R`Gọi $x$ (dm) là cạnh đáy, chiều cao $h=\dfrac{32}{x^2}$. $S(x)=x^2+4xh=x^2+\dfrac{128}{x}$, $S'(x)=2x-\dfrac{128}{x^2}=0\Leftrightarrow x=4$. $S_{\min}=16+32=48$ dm².`);
tl(VT,R`Trong không gian $Oxyz$, cho $\vec a=(1;0;1)$ và $\vec b=(0;1;1)$. Góc giữa hai vectơ $\vec a$ và $\vec b$ bằng bao nhiêu độ?`,60,
 R`$\cos(\vec a,\vec b)=\dfrac{1}{\sqrt2\cdot\sqrt2}=\dfrac12$ nên góc bằng $60^\circ$.`);
tl(HS,R`Nồng độ một loại thuốc trong máu của bệnh nhân sau $t$ giờ kể từ khi tiêm được tính theo công thức $C(t)=\dfrac{0{,}28t}{t^2+4}$ (mg/cm³). Sau bao nhiêu giờ thì nồng độ thuốc trong máu cao nhất?`,2,
 R`$C'(t)=\dfrac{0{,}28(4-t^2)}{(t^2+4)^2}=0\Leftrightarrow t=2$ (với $t>0$). $C'$ đổi dấu từ dương sang âm nên $C$ lớn nhất khi $t=2$.`);
tl(TK,R`Kết quả đo độ dài (cm) của 10 cây con được cho trong bảng sau. Tính độ lệch chuẩn của mẫu số liệu ghép nhóm này.`+bang("Độ dài",["[0;10)","[10;20)","[20;30)"],"Số cây",[3,5,2]),7,
 R`Giá trị đại diện $5;15;25$. $\bar x=\dfrac{15+75+50}{10}=14$. $s^2=\dfrac{3\cdot81+5\cdot1+2\cdot121}{10}=49$, $s=7$.`);
tl(VT,R`Hai chiếc khinh khí cầu cùng bay lên từ một địa điểm. Sau một thời gian, chiếc thứ nhất cách điểm xuất phát $2$ km về phía nam và $1$ km về phía đông, đồng thời cách mặt đất $0{,}5$ km. Chiếc thứ hai cách điểm xuất phát $1$ km về phía bắc và $1{,}5$ km về phía tây, đồng thời cách mặt đất $0{,}8$ km. Tính khoảng cách giữa hai chiếc khinh khí cầu (đơn vị kilômét, làm tròn kết quả đến hàng phần mười).`,3.9,
 R`Chọn hệ trục có gốc tại điểm xuất phát, $Ox$ hướng về phía nam, $Oy$ hướng về phía đông, $Oz$ hướng lên trên: $A(2;1;0{,}5)$, $B(-1;-1{,}5;0{,}8)$. $AB=\sqrt{9+6{,}25+0{,}09}=\sqrt{15{,}34}\approx3{,}9$ km.`);
tl(HS,R`Có bao nhiêu giá trị nguyên của tham số $m$ để hàm số $y=\dfrac13x^3-mx^2+(4m-3)x+1$ đồng biến trên $\mathbb R$?`,3,
 R`$y'=x^2-2mx+4m-3\ge0,\ \forall x\in\mathbb R\Leftrightarrow\Delta'=m^2-4m+3\le0\Leftrightarrow1\le m\le3$. Có $3$ giá trị nguyên.`);
tuluan(HS,R`Tìm các khoảng đồng biến, nghịch biến và các điểm cực trị của hàm số $y=x^3-3x^2+2$.`,[R`Tính đúng $y'=3x^2-6x$`,R`Giải đúng $y'=0\Leftrightarrow x=0$ hoặc $x=2$`,R`Xét dấu $y'$ đúng, kết luận khoảng đồng biến, nghịch biến`,R`Kết luận đúng điểm cực đại, điểm cực tiểu`],[.25,.25,.25,.25],
 R`$y'=3x^2-6x=0\Leftrightarrow x=0$ hoặc $x=2$. $y'>0$ khi $x<0$ hoặc $x>2$; $y'<0$ khi $0<x<2$. Hàm số đồng biến trên $(-\infty;0)$ và $(2;+\infty)$, nghịch biến trên $(0;2)$. Hàm số đạt cực đại tại $x=0$ ($y=2$), đạt cực tiểu tại $x=2$ ($y=-2$).`);
tuluan(VT,R`Trong không gian $Oxyz$, cho $A(1;2;-1)$, $B(3;0;1)$, $C(2;1;3)$. Tìm tọa độ trọng tâm $G$ của tam giác $ABC$ và tọa độ điểm $M$ thuộc trục $Oz$ sao cho $MA=MB$.`,[R`Tìm đúng $G(2;1;1)$`,R`Gọi $M(0;0;z)$ và viết đúng điều kiện $MA^2=MB^2$`,R`Giải ra $z=1$, kết luận $M(0;0;1)$`],[.5,.25,.25],
 R`$G\left(\dfrac{1+3+2}3;\dfrac{2+0+1}3;\dfrac{-1+1+3}3\right)=(2;1;1)$. Gọi $M(0;0;z)$: $1+4+(z+1)^2=9+0+(z-1)^2\Leftrightarrow4z=4\Leftrightarrow z=1$. Vậy $M(0;0;1)$.`);
tuluan(TK,R`Thời gian (phút) đọc sách mỗi ngày của 20 học sinh được cho trong bảng sau. Tính số trung bình, phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm này.`+bang("Thời gian",["[0;20)","[20;40)","[40;60)","[60;80)"],"Số học sinh",[2,6,8,4]),[R`Tính đúng số trung bình $\bar x=44$`,R`Tính đúng phương sai $s^2=324$`,R`Tính đúng độ lệch chuẩn $s=18$`],[.25,.5,.25],
 R`Giá trị đại diện $10;30;50;70$. $\bar x=\dfrac{2\cdot10+6\cdot30+8\cdot50+4\cdot70}{20}=44$. $s^2=\dfrac{2\cdot34^2+6\cdot14^2+8\cdot6^2+4\cdot26^2}{20}=\dfrac{6480}{20}=324$. $s=\sqrt{324}=18$ (phút).`);

/* ================= ĐỀ MẪU HỌC KỲ 2 ================= */
S="hk2";
tn(TP,R`Họ nguyên hàm của hàm số $f(x)=3x^2-\dfrac1x$ trên khoảng $(0;+\infty)$ là`,[R`$x^3-\ln x+C$`,R`$x^3+\ln x+C$`,R`$6x+\dfrac{1}{x^2}+C$`,R`$x^3+\dfrac{1}{x^2}+C$`],0,
 R`$\displaystyle\int\Big(3x^2-\dfrac1x\Big)dx=x^3-\ln x+C$ với $x>0$.`);
tn(TP,R`Tích phân $\displaystyle\int_1^3 2x\,dx$ bằng`,["$6$","$8$","$9$","$4$"],1,R`$\big[x^2\big]_1^3=9-1=8$.`);
tn(TP,R`Cho $F(x)$ là một nguyên hàm của hàm số $f(x)$ trên $\mathbb R$ và $F(1)=2$, $F(4)=7$. Giá trị của $\displaystyle\int_1^4 f(x)\,dx$ bằng`,["$9$","$-5$","$5$","$14$"],2,R`$\displaystyle\int_1^4f(x)\,dx=F(4)-F(1)=7-2=5$.`);
tn(TP,R`Diện tích hình phẳng giới hạn bởi đồ thị hàm số $y=x^2$, trục hoành và hai đường thẳng $x=0$, $x=3$ bằng`,["$27$","$9$","$3$",R`$9\pi$`],1,R`$S=\displaystyle\int_0^3x^2\,dx=\Big[\dfrac{x^3}3\Big]_0^3=9$.`);
tn(TP,R`Cho hình phẳng giới hạn bởi đồ thị hàm số $y=\sqrt x$, trục hoành và đường thẳng $x=4$. Thể tích khối tròn xoay tạo thành khi quay hình phẳng đó quanh trục $Ox$ bằng`,["$8$",R`$16\pi$`,R`$8\pi$`,R`$4\pi$`],2,R`$V=\pi\displaystyle\int_0^4x\,dx=\pi\Big[\dfrac{x^2}2\Big]_0^4=8\pi$.`);
tn(OX,R`Trong không gian $Oxyz$, mặt phẳng đi qua $A(1;0;2)$ và có vectơ pháp tuyến $\vec n=(1;-2;2)$ có phương trình là`,["$x-2y+2z+5=0$","$x-2y+2z-5=0$","$x+2z-5=0$","$x-2y+2z-3=0$"],1,R`$1(x-1)-2(y-0)+2(z-2)=0\Leftrightarrow x-2y+2z-5=0$.`);
tn(OX,R`Trong không gian $Oxyz$, cho đường thẳng $d:\begin{cases}x=1+2t\\y=3-t\\z=4\end{cases}$. Vectơ nào dưới đây là một vectơ chỉ phương của $d$?`,["$(1;3;4)$","$(2;-1;4)$","$(2;-1;0)$","$(2;1;0)$"],2,R`Hệ số của $t$ trong phương trình tham số lần lượt là $2;-1;0$ nên $\vec u=(2;-1;0)$.`);
tn(OX,R`Trong không gian $Oxyz$, mặt cầu $x^2+y^2+z^2-2x+4y-4=0$ có bán kính bằng`,["$9$","$3$","$2$","$4$"],1,R`$(x-1)^2+(y+2)^2+z^2=9$ nên $R=3$.`);
tn(OX,R`Trong không gian $Oxyz$, khoảng cách từ điểm $M(1;2;3)$ đến mặt phẳng $(P):2x+2y-z+6=0$ bằng`,["$3$","$9$","$1$","$6$"],0,R`$d(M,(P))=\dfrac{|2+4-3+6|}{\sqrt{4+4+1}}=\dfrac93=3$.`);
tn(OX,R`Trong không gian $Oxyz$, góc giữa hai mặt phẳng $(P):x-z+1=0$ và $(Q):y-z+2=0$ bằng`,[R`$30^\circ$`,R`$45^\circ$`,R`$60^\circ$`,R`$90^\circ$`],2,R`$\vec n_P=(1;0;-1)$, $\vec n_Q=(0;1;-1)$, $\cos\varphi=\dfrac{|1|}{\sqrt2\cdot\sqrt2}=\dfrac12$ nên $\varphi=60^\circ$.`);
tn(DK,R`Cho hai biến cố $A$, $B$ có $P(AB)=0{,}2$ và $P(B)=0{,}5$. Xác suất $P(A\mid B)$ bằng`,["$0{,}1$","$0{,}4$","$0{,}7$","$0{,}3$"],1,R`$P(A\mid B)=\dfrac{P(AB)}{P(B)}=\dfrac{0{,}2}{0{,}5}=0{,}4$.`);
tn(DK,R`Cho hai biến cố $A$, $B$ có $P(A)=0{,}3$, $P(B\mid A)=0{,}8$ và $P(B\mid\overline A)=0{,}4$. Xác suất $P(B)$ bằng`,["$0{,}24$","$0{,}28$","$0{,}6$","$0{,}52$"],3,R`$P(B)=0{,}3\cdot0{,}8+0{,}7\cdot0{,}4=0{,}24+0{,}28=0{,}52$.`);
ds(TP,R`Cho hình phẳng $(H)$ giới hạn bởi parabol $(P):y=4-x^2$ và trục hoành.`,[R`$(P)$ cắt trục hoành tại hai điểm có hoành độ $0$ và $4$.`,R`Diện tích của $(H)$ được tính bởi công thức $S=\displaystyle\int_{-2}^2(4-x^2)\,dx$.`,R`Diện tích của $(H)$ bằng $\dfrac{16}3$.`,R`Thể tích khối tròn xoay khi quay $(H)$ quanh trục $Ox$ bằng $\dfrac{512\pi}{15}$.`],[0,1,0,1],
 R`$4-x^2=0\Leftrightarrow x=\pm2$. Trên $[-2;2]$ ta có $4-x^2\ge0$ nên $S=\displaystyle\int_{-2}^2(4-x^2)\,dx=\dfrac{32}3$. $V=\pi\displaystyle\int_{-2}^2(16-8x^2+x^4)\,dx=2\pi\Big(32-\dfrac{64}3+\dfrac{32}5\Big)=\dfrac{512\pi}{15}$.`);
ds(OX,R`Trong không gian $Oxyz$, cho ba điểm $A(2;0;0)$, $B(0;3;0)$, $C(0;0;6)$.`,[R`Mặt phẳng $(ABC)$ có phương trình $\dfrac x2+\dfrac y3+\dfrac z6=1$.`,R`$\vec n=(3;2;1)$ là một vectơ pháp tuyến của $(ABC)$.`,R`Khoảng cách từ $O$ đến $(ABC)$ bằng $6$.`,R`Hình chiếu vuông góc của $O$ trên $(ABC)$ là $H\left(\dfrac97;\dfrac67;\dfrac37\right)$.`],[1,1,0,1],
 R`Phương trình đoạn chắn $\dfrac x2+\dfrac y3+\dfrac z6=1\Leftrightarrow3x+2y+z-6=0$. $d(O,(ABC))=\dfrac{6}{\sqrt{14}}$. Đường thẳng qua $O$ vuông góc $(ABC)$: $(3t;2t;t)$, thay vào được $14t=6$, $t=\dfrac37$ nên $H\left(\dfrac97;\dfrac67;\dfrac37\right)$.`);
ds(DK,R`Trong hộp thư của một công ty, $20\%$ số thư điện tử là thư rác. Bộ lọc chặn được $95\%$ số thư rác nhưng cũng chặn nhầm $2\%$ số thư thường. Chọn ngẫu nhiên một thư gửi đến.`,[R`Xác suất thư đó là thư thường bằng $0{,}8$.`,R`Xác suất thư đó bị chặn bằng $0{,}206$.`,R`Biết thư đó bị chặn, xác suất nó là thư rác lớn hơn $0{,}95$.`,R`Biết thư đó không bị chặn, xác suất nó là thư rác nhỏ hơn $0{,}02$.`],[1,1,0,1],
 R`Gọi $R$: "thư rác", $C$: "bị chặn". $P(C)=0{,}2\cdot0{,}95+0{,}8\cdot0{,}02=0{,}206$. $P(R\mid C)=\dfrac{0{,}19}{0{,}206}\approx0{,}922<0{,}95$. $P(R\mid\overline C)=\dfrac{0{,}2\cdot0{,}05}{0{,}794}\approx0{,}0126<0{,}02$.`);
ds(OX,R`Trong không gian $Oxyz$, cho đường thẳng $d:\dfrac{x-1}1=\dfrac{y+1}2=\dfrac{z-2}{-2}$ và mặt phẳng $(P):2x+y-2z+3=0$.`,[R`$\vec u=(1;2;-2)$ là một vectơ chỉ phương của $d$.`,R`$d$ đi qua điểm $N(2;1;1)$.`,R`Côsin của góc giữa $d$ và $(P)$ bằng $\dfrac89$.`,R`$d$ cắt $(P)$ tại điểm $M(1;-1;2)$.`],[1,0,0,1],
 R`Với $t=1$, điểm thuộc $d$ là $(2;1;0)$ nên $N(2;1;1)\notin d$. $\sin(d,(P))=\dfrac{|2+2+4|}{3\cdot3}=\dfrac89$ nên côsin bằng $\dfrac{\sqrt{17}}9$. Thay $(1+t;-1+2t;2-2t)$ vào $(P)$ được $8t=0$ nên giao điểm là $M(1;-1;2)$.`);
tl(TP,R`Một vật chuyển động thẳng với vận tốc $v(t)=1{,}5t+2$ (m/s), $t$ tính bằng giây. Tính quãng đường (mét) vật đi được trong $4$ giây đầu tiên.`,20,R`$s=\displaystyle\int_0^4(1{,}5t+2)\,dt=\big[0{,}75t^2+2t\big]_0^4=12+8=20$ m.`);
tl(OX,R`Trong không gian $Oxyz$, tính khoảng cách giữa hai mặt phẳng song song $(P):2x-y+2z-1=0$ và $(Q):2x-y+2z+11=0$.`,4,R`$d=\dfrac{|11-(-1)|}{\sqrt{4+1+4}}=\dfrac{12}3=4$.`);
tl(DK,R`Hộp I có $3$ viên bi đỏ và $2$ viên bi xanh, hộp II có $4$ viên bi đỏ và $6$ viên bi xanh. Chọn ngẫu nhiên một hộp rồi lấy ngẫu nhiên một viên bi từ hộp đó. Biết viên bi lấy được màu đỏ, tính xác suất viên bi đó thuộc hộp I.`,0.6,R`$P(\text{đỏ})=0{,}5\cdot0{,}6+0{,}5\cdot0{,}4=0{,}5$. $P(\text{I}\mid\text{đỏ})=\dfrac{0{,}3}{0{,}5}=0{,}6$.`);
tl(TP,R`Một chiếc cổng có dạng parabol, chiều cao $4$ m, khoảng cách giữa hai chân cổng là $4$ m. Tính diện tích phần mặt phẳng giới hạn bởi cổng và mặt đất (đơn vị mét vuông, làm tròn kết quả đến hàng phần mười).`,10.7,R`Chọn hệ trục sao cho parabol có phương trình $y=4-x^2$, hai chân cổng tại $x=\pm2$. $S=\displaystyle\int_{-2}^2(4-x^2)\,dx=\dfrac{32}3\approx10{,}7$ m².`);
tl(OX,R`Trong không gian $Oxyz$ (đơn vị trên mỗi trục là kilômét), một thiết bị bay chuyển động trên đường thẳng đi qua $A(3;0;6)$ và có vectơ chỉ phương $\vec u=(1;-2;2)$. Trạm quan sát đặt tại gốc tọa độ $O$. Khoảng cách ngắn nhất từ trạm quan sát đến đường bay là bao nhiêu kilômét (làm tròn kết quả đến hàng phần trăm)?`,4.47,R`Điểm trên đường bay $M(3+t;-2t;6+2t)$. $OM^2=(3+t)^2+4t^2+(6+2t)^2=9t^2+30t+45$, nhỏ nhất khi $t=-\dfrac53$, $OM^2_{\min}=20$. Khoảng cách ngắn nhất là $\sqrt{20}\approx4{,}47$ km.`);
tl(DK,R`Một lô hàng có $10$ sản phẩm, trong đó có $3$ phế phẩm. Lấy ngẫu nhiên lần lượt hai sản phẩm, không hoàn lại. Biết sản phẩm lấy lần thứ nhất là phế phẩm, tính xác suất để sản phẩm lấy lần thứ hai cũng là phế phẩm (làm tròn kết quả đến hàng phần trăm).`,0.22,R`Sau lần thứ nhất còn $9$ sản phẩm, trong đó có $2$ phế phẩm. Xác suất bằng $\dfrac29\approx0{,}22$.`);
tuluan(TP,R`Tính diện tích hình phẳng giới hạn bởi đồ thị hai hàm số $y=x^2-2x$ và $y=x$.`,[R`Tìm đúng hoành độ giao điểm $x=0$, $x=3$`,R`Viết đúng $S=\displaystyle\int_0^3|x^2-3x|\,dx$`,R`Tính đúng $S=\dfrac92$`],[.25,.25,.5],
 R`$x^2-2x=x\Leftrightarrow x=0$ hoặc $x=3$. $S=\displaystyle\int_0^3(3x-x^2)\,dx=\Big[\dfrac{3x^2}2-\dfrac{x^3}3\Big]_0^3=\dfrac{27}2-9=\dfrac92$.`);
tuluan(OX,R`Trong không gian $Oxyz$, viết phương trình mặt phẳng $(P)$ đi qua hai điểm $A(1;1;0)$, $B(2;0;1)$ và vuông góc với mặt phẳng $(Q):x+2y-z+4=0$.`,[R`Tính đúng $\overrightarrow{AB}=(1;-1;1)$ và nêu $\vec n_Q=(1;2;-1)$`,R`Tính đúng $\vec n=[\overrightarrow{AB},\vec n_Q]=(-1;2;3)$`,R`Viết đúng phương trình $x-2y-3z+1=0$`],[.25,.5,.25],
 R`$\overrightarrow{AB}=(1;-1;1)$, $\vec n_Q=(1;2;-1)$. $\vec n=[\overrightarrow{AB},\vec n_Q]=(-1;2;3)$. $(P):-(x-1)+2(y-1)+3z=0\Leftrightarrow x-2y-3z+1=0$.`);
tuluan(DK,R`Một xưởng có hai máy. Máy I làm ra $70\%$ số sản phẩm với tỉ lệ phế phẩm $1\%$, máy II làm ra $30\%$ số sản phẩm với tỉ lệ phế phẩm $2\%$. Chọn ngẫu nhiên một sản phẩm. Tính xác suất để sản phẩm đó là phế phẩm. Biết sản phẩm đó là phế phẩm, tính xác suất nó do máy I làm ra.`,[R`Gọi biến cố và nêu đúng các xác suất đã cho`,R`Tính đúng xác suất phế phẩm $0{,}013$`,R`Tính đúng $P(A\mid B)=\dfrac7{13}$`],[.25,.25,.5],
 R`Gọi $A$: "sản phẩm do máy I làm ra", $B$: "sản phẩm là phế phẩm". $P(A)=0{,}7$, $P(B\mid A)=0{,}01$, $P(B\mid\overline A)=0{,}02$. $P(B)=0{,}7\cdot0{,}01+0{,}3\cdot0{,}02=0{,}013$. $P(A\mid B)=\dfrac{0{,}007}{0{,}013}=\dfrac7{13}\approx0{,}54$.`);
/* ---------- Học kỳ 1: câu bổ sung theo ma trận cuối kì 1 của Sở GDĐT Cần Thơ ---------- */
S="hk1";
tn(VT,R`Cho hình hộp $ABCD.A'B'C'D'$. Vectơ nào dưới đây bằng vectơ $\overrightarrow{AB}$?`,[R`$\overrightarrow{D'C'}$`,R`$\overrightarrow{CD}$`,R`$\overrightarrow{B'A'}$`,R`$\overrightarrow{AD}$`],0,
 R`$ABCD$ và $CDD'C'$ là hình bình hành nên $\overrightarrow{AB}=\overrightarrow{DC}=\overrightarrow{D'C'}$.`);
tn(VT,R`Cho tứ diện $ABCD$ và $M$ là trung điểm của đoạn thẳng $BC$. Khẳng định nào dưới đây đúng?`,[R`$\overrightarrow{AB}+\overrightarrow{AC}=\overrightarrow{AM}$`,R`$\overrightarrow{AB}-\overrightarrow{AC}=2\overrightarrow{AM}$`,R`$\overrightarrow{AB}+\overrightarrow{AC}=2\overrightarrow{AM}$`,R`$\overrightarrow{AB}+\overrightarrow{AC}=2\overrightarrow{MA}$`],2,
 R`$M$ là trung điểm của $BC$ nên $\overrightarrow{AB}+\overrightarrow{AC}=2\overrightarrow{AM}$.`);
tn(VT,R`Cho hình lập phương $ABCD.A'B'C'D'$. Góc giữa hai vectơ $\overrightarrow{AB}$ và $\overrightarrow{A'D'}$ bằng`,[R`$45^\circ$`,R`$60^\circ$`,R`$120^\circ$`,R`$90^\circ$`],3,
 R`$\overrightarrow{A'D'}=\overrightarrow{AD}$ nên góc cần tìm là $\widehat{BAD}=90^\circ$.`);
tn(VT,R`Trong không gian, cho hai vectơ $\vec a$, $\vec b$ có $|\vec a|=3$, $|\vec b|=4$ và góc giữa hai vectơ bằng $120^\circ$. Tích vô hướng $\vec a\cdot\vec b$ bằng`,["$6$","$-6$","$12$",R`$-6\sqrt3$`],1,
 R`$\vec a\cdot\vec b=3\cdot4\cdot\cos120^\circ=-6$.`);
tn(VT,R`Trong không gian $Oxyz$, cho $\overrightarrow{OM}=2\vec i-3\vec j+\vec k$. Tọa độ của điểm $M$ là`,["$(2;3;1)$","$(1;-3;2)$","$(2;-3;1)$","$(2;-3;0)$"],2,
 R`$\overrightarrow{OM}=x\vec i+y\vec j+z\vec k$ thì $M(x;y;z)$. Vậy $M(2;-3;1)$.`);
tn(VT,R`Trong không gian $Oxyz$, cho $A(1;2;-3)$ và $B(4;0;1)$. Tọa độ của vectơ $\overrightarrow{AB}$ là`,["$(3;-2;4)$","$(-3;2;-4)$","$(5;2;-2)$","$(3;2;4)$"],0,
 R`$\overrightarrow{AB}=(4-1;0-2;1+3)=(3;-2;4)$.`);
tn(VT,R`Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $M(3;-1;2)$ trên mặt phẳng $(Oxy)$ có tọa độ là`,["$(0;0;2)$","$(3;-1;0)$","$(3;0;2)$","$(0;-1;2)$"],1,
 R`Chiếu lên $(Oxy)$ thì giữ nguyên hoành độ, tung độ và cho cao độ bằng $0$: $(3;-1;0)$.`);
ds(HS,R`Cho hàm số $y=x^3-3x^2-9x+5$.`,[R`Đạo hàm của hàm số là $y'=3x^2-6x-9$.`,R`Phương trình $y'=0$ có hai nghiệm là $x=-1$ và $x=3$.`,R`Hàm số đồng biến trên khoảng $(-1;3)$.`,R`Giá trị cực đại của hàm số bằng $10$.`],[1,1,0,1],
 R`$y'=3x^2-6x-9=0\Leftrightarrow x=-1$ hoặc $x=3$. $y'<0$ trên $(-1;3)$ nên hàm số nghịch biến trên khoảng này, ý c sai. Hàm số đạt cực đại tại $x=-1$, $y(-1)=-1-3+9+5=10$.`);
ds(HS,R`Cho hàm số $y=\dfrac{x^2-x+2}{x+1}$ có đồ thị $(C)$.`,[R`$(C)$ có tiệm cận đứng là đường thẳng $x=-1$.`,R`$(C)$ có tiệm cận xiên là đường thẳng $y=x-2$.`,R`$(C)$ có tiệm cận ngang.`,R`Giao điểm của hai đường tiệm cận của $(C)$ là $I(-1;-3)$.`],[1,1,0,1],
 R`$y=x-2+\dfrac4{x+1}$ nên $(C)$ có tiệm cận đứng $x=-1$, tiệm cận xiên $y=x-2$. $\lim\limits_{x\to\pm\infty}y=\pm\infty$ nên $(C)$ không có tiệm cận ngang. Thay $x=-1$ vào $y=x-2$ được $y=-3$, vậy $I(-1;-3)$.`);
ds(HS,R`Cho hàm số $y=-x^3+3x+1$ có đồ thị như hình bên dưới.`+doThi(x=>-(x**3)+3*x+1,-3,3,-4,4),[R`Đồ thị cắt trục tung tại điểm có tung độ bằng $1$.`,R`Đồ thị nhận điểm $(0;1)$ làm tâm đối xứng.`,R`Giá trị lớn nhất của hàm số trên đoạn $[-1;2]$ bằng $3$.`,R`Giá trị nhỏ nhất của hàm số trên đoạn $[0;2]$ bằng $1$.`],[1,1,1,0],
 R`$y(0)=1$. $y''=-6x=0\Leftrightarrow x=0$ nên tâm đối xứng là $(0;1)$. $y'=-3x^2+3=0\Leftrightarrow x=\pm1$; $y(-1)=-1$, $y(1)=3$, $y(2)=-1$. Giá trị lớn nhất trên $[-1;2]$ là $3$, giá trị nhỏ nhất trên $[0;2]$ là $-1$.`);
ds(VT,R`Cho hình lập phương $ABCD.A'B'C'D'$ có cạnh bằng $2$.`,[R`$\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}$.`,R`$\overrightarrow{AA'}=\overrightarrow{CC'}$.`,R`$\overrightarrow{AB}\cdot\overrightarrow{AD}=4$.`,R`Chọn hệ trục tọa độ $Oxyz$ có $O\equiv A$, $B(2;0;0)$, $D(0;2;0)$, $A'(0;0;2)$ thì $\overrightarrow{AC'}\cdot\overrightarrow{BD'}=0$.`],[1,1,0,0],
 R`Quy tắc hình bình hành cho ý a, tính chất hình hộp cho ý b. $AB\perp AD$ nên $\overrightarrow{AB}\cdot\overrightarrow{AD}=0$. $\overrightarrow{AC'}=(2;2;2)$, $\overrightarrow{BD'}=(-2;2;2)$ nên $\overrightarrow{AC'}\cdot\overrightarrow{BD'}=-4+4+4=4$.`);
tl(HS,R`Đồ thị hàm số $y=ax^3+bx^2+cx+d$ có hai điểm cực trị là $A(0;2)$ và $B(2;-2)$. Tính giá trị của hàm số tại $x=3$.`,2,
 R`$y'=3ax^2+2bx+c$ có hai nghiệm $0$ và $2$ nên $c=0$, $b=-3a$. $y(0)=d=2$. $y(2)=8a-12a+2=-2\Rightarrow a=1$, $b=-3$. Vậy $y=x^3-3x^2+2$ và $y(3)=2$.`);
tl(VT,R`Một căn phòng dạng hình hộp chữ nhật có nền dài $8$ m, rộng $6$ m và chiều cao $4$ m. Một bóng đèn được gắn ở chính giữa trần nhà. Tính khoảng cách từ bóng đèn đến một góc của nền nhà (đơn vị mét, làm tròn kết quả đến hàng phần mười).`,6.4,
 R`Chọn hệ trục $Oxyz$ có $O$ là góc nền nhà đang xét, $Ox$ theo chiều dài, $Oy$ theo chiều rộng, $Oz$ hướng lên trần. Bóng đèn ở $M(4;3;4)$. $OM=\sqrt{4^2+3^2+4^2}=\sqrt{41}\approx6{,}4$ (m).`);
return Q})();
