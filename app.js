'use strict';
const main = document.querySelector('#main');
const pdf = 'materials/So-tay-CSDL-HK1.pdf';
const storageKey = 'csdl-hk1-2026-v1';
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const pad = n => String(n).padStart(2,'0');
const ranges = n => slides.filter(r=>+r[0]===n).map(r=>r[1]).join(' · ');
const rules = 'Thi viết tự luận trong 70 phút. Được tham khảo tài liệu, không sử dụng thiết bị điện tử.';
const reminder = 'Trong đại số quan hệ và SQL, viết 1000000, không dùng dấu phân cách hàng nghìn. Gạch chân nét liền khóa chính. Ghi rõ khóa ngoại tham chiếu đến bảng và cột nào.';
const table = () => `<table><thead><tr><th>Bài</th><th>Slide</th><th>Nội dung trọng tâm</th></tr></thead><tbody>${slides.map(([n,r,t])=>`<tr><td><a href="#bai-${n}">${pad(n)}</a></td><td>${r}</td><td>${t}</td></tr>`).join('')}</tbody></table>`;
function warn(){document.querySelector('#save-note').textContent='Không lưu được tiến độ. Hãy chép lại bài trước khi đóng trang.'}
let state={done:[],attempts:{},notes:{}};
try {Object.assign(state,JSON.parse(localStorage.getItem(storageKey)))} catch {warn()}
function save(){try {localStorage.setItem(storageKey,JSON.stringify(state))} catch {warn()}}
const link = (hash,label,primary=false)=>`<a class="btn ${primary?'primary':''}" href="${hash}">${label}</a>`;
const nextLesson = ()=> lessons.find(l=>!state.done.includes(l.n))||lessons[0];
function heroArt(){
 const box=(x,y,title,cols)=>`<g transform="translate(${x} ${y})">
 <rect x="5" y="6" width="156" height="122" rx="10" fill="#cad9ff"/>
 <rect width="156" height="122" rx="10" fill="white" stroke="#214dd7" stroke-width="1.5"/>
 <path d="M0 35V10Q0 0 10 0H146Q156 0 156 10V35Z" fill="#214dd7"/>
 <text x="14" y="23" fill="white" font-weight="700">${title}</text>
 ${cols.map(([a,b],i)=>`<text x="14" y="${58+i*25}" fill="#182c57">${a}</text><text x="109" y="${58+i*25}" fill="#214dd7" font-weight="700" font-size="12">${b}</text>`).join('')}</g>`;
 return `<svg class="art" viewBox="0 0 402 220" aria-hidden="true" font-family="Consolas,monospace" font-size="15">
 <path d="M167 68H193Q202 68 202 77V169Q202 178 211 178H235M226 169L235 178L226 187M178 59V77" fill="none" stroke="#214dd7" stroke-width="2.5"/>
 ${box(11,14,'SINH_VIEN',[['MaSV','PK'],['HoTen',''],['MaLop','FK']])}
 ${box(235,74,'DANG_KY',[['MaMon','PK FK'],['NgayDK',''],['MaSV','PK FK']])}
 <g fill="#214dd7"><text x="249" y="43" font-size="24">σ  π  ⋈</text><text x="21" y="185" font-size="18">SELECT *</text></g></svg>`
}
function overview(){
 const n=nextLesson().n, count=state.done.length;
 return `<section class="hero"><div><div class="kicker">PTIT TP.HCM &nbsp; / &nbsp; HK I 2026–2027</div>
 <h1>Ôn thi <span>Cơ sở dữ liệu</span></h1><p>${rules}</p>
 <div class="actions">${link('#bai-'+n,count===lessons.length?'Ôn lại từ đầu':(count?'Học tiếp bài '+n:'Bắt đầu học')+' &nbsp; →',true)}${link('#thi-thu','Thi thử 70 phút')}</div></div>${heroArt()}</section>
 <div class="section-head"><h2>Học theo đề cương</h2><div class="progress"><span>${count}/6 bài đã học</span><progress value="${count}" max="6"></progress></div></div>
 <div class="grid">${lessons.map(l=>`<a class="tile" href="#bai-${l.n}">
 <div class="row"><b class="chip">Bài ${pad(l.n)}</b>${state.done.includes(l.n)?'<b class="ok">✓ Đã học</b>':'<span class="arrow">↗</span>'}</div><h3>${l.title}</h3><p>${l.intro}</p>
 <small>Slide ${ranges(l.n)}</small></a>`).join('')}</div>
 <aside class="callout"><strong>Khi viết bài</strong><p>${reminder}</p><a href="#tai-lieu">Xem bảng slide và tải sổ tay →</a></aside>`;
}
function relations(s,ref){
 return `<div class="relations">${s.map(([t,k,c])=>`<div><b>${t}</b>(<u>${k}</u>, ${c})</div>`).join('')}</div><p>${ref}</p>`;
}
function diagram(ex){
 const s=ex?.schema||schema, a=ex?.id==='A', b=ex?.id==='B';
 const node=(i,x,y)=>{
 const [name,key,cols]=s[i], fields=cols.split(', ');
 if(i===1) fields.pop();
 return `<g transform="translate(${x} ${y})"><rect width="178" height="88" rx="3" fill="#f0f5ff" stroke="#2755b5" stroke-width="1.6"/>
 <text y="23" x="89" font-weight="bold" fill="#2049bc">${name}</text><text x="89" y="48" text-decoration="underline">${key}</text><text x="89" y="71">${fields.join(', ')}</text></g>`;
 };
 const edge=(y,label,min,max)=>`<g transform="translate(0 ${y})">
 <path d="M184 0H286M434 0H536M286 0L360 -36L434 0L360 36Z" fill="white" stroke="#345188" stroke-width="1.6"/>
 <text x="235" y="-9">${min}</text><text x="484" y="-9">${max}</text><text x="360" y="5" font-weight="600">${label}</text></g>`;
 const title = a?'KH (0,N) Đặt (1,1) DON. DON (1,N) Gồm (0,N) SP.':b?'PHONG (0,N) Thuộc (1,1) NV. NV (0,N) Tham gia (0,N) DA.':'LOP (0,N) Thuộc (1,1) SV. SV (0,N) Đăng ký (0,N) MON.';
 return `<div class="scroll"><svg class="diagram" viewBox="0 0 720 287" role="img" aria-label="${title}" text-anchor="middle" font-size="16" fill="#142c55">
 ${node(0,6,4)}${node(1,536,4)}${edge(48,a?'Đặt':'Thuộc','(0,N)','(1,1)')}
 ${node(1,6,120)}${node(2,536,120)}${edge(164,a?'Gồm':b?'Tham gia':'Đăng ký',a?'(1,N)':'(0,N)','(0,N)')}
 ${s[3][2].split(', ').map((col,i,cols)=>{const x=cols.length===1?360:286+148*i;return `<path d="M360 200 L${x} 240" stroke="#345188" stroke-width="1.6"/><ellipse cx="${x}" cy="260" rx="68" ry="22" fill="#eef9f5" stroke="#277565"/><text x="${x}" y="265">${col}</text>`}).join('')}
 </svg></div><p class="muted">${s[1][0]} ở hai dòng là cùng một tập thực thể. ${a?'SoLuong phụ thuộc vào cả đơn và sản phẩm.':b?'SoGio thuộc từng cặp nhân viên và dự án. Cùng người có thể làm số giờ khác nhau trên hai dự án.':'NgayDK và Diem gắn với từng cặp sinh viên và môn.'}</p>`;
}
function code(s){return `<pre><code>${esc(s)}</code></pre>`}
function content(v,ex){
 if(v==='SCHEMA') return relations(ex?.schema||schema,ex?.refs||refs);
 if(v==='ER') return diagram(ex);
 if(v==='SQL') return sql.map((r,i)=>question(r,i)).join('');
 if(Array.isArray(v)) return `<ul>${v.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`;
 if(v.code) return code(v.code)+`<p>${esc(v.note)}</p>`;
 return `<p>${esc(v)}</p>`;
}
const note=(key,label,rows)=>`<textarea aria-label="${label}" data-note="${key}" rows="${rows}" spellcheck="false" placeholder="Viết thử ở đây hoặc làm trên giấy…">${esc(state.notes[key]||'')}</textarea>`;
function question([title,q,query,why],i,print=false){
 const ans=code(query)+content(why);
 return `<section class="question"><h3>${pad(i+1)} · ${title}</h3>${content(q)}${print?ans:note('sql'+i,title,3)+`<details><summary>Xem lời giải</summary>${ans}</details>`}</section>`;
}
function drills(l,print=false){
 return `<h2>Tự kiểm tra</h2>${l.drills.map(([q,a],i)=>print?`<p><strong>${esc(q)}</strong> ${esc(a)}</p>`:`<div class="question"><strong>${esc(q)}</strong>${note('b'+l.n+'q'+i,q,2)}<details><summary>Đối chiếu đáp án</summary>${content(a)}</details></div>`).join('')}`;
}
const blocks = l=>l.blocks.map(([title,v])=>`<h2>${title}</h2>${content(v)}`).join('');
function lesson(l){
 const next=lessons[lessons.indexOf(l)+1], done=state.done.includes(l.n);
 return `<div class="reader"><aside class="side"><div class="kicker">Đề cương</div>${lessons.map(t=>`<a class="${l===t?'active':''}" aria-label="Bài ${t.n} · ${t.title}" href="#bai-${t.n}"><span>${pad(t.n)}</span>${t.title}${state.done.includes(t.n)?' ✓':''}</a>`).join('')}<a href="#tai-lieu">↓ &nbsp; Tải sổ tay PDF</a></aside>
 <article><div class="kicker">Bài ${pad(l.n)} &nbsp; / &nbsp; Slide ${ranges(l.n)}</div><h1>${l.title}</h1><p class="lead">${l.intro}</p>
 ${blocks(l)}${drills(l)}
 <div class="actions"><button id="complete" aria-pressed="${done}">${done?'✓ Đã học · Bỏ đánh dấu':'Đánh dấu đã học'}</button>${next?link('#bai-'+next.n,'Học bài '+next.n+' →',true):link('#thi-thu','Thi thử →',true)}</div></article></div>`;
}

const practiceNote = 'Hai đề tự soạn theo đề cương, dùng để luyện viết và tự đối chiếu. Số câu và cách chia phần do người soạn đề luyện lựa chọn.';
function examList(){
 return `<div class="page"><div class="kicker">Tự luận &nbsp; / &nbsp; 70 phút</div><h1>Thi thử trên giấy hoặc trên web</h1>
 <p class="lead">${practiceNote}</p><p>Chuẩn bị giấy để vẽ ER. Khi bắt đầu, đồng hồ chạy liên tục kể cả khi bạn đóng trang. Hết giờ, bài tự chuyển sang phần đối chiếu. Bài làm chỉ lưu trong trình duyệt này.</p>
 <div class="grid two">${exams.map(ex=>{
 const a=state.attempts[ex.id];
 return `<section class="tile"><b class="chip">Đề ${ex.id} · 6 câu</b><h2>${ex.name}</h2><p>${ex.desc}</p>
 ${link('#de-'+ex.id,a?(a.finished||a.end<=Date.now()?'Xem lại bài':'Tiếp tục làm bài'):'Bắt đầu · 70 phút',true)}</section>`
 }).join('')}</div><div class="callout"><strong>Muốn làm trên giấy?</strong><p>Mở sổ tay và chỉ in các trang đề trước. Lời giải nằm ở các trang riêng.</p>${link('#tai-lieu','Chọn trang in →')}</div></div>`;
}
function promptText(q){return esc(q).replace(/ ([b-e]\))/g,'<br>$1')}
function answer(ex,i){
 const [,,v,why]=ex.parts[i];
 return ((i===3||i===4||why)?code(v):content(v,ex))+(why?content(why):'');
}
function story(ex){
 return `<div class="callout"><strong>Bối cảnh</strong>${content(ex.story)}<p class="muted">Để dễ so đáp án, có thể dùng các tên ${ex.id==='A'?'KH, DON, SP, CT (chi tiết đơn)':'PHONG, NV, DA, PC (phân công)'}. Nêu rõ ký hiệu nếu bạn đặt tên khác.</p></div>`;
}
function exam(ex,a){
 const done=a.finished;
 return `<div class="page exam"><div class="kicker">Đề luyện ${ex.id} &nbsp; / &nbsp; 70 phút</div><h1>${ex.name}</h1>
 <div class="bar">${done?`<strong>${a.timeout?'Hết giờ':'Đã nộp'} · Tự đối chiếu</strong><span id="self">${a.checked.filter(Boolean).length}/6 câu tự đánh giá đúng</span>`:`<strong>Thời gian còn lại &nbsp; <time id="timer"></time></strong><button class="primary" id="submit">Nộp bài</button>`}</div>
 ${story(ex)}
 ${ex.parts.map(([t,q],i)=>`<section class="question"><h2>Câu ${i+1} · ${t}</h2><p>${promptText(q)}</p>
 ${done?`<div class="draft"><small>Bài của bạn</small><div>${esc(a.answers[i]||'Chưa nhập bài trên web.')}</div></div><h3>Gợi ý giải</h3>${answer(ex,i)}<label><input type="checkbox" data-self="${i}" ${a.checked[i]?'checked':''}> Tôi đã làm đúng câu này</label>`:`<textarea data-index="${i}" rows="${i===4?10:4}" aria-label="Câu ${i+1}" spellcheck="false" placeholder="${i===1?'Vẽ trên giấy, có thể ghi bản số ở đây…':'Nhập bài làm hoặc viết trên giấy…'}">${esc(a.answers[i]||'')}</textarea>`}</section>`).join('')}
 <div class="actions">${link('#thi-thu','← Danh sách đề')}${done?'<button id="retry">Làm lại đề này</button>':'<button id="finish" class="primary">Nộp bài</button>'}</div></div>`;
}
function resources(){
 return `<div class="page"><div class="kicker">Tài liệu in &nbsp; / &nbsp; HK I 2026–2027</div><h1>Sổ tay ôn thi CSDL</h1><p class="lead">${rules}</p>
 <section class="callout"><h2>Bản in theo đề cương</h2><p>Trang 1–9 gồm bảng slide, lý thuyết, sơ đồ và bài tập mẫu. In riêng trang 10 và 13 để làm đề A và B. Đáp án nằm ở hai trang sau mỗi đề.</p><div class="actions">${link(pdf,'Mở sổ tay PDF ↗',true)}<a class="btn" href="${pdf}" download>Tải xuống</a></div></section>
 <h2>Slide trọng tâm</h2><p>Chọn số bài để học trên web. Khi ôn, đối chiếu thêm với slide bài giảng và bài tập trên lớp.</p>${table()}
 <p class="muted">Nguồn phạm vi và số slide là đề cương ôn tập cuối kỳ Cơ sở dữ liệu HK I 2026–2027 gửi sinh viên. Ví dụ và lời giải được biên soạn để tự học.</p>
 <details><summary>Tài liệu cũ ngoài lộ trình</summary><p><a href="materials/On_thi_CSDL_PTIT_HCM.pdf">Bản ôn tổng hợp cũ</a> có nội dung và thời lượng luyện đề khác đề cương kỳ này.</p></details></div>`;
}
function booklet(){
 const sheet=(meta,title,body)=>`<section class="sheet"><div class="kicker">${meta}</div><h1>${title}</h1>${body}</section>`;
 let pages=sheet('PTIT TP.HCM   /   HK I 2026–2027','Sổ tay ôn thi Cơ sở dữ liệu',`<p class="lead">${rules}</p>
 <h2>Slide trọng tâm theo đề cương gửi sinh viên</h2>${table()}
 <h2>Cách dùng sổ tay</h2><ul><li>Trang 2–4 · Ôn khái niệm, tự vẽ ER rồi chuyển sang bảng.</li><li>Trang 5–9 · Viết đại số quan hệ, SQL và phân tích ràng buộc.</li><li>Trang 10 và 13 · In hai đề tự luận. Lời giải ở trang 11–12 và 14–15.</li></ul>
 <div class="callout"><strong>Trước khi nộp</strong><p>${reminder}</p><p>Kiểm tra bản số ở cả hai đầu, điều kiện kết và các cột kết quả. Soát trường hợp không có dòng liên quan và trường hợp NULL.</p></div>
 <p>${practiceNote} Hãy đối chiếu thêm với slide và bài tập đã làm trên lớp.</p>`);
 for(const l of lessons){
 const meta='Bài '+pad(l.n)+'   /   Slide '+ranges(l.n);
 if(l.n!==5){pages+=sheet(meta,l.title,blocks(l)+drills(l,true));continue}
 const chunk=(i,j)=>sql.slice(i,j).map((r,k)=>question(r,i+k,true)).join('');
 pages+=sheet(meta,'SQL · Lọc và kết bảng',content('SCHEMA')+content(sample)+chunk(0,4));
 pages+=sheet(meta,'SQL · Thống kê và truy vấn lồng',content(l.blocks[2][1])+chunk(4,8));
 pages+=sheet(meta,'SQL · Sửa, xóa và tạo bảng',chunk(8,11)+drills(l,true));
 }
 for(const ex of exams){
 const parts=(start,end,show)=>ex.parts.slice(start,end).map(([t,q],k)=>`<h2>Câu ${start+k+1} · ${t}</h2>${show?answer(ex,start+k):`<p>${promptText(q)}</p>`}`).join('');
 pages+=sheet('Đề tự luyện '+ex.id+'   /   Tự luận 70 phút',ex.name,story(ex)+parts(0,6,false));
 pages+=sheet('Gợi ý giải đề '+ex.id+'   /   '+ex.name,'Lý thuyết và thiết kế',parts(0,3,true));
 pages+=sheet('Gợi ý giải đề '+ex.id+'   /   '+ex.name,'Truy vấn và ràng buộc',parts(3,6,true));
 }
 return pages;
}
const modal=document.querySelector('#confirm');
function ask(title,body,ok,action){
 document.querySelector('#dialog-title').textContent=title;
 document.querySelector('#dialog-text').textContent=body;
 document.querySelector('#dialog-ok').textContent=ok;
 modal.returnValue='';
 modal.onclose=()=>{if(modal.returnValue==='ok') action()};
 modal.showModal();
}
let ticker;
function render(){
 clearInterval(ticker);
 if(modal.open) modal.close('cancel');
 const hash=location.hash.slice(1);
 const l=hash==='ly-thuyet'?nextLesson():lessons.find(t=>'bai-'+t.n===hash);
 const ex=exams.find(t=>'de-'+t.id===hash);
 const printing=hash==='ban-in';
 document.body.classList.toggle('print',printing);
 let tab='tong-quan';
 if(l){
 tab='ly-thuyet';
 main.innerHTML=lesson(l);
 const btn=main.querySelector('#complete');
 btn.onclick=()=>{
 const yes=!state.done.includes(l.n);
 state.done=yes?[...state.done,l.n]:state.done.filter(n=>n!==l.n);
 save();
 btn.textContent=yes?'✓ Đã học · Bỏ đánh dấu':'Đánh dấu đã học';
 btn.setAttribute('aria-pressed',yes);
 const item=main.querySelector('.side .active');
 item.innerHTML=`<span>${pad(l.n)}</span>${l.title}${yes?' ✓':''}`;
 };
 }else if(ex){
 tab='thi-thu';
 const a=state.attempts[ex.id]??={end:Date.now()+70*60000,answers:[],checked:[],finished:false};
 if(!a.finished && Date.now()>=a.end) a.finished=a.timeout=true;
 save();
 main.innerHTML=exam(ex,a);
 if(!a.finished){
 const tick=()=>{
 const s=Math.ceil((a.end-Date.now())/1000);
 if(s<=0){render();return}
 const timer=main.querySelector('#timer');
 timer.textContent=pad(Math.floor(s/60))+':'+pad(s%60);
 timer.classList.toggle('urgent',s<300);
 };
 ticker=setInterval(tick,500);tick();
 if(a.finished)return;
 const submit=()=>ask('Nộp bài đề '+ex.id+'?', 'Sau khi nộp, bạn có thể xem bài làm và tự đối chiếu với lời giải.','Nộp bài',()=>{a.finished=true;save();render()});
 main.querySelector('#submit').onclick=submit;
 main.querySelector('#finish').onclick=submit;
 }else{
 main.querySelector('#retry').onclick=()=>ask('Làm lại đề '+ex.id+'?','Bài làm và tự đánh giá của đề này sẽ bị xóa. Đồng hồ mới bắt đầu từ 70 phút.','Làm lại',()=>{delete state.attempts[ex.id];save();render()});
 }
 }else if(hash==='thi-thu'||hash==='trac-nghiem'){
 tab='thi-thu'; main.innerHTML=examList();
 }else if(hash==='tai-lieu'||printing){
 tab='tai-lieu'; main.innerHTML=printing?booklet():resources();
 }else main.innerHTML=overview();
 for(const a of document.querySelectorAll('nav a')){
 if(a.hash==='#'+tab)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 }
 document.title=main.querySelector('h1').textContent+' · PTIT HCM';
 main.focus({preventScroll:true});
 window.scrollTo(0,0);
 if(l){
 const active=main.querySelector('.side .active');
 active.parentElement.scrollLeft=active.offsetLeft-active.parentElement.offsetLeft-20;
 }
}
main.addEventListener('input',e=>{
 const el=e.target,d=el.dataset;
 if(d.note)state.notes[d.note]=el.value;
 else {
 const a=state.attempts[location.hash.slice(4)];
 if(!a)return;
 if(d.index!==undefined && !a.finished){
 if(Date.now()>=a.end){render();return}
 a.answers[d.index]=el.value;
 } else if(d.self!==undefined && a.finished){
 a.checked[d.self]=el.checked;
 main.querySelector('#self').textContent=a.checked.filter(Boolean).length+'/6 câu tự đánh giá đúng';
 }
 }
 save();
});
document.querySelector('.skip').onclick=e=>{e.preventDefault();main.focus()};
window.addEventListener('hashchange',render);
render();
