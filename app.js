'use strict';
(() => {
  const DATA = window.STUDY_DATA;
  const KEY = 'csdl-ptit-study-v1';
  const $ = selector => document.querySelector(selector);
  const $$ = selector => Array.from(document.querySelectorAll(selector));
  const escape = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fresh = () => ({completed:[],lastTopic:1,schedule:7,quiz:null});
  let state = fresh();
  let storageAvailable = true;
  let toastTimeout;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && typeof saved === 'object') {
      state.completed = Array.isArray(saved.completed) ? [...new Set(saved.completed.filter(n => Number.isInteger(n) && n >= 1 && n <= 8))] : [];
      state.lastTopic = Number.isInteger(saved.lastTopic) && saved.lastTopic >= 1 && saved.lastTopic <= 8 ? saved.lastTopic : 1;
      state.schedule = saved.schedule === 2 ? 2 : 7;
      const q = saved.quiz;
      if (q && (q.exam === 'A' || q.exam === 'B') && Array.isArray(q.answers) && q.answers.length === 20) {
        state.quiz = {exam:q.exam,answers:q.answers.map(a => Number.isInteger(a) && a >= 0 && a <= 3 ? a : null),flags:Array.isArray(q.flags) ? q.flags.map(Boolean).slice(0,20) : Array(20).fill(false),index:Number.isInteger(q.index) && q.index>=0 && q.index<20 ? q.index : 0,submitted:q.submitted === true};
      }
    }
  } catch (_) { storageAvailable = false; }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (_) { storageAvailable = false; }
    $('#save-label').textContent = storageAvailable ? 'Lưu tiến độ trên thiết bị' : 'Tiến độ chỉ giữ trong phiên này';
  }
  function toast(text) {
    clearTimeout(toastTimeout); $('#toast').textContent=text; $('#toast').hidden=false;
    toastTimeout=setTimeout(() => { $('#toast').hidden=true; },2600);
  }
  const schedules = {
    7:['Tổng quan, ER và ánh xạ sang bảng','Mô hình quan hệ, khóa và ràng buộc','Đại số và phép tính quan hệ','SQL cơ bản, kết bảng và thống kê','Bao đóng, tìm khóa và chuẩn hóa','Làm đề A rồi chữa từng câu sai','Làm đề B, ôn lại phần còn yếu'],
    2:['Học các bài mẫu ER, SQL, bao đóng và chuẩn hóa','Làm đề A/B, chữa lỗi; ôn phép tính và ràng buộc']
  };
  function renderOverview() {
    const n=state.completed.length;
    $('#overview-progress').textContent=`${n} / 8`;
    $('#reading-progress').style.width=`${n/8*100}%`;
    $('#progress-caption').textContent=`${Math.round(n/8*100)}% chủ đề đã học`;
    const next=DATA.chapters.find(c=>!state.completed.includes(c.id)) || DATA.chapters[7];
    $('#next-topic').textContent = n===8 ? 'Đã đi qua cả 8 chủ đề' : next.title;
    $('#next-description').textContent = n===8 ? 'Đến phần trắc nghiệm để kiểm tra lại kiến thức.' : next.description;
    $('#continue-link').href=n===8 ? '#trac-nghiem' : `#ly-thuyet/${next.id}`;
    $('#continue-link').textContent=n===8 ? 'Luyện trắc nghiệm →' : 'Mở chủ đề →';
    $('#schedule-list').innerHTML=schedules[state.schedule].map((s,i)=>`<li><strong>BUỔI ${i+1}</strong><span>${escape(s)}</span></li>`).join('');
    $$('[data-schedule]').forEach(b=>{b.classList.toggle('active',Number(b.dataset.schedule)===state.schedule);b.setAttribute('aria-pressed',String(Number(b.dataset.schedule)===state.schedule));});
  }
  function renderLesson(id) {
    const c=DATA.chapters.find(c=>c.id===id) || DATA.chapters[0];
    state.lastTopic=c.id;save();
    $('#topic-list').innerHTML=DATA.chapters.map(t=>`<button class="topic-button ${t.id===c.id?'active':''}" data-topic="${t.id}" ${t.id===c.id?'aria-current="true"':''}><span class="topic-number">${String(t.id).padStart(2,'0')}</span><span>${escape(t.short)}</span>${state.completed.includes(t.id)?'<span class="topic-done" aria-label="Đã học">✓</span>':''}</button>`).join('');
    $('#lesson').innerHTML=`<span class="pill">CHỦ ĐỀ ${String(c.id).padStart(2,'0')} / 08</span><h2>${escape(c.title)}</h2><p class="topic-summary">${escape(c.description)}</p><h3>Những ý cần nắm</h3><ul>${c.points.map(p=>`<li>${escape(p)}</li>`).join('')}</ul><h3>${escape(c.exampleTitle)}</h3><p>${escape(c.example)}</p><pre><code>${escape(c.code)}</code></pre><p class="mistake"><strong>Lỗi cần tránh.</strong> ${escape(c.mistake)}</p><details><summary>Tự kiểm tra: ${escape(c.check)}</summary><p>${escape(c.checkAnswer)}</p></details><div class="lesson-bottom"><label class="check-complete"><input id="complete-topic" type="checkbox" ${state.completed.includes(c.id)?'checked':''}>Tôi đã ôn xong phần này</label><a class="button secondary" href="${c.id<8?'#ly-thuyet/'+(c.id+1):'#trac-nghiem'}">${c.id<8?'Chủ đề tiếp →':'Luyện trắc nghiệm →'}</a></div>`;
    $('#complete-topic').addEventListener('change',event=>{
      if(event.target.checked)state.completed=[...new Set([...state.completed,c.id])];
      else state.completed=state.completed.filter(n=>n!==c.id);
      save();renderOverview();renderLesson(c.id);toast(event.target.checked?'Đã lưu phần học xong':'Đã bỏ đánh dấu phần học');
    });
  }
  function route() {
    const parts=location.hash.slice(1).split('/');
    const valid=['tong-quan','ly-thuyet','trac-nghiem','tai-lieu'];
    const view=valid.includes(parts[0]) ? parts[0] : 'tong-quan';
    $$('.view').forEach(e=>e.hidden=e.id!==`view-${view}`);
    $$('[data-route]').forEach(a=>{a.classList.toggle('active',a.dataset.route===view);if(a.dataset.route===view)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    const names={'tong-quan':'Tổng quan','ly-thuyet':'Học theo chủ đề','trac-nghiem':'Luyện trắc nghiệm','tai-lieu':'Tài liệu PDF'};
    $('#page-label').textContent=names[view];document.title=`${names[view]} · Ôn CSDL PTIT HCM`;
    if(view==='tong-quan')renderOverview();
    if(view==='ly-thuyet')renderLesson(Number(parts[1]) || state.lastTopic);
    if(view==='trac-nghiem')renderQuiz();
    if(view==='tai-lieu' && !$('#pdf-frame').getAttribute('src'))$('#pdf-frame').src=$('#pdf-frame').dataset.src;
    window.scrollTo({top:0,behavior:'instant'});
  }
  function startQuiz(exam) {
    state.quiz={exam,answers:Array(20).fill(null),flags:Array(20).fill(false),index:0,submitted:false};
    save();renderQuiz();
  }
  function renderQuiz() {
    const q=state.quiz;
    $('#quiz-setup').hidden=Boolean(q);$('#quiz-active').hidden=!q;$('#new-quiz').hidden=!q;
    if(!q)return;
    const questions=DATA.exams[q.exam],item=questions[q.index],answered=q.answers.filter(a=>a!==null).length;
    $('#quiz-caption').textContent=`ĐỀ ${q.exam} · CÂU ${q.index+1} / 20`;
    $('#exam-name').textContent=`ĐỀ ${q.exam}`;
    $('#question-progress').style.width=`${(q.index+1)/20*100}%`;
    $('#question-text').textContent=`${q.index+1}. ${item.question}`;
    $('#flag-question').setAttribute('aria-pressed',String(Boolean(q.flags[q.index])));
    $('#flag-question').textContent=q.flags[q.index]?'★ Đã đánh dấu':'☆ Đánh dấu';
    $('#answer-options').innerHTML='<legend class="sr-only">Chọn đáp án</legend>'+item.options.map((o,i)=>{
      const selected=q.answers[q.index]===i;
      const result=q.submitted?(i===item.answer?' correct':selected?' incorrect':''):'';
      return `<button type="button" class="answer-option${selected?' selected':''}${result}" data-answer="${i}" aria-pressed="${selected}" ${q.submitted?'disabled':''}><span class="letter">${String.fromCharCode(65+i)}</span><span>${escape(o)}</span></button>`;
    }).join('');
    $('#answer-count').textContent=`${answered}/20 đã chọn`;
    $('#previous-question').disabled=q.index===0;
    $('#next-question').disabled=q.index===19;
    $('#question-grid').innerHTML=questions.map((question,i)=>{
      const answer=q.answers[i];
      return `<button class="question-chip${answer!==null?' answered':''}${i===q.index?' current':''}${q.flags[i]?' flagged':''}${q.submitted?(answer===question.answer?' correct':' wrong'):''}" data-question="${i}" aria-label="Câu ${i+1}${answer!==null?', đã chọn':', chưa chọn'}${q.flags[i]?', đánh dấu':''}" ${i===q.index?'aria-current="true"':''}>${i+1}</button>`;
    }).join('');
    $('#submit-quiz').hidden=q.submitted;
    $('#submit-quiz').textContent=answered<20?`Nộp bài · còn ${20-answered} câu trống`:'Nộp bài';
    $('#quiz-result').hidden=!q.submitted;$('#review-wrong').hidden=!q.submitted;
    $('#answer-explanation').hidden=!q.submitted;
    if(q.submitted){
      const score=questions.filter((question,i)=>q.answers[i]===question.answer).length;
      $('#quiz-result').innerHTML=`<div><h2>Đã hoàn thành đề ${q.exam}</h2><p>${score===20?'Bạn đã trả lời đúng tất cả câu. Hãy thử bài tự luận trong PDF.':'Chọn một câu để đọc giải thích và ôn lại phần chưa chắc.'}</p></div><div class="result-score">${score}<span> / 20</span></div>`;
      const correct=q.answers[q.index]===item.answer;
      $('#answer-explanation').classList.toggle('wrong',!correct);
      $('#answer-explanation').innerHTML=`<strong>${correct?'✓ Chính xác':q.answers[q.index]===null?'Bạn chưa trả lời câu này':'Cần xem lại'} · Đáp án ${String.fromCharCode(65+item.answer)}</strong>${escape(item.explanation)}`;
      $('#review-wrong').disabled=score===20;
    }
  }
  function moveQuestion(delta){if(!state.quiz)return;state.quiz.index=Math.max(0,Math.min(19,state.quiz.index+delta));save();renderQuiz();}
  document.addEventListener('click',event=>{
    const schedule=event.target.closest('[data-schedule]');
    if(schedule){state.schedule=Number(schedule.dataset.schedule);save();renderOverview();}
    const topic=event.target.closest('[data-topic]');if(topic)location.hash=`ly-thuyet/${topic.dataset.topic}`;
    const start=event.target.closest('.start-quiz');if(start)startQuiz(start.dataset.exam);
    const answer=event.target.closest('[data-answer]');
    if(answer && state.quiz && !state.quiz.submitted){state.quiz.answers[state.quiz.index]=Number(answer.dataset.answer);save();renderQuiz();}
    const question=event.target.closest('[data-question]');if(question && state.quiz){state.quiz.index=Number(question.dataset.question);save();renderQuiz();}
  });
  $('#previous-question').addEventListener('click',()=>moveQuestion(-1));
  $('#next-question').addEventListener('click',()=>moveQuestion(1));
  $('#flag-question').addEventListener('click',()=>{if(!state.quiz)return;const q=state.quiz;q.flags[q.index]=!q.flags[q.index];save();renderQuiz();});
  $('#submit-quiz').addEventListener('click',()=>{if(!state.quiz)return;state.quiz.submitted=true;save();renderQuiz();$('#quiz-result').scrollIntoView({block:'start'});});
  $('#review-wrong').addEventListener('click',()=>{const q=state.quiz;if(!q)return;const qs=DATA.exams[q.exam];for(let i=1;i<=20;i++){const next=(q.index+i)%20;if(q.answers[next]!==qs[next].answer){q.index=next;save();renderQuiz();return;}}});
  $('#new-quiz').addEventListener('click',()=>{
    if(state.quiz && !state.quiz.submitted && state.quiz.answers.some(a=>a!==null) && !window.confirm('Bỏ bài đang làm để chọn đề khác? Tiến độ bài này sẽ được xóa.'))return;
    state.quiz=null;save();renderQuiz();
  });
  document.addEventListener('keydown',event=>{
    if(event.altKey||event.ctrlKey||event.metaKey||!location.hash.startsWith('#trac-nghiem')||!state.quiz||/INPUT|TEXTAREA|SELECT/.test(event.target.tagName))return;
    if(['ArrowLeft','ArrowRight'].includes(event.key)){event.preventDefault();moveQuestion(event.key==='ArrowLeft'?-1:1);}
    if(/^[1-4]$/.test(event.key)&&!state.quiz.submitted){event.preventDefault();state.quiz.answers[state.quiz.index]=Number(event.key)-1;save();renderQuiz();}
  });
  window.addEventListener('hashchange',route);
  save();renderOverview();route();
})();
