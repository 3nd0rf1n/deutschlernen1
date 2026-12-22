const topics={food:'Їжа',everyday:'Щоденні речі',living:'Меблі',home:'Дім',travel:'Подорожі','clothing-weather':'Одяг і погода',produce:'На ринку',shopping:'Покупки'};
const words=pack.words.map(w=>({...w,level:['food','everyday','produce'].includes(w.topic)?'A0':'A1',topic:topics[w.topic]}));
const extraWords=`
A2|Зустрічі|der Termin|Termine|зустріч|Ich brauche einen Termin beim Arzt.|Мені потрібно записатися до лікаря.
A2|Зустрічі|verschieben||переносити|Können wir den Termin verschieben?|Можемо перенести зустріч?
A2|Житло|die Miete|Mieten|орендна плата|Die Miete ist zu hoch.|Орендна плата зависока.
A2|Житло|der Wasserhahn|Wasserhähne|кран|Der Wasserhahn tropft.|Кран капає.
A2|Транспорт|umsteigen||робити пересадку|Wir müssen in Bonn umsteigen.|Ми маємо пересісти в Бонні.
A2|Транспорт|die Verspätung|Verspätungen|запізнення|Der Zug hat zehn Minuten Verspätung.|Потяг запізнюється на десять хвилин.
B1|Робота|die Bewerbung|Bewerbungen|заява на роботу|Ich schicke meine Bewerbung per E-Mail.|Я надсилаю заяву електронною поштою.
B1|Робота|zuverlässig||надійний|Mein Kollege ist zuverlässig.|Мій колега надійний.
B1|Освіта|die Ausbildung|Ausbildungen|професійне навчання|Sie macht eine Ausbildung zur Köchin.|Вона навчається на кухарку.
B1|Освіта|der Abschluss|Abschlüsse|диплом|Mein Abschluss wird anerkannt.|Мій диплом визнають.
B1|Спілкування|die Beschwerde|Beschwerden|скарга|Wir haben Ihre Beschwerde erhalten.|Ми отримали Вашу скаргу.
B1|Спілкування|begründen||обґрунтовувати|Bitte begründen Sie Ihre Meinung.|Будь ласка, обґрунтуйте свою думку.
B2|Переговори|die Frist|Fristen|термін|Die Frist wurde verlängert.|Термін подовжили.
B2|Переговори|der Spielraum|Spielräume|простір для маневру|Beim Preis gibt es kaum Spielraum.|Щодо ціни майже немає простору для маневру.
B2|Медіа|die Quelle|Quellen|джерело|Die Quelle gilt als glaubwürdig.|Джерело вважають достовірним.
B2|Медіа|vorläufig||попередній|Die Ergebnisse sind vorläufig.|Результати попередні.
B2|Дані|nachvollziehbar||зрозумілий, логічний|Ihre Entscheidung ist nachvollziehbar.|Ваше рішення зрозуміле.
B2|Дані|die Auswertung|Auswertungen|аналіз даних|Die Auswertung steht noch aus.|Дані ще належить проаналізувати.
C1|Дослідження|die Stichprobe|Stichproben|вибірка|Die Stichprobe ist nicht repräsentativ.|Вибірка нерепрезентативна.
C1|Дослідження|die Kausalität||причинність|Korrelation belegt keine Kausalität.|Кореляція не доводить причинності.
C1|Дискусія|der Einwand|Einwände|заперечення|Ihr Einwand ist durchaus berechtigt.|Ваше заперечення цілком слушне.
C1|Дискусія|abwägen||зважувати|Wir müssen die Risiken sorgfältig abwägen.|Ми маємо ретельно зважити ризики.
C1|Документи|der Nachweis|Nachweise|підтвердження|Ein schriftlicher Nachweis ist erforderlich.|Потрібне письмове підтвердження.
C1|Документи|gewährleisten||забезпечувати|Die Regelung soll Transparenz gewährleisten.|Положення має забезпечувати прозорість.
`.trim().split('\n');
extraWords.forEach((line,i)=>{
  const [level,topic,de,plural,uk,german,translation]=line.split('|');
  words.push({id:'extra-'+i,level,topic,de,plural,uk,example:{de:german,uk:translation},article:de.match(/^(der|die|das) /)?.[1]});
});
const srs=state.vocabulary.srsData;
const due=w=>srs[w.id]?.due<=today()||state.vocabulary.reviewWords.includes(w.id);
const dailyWord=()=>{
  const list=words.filter(w=>w.level===levelNow());
  return list[Math.floor(Date.parse(today())/86400000)%list.length];
};
const wordStatus=w=>due(w)?'Повторити':srs[w.id]?.box>=3?'Засвоєно':srs[w.id]?'Вчу':state.vocabulary.knownWords.includes(w.id)?'Знайоме':'Нове';
let wordQueue=[],topicFilter='';
function vocabulary(level=levelNow()){
  if(!unlocked(level))level=levelNow();
  const pool=words.filter(w=>w.level===level);
  const reviewList=words.filter(w=>unlocked(w.level)&&due(w));
  const groups=[...new Set(pool.map(w=>w.topic))];
  if(!groups.includes(topicFilter))topicFilter='';
  page(`${heading('Мій словник','Слухай, пригадуй і повторюй з інтервалами.')}
    ${levelPicker(level,'/words/')}
    ${reviewList.length?btn(icon('review')+' Повторити складні · '+reviewList.length,'reviewWords','primary wide'):''}
    <div class="chips filters">${['',...groups].map(t=>btn(t||'Усі теми','topic',topicFilter===t?'active':'','data-topic="'+t+'" data-level="'+level+'"')).join('')}</div>
    <div class="wordGrid">${pool.filter(w=>!topicFilter||w.topic===topicFilter).map(w=>link(`${w.image?img(w.image):icon('cards')}<div><small>${wordStatus(w)}</small><h3>${w.de}</h3><p>${w.uk}</p></div>`,'/words/card/'+w.id,'panel word')).join('')}</div>`,'/words');
}
actions.topic=el=>{topicFilter=el.dataset.topic;vocabulary(el.dataset.level);};
actions.reviewWords=()=>{
  wordQueue=words.filter(w=>unlocked(w.level)&&due(w));
  go('/words/review/'+wordQueue[0].id);
};
let studyWord;
function wordCard(id,revision=false){
  const w=words.find(w=>w.id===id);
  if(!w||!unlocked(w.level))return vocabulary();
  studyWord=w;
  if(!revision||!wordQueue.some(item=>item.id===id))wordQueue=words.filter(item=>item.level===w.level&&(!topicFilter||item.topic===topicFilter||item.id===id));
  page(`${back('/words/'+w.level,'Словник')}<section class="panel result flash"><div class="between"><b class="eyebrow">${w.level} · ${w.topic}</b><small>${wordStatus(w)}</small></div>
    ${w.image?img(w.image,'friend'):panda('reading')}<div class="row centered"><h1 lang="de">${w.de}</h1>${audioBtn(w.de)}</div>
    <p>${w.plural?'Множина: die '+w.plural:''}</p>${btn('Показати переклад','flip','secondary wide')}
    <div id="translation" hidden><h2>${w.uk}</h2>${exampleLine(w.example.de,w.example.uk)}
      <div class="row">${btn('Складно','again','secondary wide')}${btn('Знаю','know','primary wide')}</div></div></section>`,'/words',true);
}
actions.flip=el=>{fx('flip');el.hidden=true;document.querySelector('#translation').hidden=false;};
function rateWord(known){
  const w=studyWord,prior=srs[w.id],box=known?Math.min(5,(prior?.box||0)+1):0;
  const eligible=!prior||due(w);
  const reward=known&&eligible&&prior?.lastReward!==today();
  if(eligible||!known)srs[w.id]={box,due:today([0,1,3,7,14,30][box]),lastReward:reward?today():prior?.lastReward};
  for(const key of ['reviewWords','knownWords','masteredWords','learningWords'])state.vocabulary[key]=state.vocabulary[key].filter(id=>id!==w.id);
  addOnce(known?state.vocabulary.knownWords:state.vocabulary.reviewWords,w.id);
  addOnce(srs[w.id].box>=3?state.vocabulary.masteredWords:state.vocabulary.learningWords,w.id);
  earn(reward?2:0);
  const next=wordQueue[wordQueue.indexOf(w)+1];
  if(!next){notify('Добірку завершено!');go('/words/'+w.level);}
  else go('/words/review/'+next.id);
}
actions.again=()=>rateWord(false);actions.know=()=>rateWord(true);
function scenario(id,level,scene,de,uk,lines,question,options){
  return {id,level,image:'scenes/'+scene+'.webp',title:{de,uk},turns:lines.map(([de,uk],i)=>({de,uk,speaker:i%2?'B':'A'})),quiz:{question,options,correctIndex:0}};
}
const dialogues=[...pack.dialogues,
  scenario('jobcenter','A2','town-hall','Beim Jobcenter','У Jobcenter',[
    ['Welche Unterlagen fehlen noch?','Яких документів ще бракує?'],['Bitte bringen Sie den Mietvertrag mit.','Принесіть, будь ласка, договір оренди.'],['Kann ich ihn online einreichen?','Чи можу я подати його онлайн?']
  ],'Was fehlt?',['Der Mietvertrag','Der Ausweis','Das Zeugnis']),
  scenario('school','A1','course','In der Schule','У школі',[
    ['Wann beginnt der Unterricht?','Коли починаються уроки?'],['Um acht Uhr im Raum zwölf.','О восьмій у кабінеті дванадцять.'],['Danke, bis morgen!','Дякую, до завтра!']
  ],'Wo ist der Unterricht?',['Im Raum zwölf','Im Raum acht','In der Aula']),
  scenario('restaurant','A1','cafe','Im Restaurant','У ресторані',[
    ['Was möchten Sie bestellen?','Що бажаєте замовити?'],['Die Suppe und ein Glas Wasser, bitte.','Суп і склянку води, будь ласка.'],['Mit oder ohne Kohlensäure?','Газовану чи негазовану?']
  ],'Was bestellt der Gast zum Essen?',['Eine Suppe','Ein Brot','Einen Salat']),
  scenario('office','B1','town-hall','Beim Bürgeramt','Реєстрація в Bürgeramt',[
    ['Ich möchte meinen Wohnsitz anmelden.','Я хочу зареєструвати місце проживання.'],['Haben Sie die Wohnungsgeberbestätigung dabei?','Ви маєте підтвердження від орендодавця?'],['Ja, hier ist das Original.','Так, ось оригінал.']
  ],'Worum geht es?',['Um eine Anmeldung','Um einen Reisepass','Um eine Kündigung'])
];
function conversations(){
  const list=dialogues.slice().sort((a,b)=>Math.abs(levels.indexOf(a.level)-levels.indexOf(levelNow()))-Math.abs(levels.indexOf(b.level)-levels.indexOf(levelNow())));
  page(`${heading('Німецька в житті','Сцени для твого рівня — спочатку. У складніших розмовах доступний переклад.')}
    <div class="scenes">${list.map(d=>link(`${img(d.image)}<div><small>${d.level} ${state.dialoguesDone?.includes(d.id)?'· Пройдено':''}</small><h3>${d.title.uk}</h3><p>${d.title.de}</p></div>`,'/talk/'+d.id,'panel')).join('')}</div>`,'/talk');
}
function conversation(id){
  const d=dialogues.find(d=>d.id===id);if(!d)return conversations();
  const turn=d.turns[1],basic=levels.indexOf(levelNow())<2,advanced=levels.indexOf(levelNow())>=4;
  const reply={...orderQuestion(turn.de,turn.uk),explanation:turn.uk};
  if(basic){reply.type='choice';reply.options=[turn.de,...shuffle(dialogues.filter(x=>x!==d)).slice(0,2).map(x=>x.turns[1].de)];reply.q='Доповни діалог: '+turn.uk;}
  else if(advanced){
    const token=turn.de.match(/[a-zäöüß]{4,}/gi)?.sort((a,b)=>b.length-a.length)[0];
    if(token){reply.type='input';reply.q=turn.uk+' · '+turn.de.replace(token,'___');reply.answer=token;}
  }
  const header=back('/talk','Діалоги')+`<div class="courseHead">${img(d.image)}<h2>${d.title.uk}</h2></div>`;
  const script=lines=>lines.map(t=>`<div class="bubble ${t.speaker==='B'?'alt':''}">${exampleLine(t.de,basic?t.uk:'')}${basic?'':'<details><summary>Переклад</summary>'+t.uk+'</details>'}</div>`).join('');
  const q=d.quiz;
  startQuestions({items:[reply,{q:q.question,options:q.options,answer:q.options[q.correctIndex],explanation:d.turns.map(t=>t.uk).join(' ')}],results:[],
    frame:(html,i)=>page(header+script(i?d.turns:[d.turns[0]])+html,'/talk',true),
    finish:results=>{
      const ok=results.every(a=>a.ok);state.dialoguesDone||=[];
      if(ok&&!state.dialoguesDone.includes(id)){state.dialoguesDone.push(id);earn(8);}
      page(header+`<div class="panel result">${panda(ok?'joy':'support')}<h2>${ok?'Розмову завершено!':'Повтори репліки'} · ${percent([reply,q],results)}%</h2>${script(d.turns)}${link(ok?'Інші діалоги':'Спробувати ще',ok?'/talk':'/talk/'+id,'primary wide')}</div>`,'/talk',true);
    }});
}
