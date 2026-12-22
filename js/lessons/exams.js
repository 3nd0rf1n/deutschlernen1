// Three probes per band. Only consecutive passed bands raise the starting level.
const placementItems=[
 ['Як привітатися вранці?','Guten Morgen','Gute Nacht','Tschüss'],
 ['Ich ___ Anna. (sein)','bin'],['Wie heißt du?','Ich heiße Mia.','Ich wohne in Bonn.','Mir geht es gut.'],
 ['Ich kaufe ___ Apfel.','einen','ein','einem'],['Er ___ Deutsch. (sprechen)','spricht'],['Wann stehst du ___? (aufstehen)','auf'],
 ['Ich ___ gestern angekommen.','bin','habe','warst'],['Wir fahren mit ___ Zug. (der)','dem'],['Ich bleibe hier, weil …','es regnet.','regnet es.','es regnen.'],
 ['Das ist der Mann, ___ ich geholfen habe.','dem','den','der'],['Wenn ich Zeit ___, käme ich mit. (haben)','hätte'],['Das Haus ___ 1990 gebaut. (Präteritum)','wurde'],
 ['Die Ministerin erklärte, sie ___ bereit. (Konjunktiv I)','sei'],['Trotz ___ Kosten wurde gebaut.','steigender','steigende','steigenden'],['Er kam zu spät, ___ er sich beeilt hatte. (хоча)','obwohl','sodass','damit']
].map(([q,answer,...rest])=>({q,answer,options:rest.length?[answer,...rest]:null}));
function placement(){
  if(state.user.onboardingCompleted)return home();
  if(!state.user.profileReady)return welcome();
  const results=state.exams.placementDraft||[];
  focusPage(`<section class="panel result"><div class="eyebrow">Крок 2 з 2</div>${panda('teacher')}
    <h1>Знайдемо твій рівень</h1><p>15 коротких завдань від простих до складних. Не знаєш відповіді — пропусти. Це орієнтир для навчання, а не сертифікат CEFR.</p>
    ${btn((results.length?'Продовжити тест':'Почати тест')+icon('next'),'place','primary wide')}${link('Змінити профіль','/welcome','textlink')}</section>`);
}
actions.place=()=>startQuestions({items:placementItems,results:state.exams.placementDraft||[],placement:true,exam:true,
  persist:results=>{state.exams.placementDraft=results;save();},
  frame:(html,i,n)=>focusPage(`<h2>Визначення рівня</h2><div class="stagebar">${bar(i,n)}</div>${html}`),
  finish:results=>{
    let band=0;
    while(band<5&&results.slice(3*band,3*band+3).filter(a=>a.ok).length>=2)band++;
    const level=levels[band],score=percent(placementItems,results);
    const priorLevel=state.user.onboardingCompleted?levels.indexOf(levelNow()):0;
    state.exams.placementTest={status:'complete',recommended:level,score,results,date:today()};
    delete state.exams.placementDraft;state.user.onboardingCompleted=true;
    progress.currentLevel=state.settings.learning.level=levels[Math.max(priorLevel,band)];
    state.exams.history.push({title:'Визначення рівня · '+level,date:today(),score});save();fx('complete');
    focusPage(`<section class="panel result">${panda('joy')}<p>Твій стартовий рівень</p><h1>${level}</h1>
      <h3>${CEFR_CURRICULA[level].title}</h3><p>${results.filter(r=>r.ok).length} з 15 правильних відповідей. Почни звідси або повтори матеріал попередніх рівнів.</p>
      ${link('До навчання '+icon('next'),'/','primary wide')}</section>`);
  }});
const listeningBank=`
Mia wohnt in Bonn. Tom wohnt in Köln.|Wo wohnt Tom?|In Köln|In Bonn|In Berlin
Wir treffen uns um acht, nicht um neun.|Wann treffen wir uns?|Um acht|Um neun|Um zehn
Guten Abend, ich heiße Max.|Wie heißt der Mann?|Max|Paul|Tom
Meine Nummer ist drei, fünf, zwei.|Який номер названо?|352|325|532
Der Tee ist kalt, der Kaffee ist heiß.|Was ist heiß?|Der Kaffee|Der Tee|Die Milch
Ich arbeite am Montag und am Dienstag. Mittwoch habe ich frei.|Wann arbeitet die Person nicht?|Am Mittwoch|Am Dienstag|Am Montag
Meine Schwester ist zwölf und mein Bruder ist acht.|Wer ist älter?|Die Schwester|Der Bruder|Beide sind gleich alt
Zwei Brötchen kosten einen Euro. Das Brot kostet drei Euro.|Was kostet das Brot?|Drei Euro|Zwei Euro|Einen Euro
Der Bus zum Markt fährt vor dem Bahnhof ab.|Wo wartet man auf den Bus?|Am Bahnhof|Am Markt|An der Schule
Wir brauchen Milch, aber Eier haben wir noch.|Was fehlt?|Milch|Eier|Butter
Der Arzt ist heute krank. Kommen Sie bitte erst morgen um zehn.|Was soll der Patient tun?|Morgen kommen|Heute warten|Heute anrufen
Wegen Bauarbeiten hält die Bahn nicht am Markt. Bitte steigen Sie am Rathaus aus.|Wo soll man aussteigen?|Am Rathaus|Am Markt|Am Hafen
Im Preis sind Wasser und Heizung enthalten. Strom zahlen Sie extra.|Was ist nicht inklusive?|Strom|Wasser|Heizung
Bevor ich zur Arbeit fahre, bringe ich meine Tochter zur Schule.|Was passiert zuerst?|Der Schulweg|Die Arbeit|Der Einkauf
Rufen Sie am Freitag an, um den Termin für Montag zu bestätigen.|Wann ist der Termin?|Am Montag|Am Freitag|Am Sonntag
Die Stelle ist zunächst befristet, eine Verlängerung ist jedoch möglich.|Was steht bereits fest?|Die erste Befristung|Eine feste Übernahme|Das Vertragsende nach zwei Jahren
Wer die Prüfung bereits abgelegt hat, muss nur den Nachweis einreichen.|Was reicht für diese Gruppe aus?|Eine Bescheinigung|Eine zweite Prüfung|Ein Gespräch
Obwohl der Zug verspätet war, erreichten wir dank eines Taxis den Anschluss.|Warum gelang der Umstieg?|Wegen der Taxifahrt|Der Zug war pünktlich|Der Anschluss fiel aus
Der Vermieter hat versprochen, die Heizung spätestens bis Freitag reparieren zu lassen.|Was wurde zugesagt?|Eine Reparatur|Eine Rückzahlung|Ein Umzug
Falls Sie am Seminar teilnehmen möchten, melden Sie sich bis Mittwoch schriftlich an.|Was wird verlangt?|Eine schriftliche Anmeldung|Ein Anruf|Eine Barzahlung
Wir stimmen dem Vorhaben zu, sofern die Kosten unabhängig überprüft werden.|Woran ist die Zustimmung gebunden?|An eine externe Prüfung|An eine Preissenkung|An neue Stellen
Der Bericht lässt offen, inwiefern die Stichprobe die Gesamtbevölkerung abbildet.|Was ist an der Stichprobe ungeklärt?|Die Repräsentativität|Der Titel|Der Auftraggeber
Durch Automatisierung entfällt die Routinearbeit, die Endkontrolle bleibt hingegen beim Team.|Was bleibt Aufgabe des Teams?|Die abschließende Prüfung|Die Dateneingabe|Der gesamte Ablauf
Eine Rückmeldung bis Freitag wäre wünschenswert, verbindlich ist erst der nächste Montag.|Welche Frist gilt zwingend?|Montag|Freitag|Mittwoch
Die Redaktion korrigierte die Zahlen, hielt aber an ihrer Bewertung fest.|Was blieb unverändert?|Das Urteil|Die Zahlen|Beides
Der nachgewiesene Zusammenhang rechtfertigt angesichts möglicher Störvariablen keine kausale Deutung.|Wovor wird gewarnt?|Vor voreiligen Ursachenschlüssen|Vor Datenerhebung|Vor qualitativen Methoden
Die Zustimmung war, gelinde gesagt, überschaubar, obwohl niemand offen widersprach.|Was wird angedeutet?|Geringer Rückhalt|Begeisterung|Ein formales Veto
Unbeschadet der anhängigen Klage bleibt die Verordnung bis auf Weiteres wirksam.|Wie ist die Rechtslage laut Aussage?|Die Regelung gilt weiterhin|Die Klage wurde abgewiesen|Die Regelung ruht
Der Ausschuss hat davon abgesehen, die Mittel zu kürzen, ohne jedoch eine Aufstockung in Aussicht zu stellen.|Was folgt daraus?|Weder Kürzung noch zugesagte Erhöhung|Eine garantierte Erhöhung|Eine sofortige Kürzung
So plausibel die These zunächst erscheint, so wenig hält sie einer eingehenden Prüfung stand.|Wie bewertet der Sprecher die These?|Nur oberflächlich überzeugend|Empirisch gesichert|Grundsätzlich unprüfbar
`.trim().split('\n').map(line=>{
  const [audio,q,answer,...other]=line.split('|');
  return {audio,q,answer,options:[answer,...other],explanation:audio};
});
const sections=['Вибір відповіді','Аудіювання','Письмо','Читання й речення'];
function finalItems(level){
  const blocks=sections.map(()=>[]);
  for(const [i,m] of levelModules(level).entries()){
    const u=m.unit,bank=Object.values(u.practice).flat(),choices=bank.filter(x=>x.options);
    const inputs=bank.filter(x=>!x.options&&x.answer.length<=42);
    const model=u.examples[1];
    blocks[0].push(choices[0],choices.at(-1));
    blocks[1].push(listeningQ(u),listeningBank[levels.indexOf(level)*5+i]);
    blocks[2].push(inputs.find(x=>!/[а-яіїє]/i.test(x.answer))||inputs[0],inputs.at(-1));
    blocks[3].push(readingQ(u),orderQuestion(model.de,model.ua));
  }
  return blocks.flatMap((questions,section)=>questions.map(q=>({...q,section})));
}
let assessment,clockId;
function examPage(key,isFinal){
  const m=isFinal?null:moduleBy(key),level=isFinal?key:m?.level;
  if(!unlocked(level)||(isFinal?!canExam(level):!canTest(m)))return course();
  const title=isFinal?'Іспит · '+level:'Тест · '+m.title;
  const items=isFinal?finalItems(level):m.test;
  assessment={key,isFinal,level,title,items,minutes:30+5*levels.indexOf(level)};
  if(isFinal&&state.exams.active?.key===key)return actions.beginExam();
  page(`${back('/course/'+level,'До курсу')}<section class="panel result">${panda(isFinal?'timer':'reading')}<h1>${title}</h1>
    <p>${isFinal?`40 завдань · ${assessment.minutes} хв. По 10 завдань на вибір відповіді, аудіювання, письмо та читання з побудовою речень. Перевір звук перед початком. Час не зупиняється після виходу. Коли він спливе, відповіді буде здано автоматично.`:items.length+' завдань без обмеження часу.'}</p>
    <p>Прохідний бал — ${isFinal?80:70}%. Пропущені завдання не зараховуються. Для кількох пропусків пиши відповіді по черзі через пробіл.</p>
    ${isFinal?btn(icon('listen')+' Перевірити звук','speak','secondary wide','data-say="Guten Tag! Können Sie mich hören?"'):''}
    ${btn('Почати '+icon('next'),'beginExam','primary wide')}</section>`,'/course',true);
}
actions.beginExam=()=>{
  const {key,isFinal,items,title,minutes}=assessment;
  if(isFinal){
    state.exams.active||={key,results:[],deadline:Date.now()+minutes*60000};save();
  }
  const timed=isFinal?state.exams.active:null;
  startQuestions({items,exam:true,results:timed?.results||[],deadline:timed?.deadline,persist:save,
    frame:(html,i,n)=>focusPage(`<div class="between"><h3>${title}</h3>${timed?'<b id="timer" class="tag fire"></b>':smallExit()}</div>
      <div class="stagebar">${bar(i,n)}</div>${html}`),finish:examResult});
  if(timed&&quiz){
    const tick=()=>{
      const seconds=Math.ceil((timed.deadline-Date.now())/1000);
      if(seconds<=0){clearInterval(clockId);if(quiz)finishQuestions();return;}
      const timer=document.getElementById('timer');
      if(timer)timer.textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
    };
    clearInterval(clockId);clockId=setInterval(tick,500);tick();
  }
};
const smallExit=()=>link(icon('close')+' Вийти','/course','textlink');
function examResult(results){
  clearInterval(clockId);AudioManager.stopSpeaking();
  const {key,isFinal,items,level,title}=assessment,score=percent(items,results),ok=score>=(isFinal?80:70);
  const entry={title,level,score,date:today(),ok};
  const breakdown=isFinal?sections.map((_,i)=>results.slice(i*10,i*10+10).filter(a=>a.ok).length):[];
  entry.breakdown=breakdown;state.exams.history.push(entry);
  const first=isFinal?!passed(level):!progress.completedModules.includes(key);
  if(isFinal){
    delete state.exams.active;state.exams.finalExams[key]=entry;
    if(ok){
      progress.passedExams[level]=true;
      const next=levels[levels.indexOf(level)+1];
      if(next&&levelNow()===level)progress.currentLevel=state.settings.learning.level=next;
    }
  }else{
    state.exams.moduleExams[key]=entry;
    if(ok)addOnce(progress.completedModules,key);
  }
  earn(ok&&first?(isFinal?100:30):0);fx(ok?'unlock':'retry');
  const focus=sections[breakdown.indexOf(Math.min(...breakdown))];
  page(`<section class="panel result">${panda(ok?(isFinal?'graduate':'trophy'):'support')}<h1>${ok?'Складено!':'Спробуй ще раз'} · ${score}%</h1>
    <p>${title} · ${results.filter(r=>r.ok).length} з ${items.length}</p>
    ${breakdown.map((n,i)=>`<div class="between history">${sections[i]}<strong>${n} / 10</strong></div>`).join('')}
    ${score<100?`<p>${focus?'Повтори розділ «'+focus+'».':'Повернись до прикладів модуля.'} Розгорни завдання, щоб переглянути пояснення.</p>`:''}
    ${link(ok?'Продовжити навчання':'До повторення','/course/'+(ok&&isFinal?levelNow():level),'primary wide')}
    ${review(items,results)}</section>`,'/course',true);
}
