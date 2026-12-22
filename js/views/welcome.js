const goals = [[5,'coffee','Легкий'],[15,'bike','Помірний'],[30,'plane','Інтенсивний']];
function goalPicker(){
  const current = state.settings.learning.dailyGoal;
  return `<fieldset><legend>Щоденна ціль</legend><div class="goals">${goals.map(([minutes,pic,caption])=>`
    <label><input type="radio" name="goal" value="${minutes}" ${(goals.some(g=>g[0]==current)?current:15)==minutes?'checked':''}>
      <span>${img('cards/'+pic+'.webp')}<strong>${minutes} хв</strong><small>${caption}</small>${icon('check')}</span>
    </label>`).join('')}</div></fieldset>`;
}
const nameInput = () => `<label class="name">Твоє ім’я<span>${icon('profile')}<input name="learner" autocomplete="given-name" placeholder="Введи своє ім’я" maxlength="32" required value="${esc(state.user.profileName)}"></span></label>`;
function welcome(){
  root.innerHTML=`<main class="welcome">
    <div class="welcomeTop">${brand}${controls()}</div>
    <aside class="panorama" aria-label="Ранок на Рейні">
      <div class="guide">${panda('journey','traveller')}
        <button data-do="hello" lang="de" class="hallo">Hallo! ${icon('volume')}</button>
      </div>
    </aside>
    <form class="intro" data-form="onboard">
      <div class="steps"><i></i><i></i> Крок 1 з 2</div>
      <h1>Раді знайомству!</h1>
      <p>Налаштуй свій профіль, і почнемо вивчати німецьку разом.</p>
      ${nameInput()}${goalPicker()}
      <button class="primary wide">Продовжити ${icon('next')}</button>
      <small class="note">${icon('lock')}Прогрес зберігається на цьому пристрої</small>
    </form>
  </main>`;
}
actions.hello=()=>{voice.currentTime=0;voice.play().catch(()=>speak('Hallo!'));};
function saveProfile(form){
  const name=form.elements.learner.value.trim();
  if(!name){notify('Введи ім’я');form.elements.learner.focus();return false;}
  state.user.profileName=name;state.settings.learning.dailyGoal=Number(form.elements.goal.value);
  save();return true;
}
actions.onboard=form=>{
  if(!saveProfile(form))return;
  state.user.profileReady=true; save();voice.pause();go('/placement');
};
