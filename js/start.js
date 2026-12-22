ThemeManager.init();
AudioManager.setSoundEnabled(soundOn());
const route=(path,render)=>Router.defineRoute(path,({params})=>{
  AudioManager.stopSpeaking();clearInterval(clockId);quiz=null;
  if(!document.getElementById('splash'))voice.pause();
  render(params);window.scrollTo(0,0);
});
Router.addBeforeEach(({path})=>{
  if(!state.user.onboardingCompleted){
    const landing=state.user.profileReady?'/placement':'/welcome';
    if(path!==landing&&path!=='/welcome')return landing;
  }else if(state.exams.active){
    const resume='/exam/'+state.exams.active.key;
    if(path!==resume)return resume;
  }else if(['/placement','/welcome'].includes(path))return '/';
});
route('/',home);
route('/welcome',welcome);
route('/placement',placement);
route('/course',()=>course());
route('/course/:level',p=>course(p.level));
route('/grammar',()=>course(levelNow(),true));
route('/grammar/:level',p=>course(p.level,true));
route('/lesson/:id',p=>lessonPage(lessonBy(p.id)));
route('/module/:id',p=>examPage(p.id,false));
route('/exam/:level',p=>examPage(p.level,true));
route('/words',()=>{topicFilter='';vocabulary();});
route('/words/:level',p=>vocabulary(p.level));
route('/words/card/:id',p=>wordCard(p.id));
route('/words/review/:id',p=>wordCard(p.id,true));
route('/talk',conversations);
route('/talk/:id',p=>conversation(p.id));
route('/profile',profile);
route('/settings',settings);
route('*',home);
function startStudio(){
  const splash=document.querySelector('#splash');
  if(soundOn())voice.play().catch(()=>{});
  Router.init();
  root.inert=true;
  setTimeout(()=>{
    root.inert=false;splash.style.opacity=0;
    setTimeout(()=>splash.remove(),350);
  },matchMedia('(prefers-reduced-motion: reduce)').matches?300:1400);
  if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(console.warn);
}
startStudio();
