const state=StorageManager.state(), progress=state.progress, game=state.gamification;
const save=StorageManager.save;
const levelNow=()=>progress.currentLevel;
if(!levels.includes(levelNow()))progress.currentLevel=levels.includes(state.exams.placementTest?.recommended)?state.exams.placementTest.recommended:'A0';
const unlocked=l=>levels.includes(l)&&levels.indexOf(l)<=levels.indexOf(levelNow());
const completed=l=>progress.completedLessons.includes(l.id);
const moduleDone=m=>progress.completedModules.includes(m.key);
const canTest=m=>m.lessons.every(completed);
const canExam=l=>unlocked(l)&&levelModules(l).every(moduleDone);
const passed=l=>!!progress.passedExams[l];
const today=(offset=0)=>{
  const date=new Date();date.setDate(date.getDate()+offset);
  return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
};
const dailyMinutes=()=>Math.floor((state.learningTime.dailySeconds[today()]||0)/60);
const addOnce=(arr,value)=>{if(!arr.includes(value))arr.push(value);};
const mastery=()=>Object.values(state.vocabulary.srsData).filter(w=>w.box>=3).length;
const awards=[
  ['course','Перший урок',()=>lessons.some(completed)],
  ['grammar','Граматичний дует',()=>['a0-haben','a0-sein'].every(id=>completed(lessonBy(id)))],
  ['dialog','Співрозмовник',()=>state.dialoguesDone?.length>=3],
  ['cards','10 слів засвоєно',()=>mastery()>=10],
  ['target','Три дні поспіль',()=>game.streak.current>=3],
  ['exam','Перший модуль',()=>!!progress.completedModules.length],
  ['graduate','Складено іспит',()=>levels.some(passed)]
];
function streak(){
  const days=game.streak.history;
  let offset=days.includes(today())?0:1,n=0;
  while(days.includes(today(-offset-n))) n++;
  if(days.length||game.streak.lastDate)game.streak.current=n;
  game.streak.longest=Math.max(n,game.streak.longest);
}
streak();
function earn(xp){
  game.totalXp+=xp; game.xp+=xp;
  addOnce(game.streak.history,today());game.streak.lastDate=today();streak();
  for(const [id,title,check] of awards) if(check()&&!game.achievements.includes(id)){
    game.achievements.push(id);notify('Нове досягнення: '+title);
  }
  game.level=1+Math.floor(game.totalXp/100);
  if(game.level>1)addOnce(game.milestones,100*(game.level-1));
  save();
}
function scoreAnswer(correct){
  const stats=state.statistics;
  stats.totalExercisesCompleted++;
  stats[correct?'totalCorrectAnswers':'totalWrongAnswers']++;
  stats.averageScore=Math.round(100*stats.totalCorrectAnswers/stats.totalExercisesCompleted);
}
function recommend(level=levelNow()){
  const active=lessonBy(progress.currentLesson);
  if(active?.level===level&&progress.drafts?.[active.id]){
    return {m:moduleBy(active.key),title:active.title,path:'/lesson/'+active.id};
  }
  const m=levelModules(level).find(m=>!moduleDone(m));
  if(!m)return {title:passed(level)?'Повторення рівня '+level:'Фінальний іспит '+level,path:passed(level)?'/course/'+level:'/exam/'+level};
  const next=m.lessons.find(l=>!completed(l));
  return {m,title:next?.title||'Перевірка модуля',path:next?'/lesson/'+next.id:'/module/'+m.key};
}
function recordLesson(l,score){
  const first=!completed(l), ok=score>=70;
  const old=progress.lessonProgress[l.id]||{};
  progress.lessonProgress[l.id]={score,best:Math.max(score,old.best||0),date:today(),attempts:(old.attempts||0)+1};
  if(ok)addOnce(progress.completedLessons,l.id);
  if(l.grammar){
    state.grammar.lessonScores[l.id]=score;
    state.grammar.weakTopics=state.grammar.weakTopics.filter(id=>id!==l.id);
    state.grammar.masteredTopics=state.grammar.masteredTopics.filter(id=>id!==l.id);
    addOnce(ok?state.grammar.masteredTopics:state.grammar.weakTopics,l.id);
  }
  state.statistics.totalLessonsCompleted=progress.completedLessons.length;
  progress.currentLesson=null;earn(ok&&first?20:0);
}
let lastActivity=Date.now();
for(const name of ['pointerdown','keydown','scroll'])document.addEventListener(name,()=>lastActivity=Date.now(),{passive:true});
setInterval(()=>{
  if(document.hidden||Date.now()-lastActivity>120000||!/^#\/(lesson|words|talk|module|exam)\//.test(location.hash))return;
  const day=today(),time=state.learningTime;
  time.totalSeconds+=10;time.dailySeconds[day]=(time.dailySeconds[day]||0)+10;
  if(time.dailySeconds[day]===state.settings.learning.dailyGoal*60){notify('Щоденну ціль досягнуто!');earn(10);}
  else save();
},10000);
