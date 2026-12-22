function profile(){
  const s=state.statistics,topics=lessons.filter(l=>progress.lessonProgress[l.id]?.score!=null);
  const weak=topics.filter(l=>progress.lessonProgress[l.id].score<70),strong=topics.filter(l=>progress.lessonProgress[l.id].score>=90);
  const info=(a,b)=>`<div><h2>${a}</h2><small>${b}</small></div>`;
  page(`<div class="between"><div>${heading(esc(state.user.profileName||'Профіль'),'Німецька · '+levelNow())}</div>${link(icon('settings')+' Змінити','/settings','secondary')}</div>
    ${!state.exams.placementTest?'<section class="panel spaced"><h3>Визначення рівня</h3><p>15 завдань для вибору стартового рівня. Це не сертифікація CEFR. Усі пройдені уроки збережуться.</p>'+btn('Пройти тест','place','secondary wide spaced')+'</section>':''}
    <section class="panel spaced"><div class="stats">
      ${info(game.totalXp,'XP')+info(game.streak.current,'Днів поспіль')+info(game.streak.longest,'Рекорд')+info(s.averageScore+'%','Точність')+info(state.grammar.masteredTopics.length,'Тем граматики')+info(mastery(),'Слів засвоєно')+info(progress.completedLessons.length,'Уроків')+info(Math.floor(state.learningTime.totalSeconds/60),'Хвилин')}
    </div></section>
    <h2>Досягнення</h2>
    <section class="panel spaced"><div class="row">${panda(game.achievements.length?'trophy':'support','mini')}<div><h3>${game.achievements.length?'Так тримати!':'Усе починається з першого уроку'}</h3><p>До наступної сотні залишилось ${100-game.totalXp%100} XP</p></div></div>
    <div class="awardGrid">${awards.map(([id,t])=>`<div class="${game.achievements.includes(id)?'':'future'}">${img('badges/'+id+'.svg')}<small>${t}</small></div>`).join('')}</div></section>
    <h2>Порада на сьогодні</h2><section class="panel spaced">${weak.length?'<p>Повтори складні теми</p>'+weak.map(lessonRow).join(''):link('Далі: '+recommend().title+icon('next'),recommend().path,'line')}
    ${strong.length?'<p>Сильні теми: '+strong.map(l=>l.title).join(' · ')+'</p>':''}</section>
    <h2>Історія перевірок</h2><section class="panel spaced">${state.exams.history.length?state.exams.history.slice().reverse().map(e=>`<div class="between history"><div>${esc(e.title||e.level||'Тест')}<br><small>${esc(e.date||e.completedAt||'')}</small></div><b>${esc(e.score??e.percent??'—')}%</b></div>`).join(''):'Тут з’являться результати твоїх тестів.'}</section>`,'/profile',true);
}
function settings(){
  page(`${back('/profile','Профіль')}<h1>Налаштування</h1><form data-form="preferences" class="panel spaced">${nameInput()}${goalPicker()}
    <label>Швидкість вимови<select name="rate">${[.65,.8,.9,1,1.15].map(n=>`<option ${n===+state.settings.audio.speechRate?'selected':''}>${n}</option>`).join('')}</select></label>
    <button class="primary wide spaced">Зберегти</button></form>`,'/profile',true);
}
actions.preferences=form=>{
  state.settings.audio.speechRate=Number(form.elements.rate.value);
  if(saveProfile(form)){fx('save');go('/profile');}
};
