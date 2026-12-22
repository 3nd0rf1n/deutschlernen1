const stages=['Знайомство','Правило','Приклади','З підказками','Самостійно','Перевірка','Результат'];
let lessonSession;
function lessonPage(l){
  if(!l||!unlocked(l.level))return course();
  const draft=progress.drafts?.[l.id];
  lessonSession={l,stage:draft?.stage||0,results:draft?.results||[]};
  progress.currentLesson=l.id;progress.currentModule=l.key;lessonStage();
}
function lessonShell(content){
  const {l,stage}=lessonSession;
  page(`${back('/course/'+l.level,'Курс '+l.level)}<div class="between"><b class="eyebrow">${stages[stage]}</b><small>Крок ${stage+1} з 7</small></div>
    <div class="stagebar">${bar(stage+1,7)}</div>${content}`,'/course',true);
}
function theory(l){
  const c=l.conjugation;
  let table='';
  if(c){
    const who=['ich · я','du · ти','er / sie / es · він, вона, воно','wir · ми','ihr · ви','sie · вони','Sie · Ви'];
    table=`<h3>Präsens · теперішній час</h3><table><thead><tr><th>Особа</th><th>Форма</th><th>Переклад</th></tr></thead>
      <tbody>${c.forms.split(' ').map((form,i)=>`<tr><td>${who[i]}</td><td><b>${form}</b></td><td>${c.ua.split('|')[i]}</td></tr>`).join('')}</tbody></table>
      <h3>Як застосувати</h3><p>${c.use}</p><div class="feedback cream"><div><b>Типова помилка</b><p>${c.error}</p></div></div>`;
  }
  if(l.id==='a0-alphabet')table=`<div class="alphabet">${[...'ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜß'].map(a=>btn(a,'speak','key','data-say="'+(a==='ß'?'Eszett':a)+'"')).join('')}</div>`;
  const visual=l.slug==='location'?pack.prepositions.map(p=>[p.image,p.answer.de]):l.id==='a0-numbers-dates'?pack.time.slice(0,4).map(t=>[t.image,t.de]):[];
  return `<h2>${l.title}</h2>${l.text?`<p>${l.text}</p>`:''}<div class="rule">${l.rule}</div>${table}
  ${visual.length?`<div class="visuals">${visual.map(([picture,de])=>btn(img(picture)+de,'speak','model','data-say="'+esc(de)+'"')).join('')}</div>`:''}
  ${l.vocabulary?`<h3>Ключові слова</h3>${l.vocabulary.map(([de,uk])=>exampleLine(de,uk)).join('')}`:''}`;
}
const exampleLine=(de,ua)=>`<div class="between example"><div><strong lang="de">${esc(de)}</strong><p>${esc(ua)}</p></div>${audioBtn(de)}</div>`;
function saveDraft(){
  const {l,stage,results}=lessonSession;
  progress.drafts||={};progress.drafts[l.id]={stage,results};save();
}
function lessonStage(){
  const {l,stage,results}=lessonSession;
  window.scrollTo(0,0);
  if(stage===6)return lessonResult();
  saveDraft();
  if(stage>=3){
    const items=[l.guided,l.practice,l.test][stage-3];
    return startQuestions({items,results,guided:stage===3,persist:saveDraft,
      frame:html=>lessonShell(`<h3 class="lessonTitle">${l.title}</h3>${stage===3?`<div class="row coach">${panda('thinking','mini')}<small>${l.rule}</small></div>`:stage===5?'<p class="threshold">Для зарахування потрібно 70% правильних відповідей.</p>':''}${html}`),
      finish:()=>{if(stage!==5)lessonSession.results=[];lessonSession.stage++;lessonStage();}});
  }
  const contents=stage===0?`<div class="lessonIntro">${l.scene?img('scenes/'+l.scene+'.webp','cover'):panda('teacher')}
    <b class="eyebrow">${l.level} · Модуль ${moduleBy(l.key).number}</b><h1>${l.title}</h1>
    <p>${l.grammar?l.examples[0].de+' — '+l.examples[0].ua:l.focus}</p>
    <div class="rule">${l.grammar?'Навчись самостійно будувати фрази на тему «'+l.title+'». ':''}Розбери приклади, виконай вправи й набери від 70% у перевірці.</div></div>`:
    stage===1?theory(l):`<h2>Послухай і повтори</h2>${l.examples.map(e=>exampleLine(e.de,e.ua)).join('')}${l.assignment?`<div class="rule">Самопрактика: ${l.assignment}</div>`:''}`;
  lessonShell(`<article class="panel study">${contents}<div class="row actions">${stage?btn(icon('back'),'lessonPrev','circle','aria-label="Назад"'):''}${btn((stage===0?'Почати урок':'Далі')+icon('next'),'lessonNext','primary wide')}</div></article>`);
}
actions.lessonNext=()=>{AudioManager.stopSpeaking();lessonSession.stage++;lessonStage();};
actions.lessonPrev=()=>{lessonSession.stage--;lessonStage();};
function lessonResult(){
  const {l,results}=lessonSession,score=percent(l.test,results),ok=score>=70;
  delete progress.drafts[l.id];recordLesson(l,score);fx(ok?'complete':'retry');
  const next=recommend(l.level);
  lessonShell(`<section class="panel result">${panda(ok?'gif-joy':'support')}<h1>${ok?'Урок завершено!':'Ще трохи практики'} · ${score}%</h1>
    <p>${ok?'Можеш рухатися далі або повернутися до прикладів.':'Переглянь пояснення й спробуй ще раз.'}</p>
    ${review(l.test,results)}${link(ok?'Далі: '+next.title:'Повторити урок',ok?next.path:'/lesson/'+l.id,'primary wide')}
    ${link('До курсу','/course/'+l.level,'textlink')} </section>`);
}
