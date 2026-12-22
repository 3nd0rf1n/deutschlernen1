function shuffle(values){
  const copy=values.slice();
  for(let i=copy.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];
  }
  return copy;
}
function normalize(text){
  return String(text).normalize('NFC').trim().toLocaleLowerCase('de')
    .replace(/[.,!?;:„“”"…]/g,' ').replace(/\s+/g,' ').trim();
}
function checkAnswer(q,value){
  if(q.type==='match')return value===true;
  return [q.answer,...(q.accepted||[])].some(a=>normalize(a)===normalize(value));
}
let quiz=null;
function startQuestions(config){
  quiz={...config,index:config.results.length};
  if(quiz.index>=quiz.items.length)return finishQuestions();
  showQuestion();
}
function finishQuestions(){
  const current=quiz;quiz=null;
  current.finish(current.results);
}
function showQuestion(){
  const {items,index,frame,guided,exam}=quiz;
  const q=items[index];quiz.q=q;quiz.locked=false;
  const options=q.options?shuffle(q.options):null;
  const listen=q.audio?`<div class="listen">${panda('gif-listening','mini')}${btn(icon('listen')+' Послухати','listen','secondary')}${btn(icon('slow'),'slow','circle','aria-label="Повільно"')}</div>`:'';
  const prompt=q.type==='order'?'Порядок слів':q.type==='match'?'Словник':q.audio?'Аудіювання':q.reading?'Читання':options?'Вибери відповідь':'Напиши відповідь';
  const form=options?`<div class="options">${options.map(a=>btn(esc(a),'choose','option','data-value="'+esc(a)+'"')).join('')}</div>`:
    q.type==='match'?'<div id="pairs"></div>':`<form data-form="answer" class="answer">
      ${q.type==='order'?'<div id="order"></div>':`<input name="response" lang="de" autocomplete="off" spellcheck="false" aria-label="Відповідь" placeholder="Твоя відповідь" maxlength="450">
      <div class="row keys">${['ä','ö','ü','ß'].map(c=>btn(c,'letter','key')).join('')}</div>`}
      <button class="primary wide">${exam?'Відповісти':'Перевірити'}</button></form>`;
  frame(`<section class="panel question">
    <div class="between"><b class="eyebrow">${prompt}</b><small>${index+1} / ${items.length}</small></div>
    ${listen}${q.reading?`<blockquote lang="de">${esc(q.reading)}</blockquote>`:''}
    <h2>${esc(q.q)}</h2>
    ${guided&&q.hint?`<p class="hint">${icon('hint')} ${esc(q.hint)}</p>`:''}
    <div id="interaction">${form}
    ${q.type!=='match'?btn(exam?'Пропустити':'Не знаю','skip','skip'):''}</div>
    <div id="feedback" aria-live="polite"></div></section>`,index,items.length);
  if(q.type==='order'){
    quiz.tokens=shuffle(q.answer.split(/\s+/));quiz.selected=[];renderOrder();
  }
  if(q.type==='match'){
    quiz.right=shuffle(q.pairs.map((_,i)=>i));quiz.paired=[];quiz.left=null;quiz.missed=false;renderPairs();
  }
  window.scrollTo(0,0);
}
function renderOrder(){
  const {tokens,selected}=quiz;
  const token=(i,action)=>btn(esc(tokens[i]),action,'token','data-i="'+i+'"');
  document.querySelector('#order').innerHTML=`<div class="sentence">${selected.map(i=>token(i,'removeToken')).join('')||'<small>Торкнися слів у правильному порядку</small>'}</div>
    <div class="tokens">${tokens.map((_,i)=>selected.includes(i)?'':token(i,'addToken')).join('')}</div>`;
}
actions.addToken=el=>{quiz.selected.push(+el.dataset.i);renderOrder();};
actions.removeToken=el=>{quiz.selected=quiz.selected.filter(i=>i!==+el.dataset.i);renderOrder();};
function renderPairs(){
  const {q,right,paired,left}=quiz;
  const cell=(i,side)=>btn(esc(q.pairs[i][side]),side?'pairRight':'pairLeft','option '+(paired.includes(i)?'good':!side&&left===i?'picked':''),'data-i="'+i+'" '+(paired.includes(i)?'disabled':''));
  document.querySelector('#pairs').innerHTML=`<div>${q.pairs.map((_,i)=>cell(i,0)).join('')}</div><div>${right.map(i=>cell(i,1)).join('')}</div>`;
}
actions.pairLeft=el=>{quiz.left=+el.dataset.i;renderPairs();};
actions.pairRight=el=>{
  if(quiz.left==null)return notify('Спочатку вибери слово ліворуч.');
  if(quiz.left!==+el.dataset.i){
    quiz.missed=true;el.classList.add('bad');notify('Це інше значення. Спробуй ще раз.');return;
  }
  quiz.paired.push(quiz.left);quiz.left=null;renderPairs();
  if(quiz.paired.length===quiz.q.pairs.length)submitAnswer(!quiz.missed);
};
actions.listen=()=>speak(quiz.q.audio);
actions.slow=()=>speak(quiz.q.audio,.65);
actions.letter=el=>{
  const field=document.querySelector('[name=response]');
  field.setRangeText(el.textContent,field.selectionStart,field.selectionEnd,'end');field.focus();
};
actions.answer=form=>{
  const value=quiz.q.type==='order'?quiz.selected.map(i=>quiz.tokens[i]).join(' '):form.elements.response.value.trim();
  if(!value)return notify('Спочатку дай відповідь.');
  submitAnswer(value);
};
actions.choose=el=>submitAnswer(el.dataset.value);
actions.skip=()=>submitAnswer('');
function submitAnswer(value){
  if(!quiz||quiz.locked)return;
  if(quiz.deadline&&Date.now()>=quiz.deadline)return finishQuestions();
  quiz.locked=true;AudioManager.stopSpeaking();
  const {q,exam,index,results}=quiz,ok=checkAnswer(q,value);
  results.push({ok,value});
  if(!quiz.placement)scoreAnswer(ok);
  quiz.persist?.(results);
  if(exam)return actions.nextQuestion();
  if(!quiz.persist)save();fx(ok?'correct':'retry');
  const box=document.querySelector('#interaction');box.inert=true;
  box.querySelectorAll('.option[data-value]').forEach(el=>{
    if(checkAnswer(q,el.dataset.value))el.classList.add('good');
    else if(el.dataset.value===value)el.classList.add('bad');
  });
  box.querySelectorAll('.skip,.primary,.keys').forEach(el=>el.hidden=true);
  const target=document.querySelector('#feedback');
  target.innerHTML=`<div class="feedback ${ok?'mint':'cream'}">${panda(ok?'gif-joy':'support','mini')}
    <div><h3>${ok?['Чудово!','Так тримати!','Саме так!'][index%3]:q.type==='match'?'Усі пари знайдено з підказкою':'Розберімо разом'}</h3>
    ${!ok&&q.answer?`<strong>${esc(q.answer)}</strong>`:''}<p>${esc(q.explanation||q.answer)}</p></div></div>
    ${btn('Далі '+icon('next'),'nextQuestion','primary wide')}`;
  target.scrollIntoView({block:'nearest',behavior:'smooth'});
}
actions.nextQuestion=()=>{
  if(++quiz.index>=quiz.items.length)finishQuestions();else showQuestion();
};
function review(items,results){
  return items.map((q,i)=>results[i]?.ok?'':`<details class="review"><summary>${esc(q.q)}</summary>
    ${q.audio?audioBtn(q.audio):''}${q.reading?`<p>${esc(q.reading)}</p>`:''}
    ${q.answer?`<p>Твоя відповідь: ${esc(results[i]?.value||'—')}</p><b>${esc(q.answer)}</b>`:''}
    <p>${esc(q.explanation)}</p></details>`).join('');
}
const percent=(items,results)=>Math.round(100*results.filter(r=>r.ok).length/items.length);
