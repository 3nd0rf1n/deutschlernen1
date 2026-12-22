function levelPicker(level,base){
  return `<div class="chips levels">${levels.map(l=>unlocked(l)?link(l,base+l,l===level?'active':''):`<span>${icon('lock')} ${l}</span>`).join('')}</div>`;
}
const shortcut=(title,desc,path,image,cls='')=>link(`<div><h3>${title}</h3><p>${desc}</p></div>${image}`,path,'shortcut '+cls);
function home(){
  const level=levelNow(),next=recommend(),list=levelLessons(level),done=list.filter(completed).length;
  const goal=state.settings.learning.dailyGoal,minutes=dailyMinutes(),s=game.streak.current;
  const word=dailyWord(), earned=awards.filter(([id])=>game.achievements.includes(id));
  page(`<div class="between greeting"><div>${heading('Привіт, '+esc(state.user.profileName||'друже')+'!',s>=3?'Уже '+s+' дн. поспіль. Збережімо серію!':'Готові до наступного кроку?')}</div>
    ${link(icon('fire')+s+' дн.','/profile','fire tag')}</div>
    <div class="homegrid">
      <section class="hero">
        ${img(landscape(level),'vista')}${panda('journey')}
        <div><div class="eyebrow">${level} · ${next.m?'Модуль '+next.m.number:'Підсумок рівня'}</div>
        <h2>${next.title}</h2>
        ${next.m&&next.m.title!==next.title?`<p>${next.m.title}</p>`:''}
        ${link((done||progress.currentLesson?'Продовжити':'Почати навчання')+icon('next'),next.path,'primary')}</div>
      </section>
      <section class="panel goalsCard">
        <h3>Сьогодні</h3>
        <div class="row"><div class="ring" style="--pct:${Math.min(100,100*minutes/goal)}%">${icon('target')}</div><div><h2>${minutes} з ${goal} хв</h2><p>${minutes>=goal?'Ціль досягнуто':'Щоденна ціль'}</p></div></div>
        <div class="between"><strong>Рівень ${level}</strong><small>${done} / ${list.length} уроків</small></div>${bar(done,list.length)}
        ${link('Весь курс · '+lessons.filter(completed).length+' / '+lessons.length+icon('next'),'/course','between textlink')}
      </section>
    </div>
    <div class="sectionHead between"><h2>Коротка практика</h2>${link('Мій профіль '+icon('next'),'/profile','textlink')}</div>
    <div class="practicegrid">
      <section class="daily panel"><div class="between"><b class="eyebrow">Слово дня</b>${audioBtn(word.de)}</div>
        ${link(`<div><h3 lang="de">${word.de}</h3><p>${word.uk}</p></div>${img(word.image||landscape(level))}`,'/words/card/'+word.id,'between')}</section>
      ${shortcut('Граматика','Правила й вправи','/grammar',panda('teacher'),'sky')}
      ${shortcut('Діалоги','Життя в Німеччині','/talk',panda('speaking'),'mint')}
    </div>
    <div class="sectionHead between"><h2>Досягнення</h2>${link('Усі '+icon('next'),'/profile','textlink')}</div>
    <div class="row medals">${(earned.length?earned:awards.slice(0,1)).map(([id,t])=>`<div class="row">${img('badges/'+id+'.svg')}<strong>${earned.length?t:'Заверши перший урок'}</strong></div>`).join('')}</div>`);
}
function lessonRow(l){
  const done=completed(l),lp=progress.lessonProgress[l.id];
  return link(`<span class="tile ${done?'mint':''}">${icon(done?'check':l.grammar?'grammar':'read')}</span>
    <div><strong>${l.title}</strong><small>${l.grammar?'Граматика':'Практична тема'} · ${lp?.best!=null?'Найкраще: '+lp.best+'%':progress.currentLesson===l.id?'Розпочато':l.grammar?'8 хв':'12 хв'}</small></div>${icon('next')}`,'/lesson/'+l.id,'line');
}
function course(level=levelNow(),grammar=false){
  if(!unlocked(level))level=levelNow();
  const next=recommend(level);
  page(`<div class="between">${heading(grammar?'Граматика':'Мій курс')}${link(grammar?'Усі уроки':'Граматика',grammar?'/course/'+level:'/grammar/'+level,'textlink')}</div>
    ${levelPicker(level,grammar?'/grammar/':'/course/')}
    <div class="courseHead">${img(landscape(level))}<div><b class="eyebrow">${level} · 5 модулів</b>
      <h2>${CEFR_CURRICULA[level].title}</h2>${bar(levelLessons(level).filter(completed).length,levelLessons(level).length)}</div></div>
    ${grammar?`<section class="panel list">${grammarLessons.filter(g=>g.level===level).map(lessonRow).join('')}</section>`:levelModules(level).map(m=>`
      <details class="panel module" ${next.m===m?'open':''}><summary>${img('scenes/'+m.scene+'.webp')}
        <div><small>Модуль ${m.number} · ${moduleDone(m)?'Складено':m.lessons.filter(completed).length+' / '+m.lessons.length+' уроків'}</small><h3>${m.title}</h3></div>${icon('down')}</summary>
        ${m.lessons.map(lessonRow).join('')}
        ${canTest(m)?link(icon('exam')+(moduleDone(m)?'Повторити тест':'Тест модуля'),'/module/'+m.key,'secondary'):`<small class="row locked">${icon('lock')} Тест відкриється після всіх уроків модуля</small>`}
      </details>`).join('')}
    ${grammar?'':canExam(level)?link(icon('graduate')+'Фінальний іспит · '+level,'/exam/'+level,'primary'):`<div class="row locked">${icon('lock')} Іспит ${level} · спочатку склади 5 тестів модулів</div>`}`,'/course',true);
}
