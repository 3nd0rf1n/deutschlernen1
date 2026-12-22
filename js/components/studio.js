const root = document.getElementById('root');
const voice = document.getElementById('voice');
const art = 'assets/dl-v2/';
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon = name => `<i class="icon" aria-hidden="true" style="--symbol:url('${new URL(art+'icons/'+name+'.svg',document.baseURI).href}')"></i>`;
const img = (path,cls='',alt='') => `<img class="${cls}" src="${art}${path}" alt="${esc(alt)}">`;
const panda = (mood,cls='friend') => img(mood.startsWith('gif-') ? 'motion/panda-'+mood.slice(4)+'.gif' : 'mascot/'+mood+'.webp',cls);
const brand = `<div class="brand">${img('brand/mark.svg')}<b>Deutsch<span>Lernen</span></b></div>`;
const btn = (label, action, cls='primary', extra='') => `<button type="button" class="${cls}" data-do="${action}" ${extra}>${label}</button>`;
const link = (label,path,cls='') => `<a class="${cls}" href="#${path}" data-go="${path}">${label}</a>`;
const audioBtn = text => btn(icon('volume'),'speak','circle','aria-label="Послухати німецькою" data-say="'+esc(text)+'"');
const bar = (done,total) => `<progress value="${Math.min(done,total)}" max="${total||1}"></progress>`;
const back = (path,label) => link(icon('back')+label,path,'back');
const heading = (title,sub='') => `<h1>${title}</h1>${sub?`<p>${sub}</p>`:''}`;
const go = path => Router.navigate(path);
const actions = {};
const controls = () => `<div class="tools">${btn(icon(soundOn()?'volume':'mute'),'sound','circle','aria-label="Звуки" aria-pressed="'+soundOn()+'"')}${btn(icon(ThemeManager.getTheme()==='light'?'moon':'sun'),'theme','circle','aria-label="Змінити тему"')}</div>`;
const tabs = [['/','home','Головна'],['/course','course','Курс'],['/words','cards','Словник'],['/talk','dialog','Діалоги'],['/profile','profile','Профіль']];
function page(html,active='/',narrow=false){
  root.innerHTML=`<header><div class="wrap">${link(brand,'/')}<nav aria-label="Розділи">${tabs.map(([path,i,t])=>link(icon(i)+t,path,path===active?'active':'')).join('')}</nav>${controls()}</div></header>
    <main class="wrap ${narrow?'narrow':''}">${html}</main>`;
}
function focusPage(html){
  root.innerHTML=`<div class="focusHead">${brand}${controls()}</div><main class="wrap narrow">${html}</main>`;
}
function notify(message){
  const n=document.querySelector('#notice');
  n.textContent=message;n.hidden=false;
  clearTimeout(notify.timeout);
  notify.timeout=setTimeout(()=>n.hidden=true,3600);
}
function speak(text,rate=state.settings.audio.speechRate){
  voice.pause();AudioManager.stopSpeaking();
  if (!window.speechSynthesis) return notify('Озвучення недоступне. Увімкни синтез мовлення в браузері.');
  AudioManager.speak(text,'de-DE',{rate});
}
const soundOn = ()=>state.settings.application.soundEffects;
const fx = name => AudioManager.playSound(name,{volume:0.36});
actions.speak = el => speak(el.dataset.say);
actions.theme = () => {
  ThemeManager.toggle();
  state.settings.appearance.theme=ThemeManager.getTheme();save();
  document.querySelectorAll('.tools').forEach(el=>el.outerHTML=controls());
};
actions.sound = () => {
  state.settings.application.soundEffects=!soundOn();save();AudioManager.setSoundEnabled(soundOn());
  if(!soundOn()) {voice.pause();AudioManager.stopSpeaking();}
  else if(document.querySelector('.welcome')) voice.play().catch(()=>{});
  else fx('select');
  document.querySelectorAll('.tools').forEach(el=>el.outerHTML=controls());
};
document.addEventListener('storage-failed',()=>notify('Немає доступу до сховища. Зміни не збережено.'));
document.addEventListener('speech-failed',()=>notify('Перевір, чи встановлено німецький голос у налаштуваннях пристрою.'));
root.addEventListener('click',event=>{
  const el=event.target.closest('[data-do], [data-go]');
  if(!el || el.disabled || event.metaKey || event.ctrlKey) return;
  event.preventDefault();
  if(el.dataset.go) go(el.dataset.go);
  else actions[el.dataset.do]?.(el);
});
root.addEventListener('submit',event=>{
  event.preventDefault();actions[event.target.dataset.form]?.(event.target);
});
