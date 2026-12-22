const levels=CEFR_LEVELS;
const towns=['a0-village','a1-koeln','a2-hamburg','b1-berlin','b2-alps','c1-frankfurt'];
const landscape=level=>'levels/'+towns[levels.indexOf(level)]+'.webp';
const scenes=[
  'course library bakery station directions',
  'course apartment cafe library supermarket',
  'project doctor station apartment town-hall',
  'interview library course apartment project',
  'project debate energy post library',
  'library debate town-hall post project'
];
const conjugations={
  haben:{
    forms:'habe hast hat haben habt haben haben',
    ua:'маю|маєш|має|маємо|маєте|мають|маєте',
    use:'Про час, плани й самопочуття теж говорять за допомогою haben: Zeit haben — мати час, Hunger haben — бути голодним, Durst haben — хотіти пити. У запитанні без питального слова постав дієслово на початок.',
    error:'Du habst → Du hast. Не перенось українську конструкцію «у мене» дослівно. Замість «Bei mir ist …» про власність скажи «Ich habe …».',
    examples:[['Wir haben heute frei.','Сьогодні в нас вихідний.'],['Hat er Hunger?','Він голодний?']],
    correction:['Er habt ein Fahrrad.','Er hat ein Fahrrad.','З er потрібна форма hat, а habt відповідає ihr.'],
    extra:['У тебе є час?','Hast du Zeit?','На початку запитання ставимо hast, потім du.'],
    test:['Переклади: «У нас є машина».','Wir haben ein Auto.','Після wir вживай haben. Auto середнього роду, тому ein.']
  },
  sein:{
    forms:'bin bist ist sind seid sind sind',ua:'є|є|є|є|є|є|є',
    use:'Sein поєднує підмет з ознакою, місцем, віком або професією. В українській «є» часто зникає, а німецькою скажи: Ich bin müde. У запитанні без питального слова почни з форми sein.',
    error:'Ich müde → Ich bin müde. Не плутай ihr seid («ви є») та seit («від певного часу»). Про вік кажи Ich bin 20 Jahre alt.',
    examples:[['Bist du zu Hause?','Ти вдома?'],['Sie ist 18 Jahre alt.','Їй 18 років.']],
    correction:['Ihr seit hier.','Ihr seid hier.','Форма sein для ihr закінчується на d. Seit позначає час.'],
    extra:['Ви вдома? (до друзів)','Seid ihr zu Hause?','Кілька друзів — ihr, тому на початку Seid.'],
    test:['Переклади: «Ти тут?»','Bist du hier?','З du використовуй bist. У запитанні воно стоїть першим.']
  }
};
function written([q,answer,explanation]){return {type:'input',q,answer,explanation};}
function orderQuestion(de,ua){
  return {type:'order',q:'Склади речення: «'+ua+'»',answer:de,explanation:'Зразок: '+de};
}
function grammarLesson(row){
  const [key,slug,title,rule,e1,e2,...lines]=row.split('|');
  const level=levels[+key[0]], id=level.toLowerCase()+'-'+slug;
  const conjugation=conjugations[slug];
  const examples=[e1,e2].map(pair=>{const [de,ua]=pair.split('~');return {de,ua}});
  const parts=lines.map(line=>{
    const answer=line.match(/\[(.+?)\]/)[1];
    return {type:'input',q:line.replace('['+answer+']','___'),answer,explanation:line.replace(/[[\]]/g,'')+' · '+rule};
  });
  const guided=[parts[0]];
  const practice=[parts[1],orderQuestion(examples[1].de,examples[1].ua)];
  const test=parts.slice(2);
  if(conjugation){
    examples.push(...conjugation.examples.map(([de,ua])=>({de,ua})));
    guided[0].options=[...new Set(conjugation.forms.split(' '))];
    practice.push(written(conjugation.correction),written(conjugation.extra));
    practice[2].q='Виправ речення: '+practice[2].q;practice[3].q='Переклади: '+practice[3].q;
    test.push(written(conjugation.test));
  } else if(['definite','indefinite','accusative','dative','genitive'].includes(slug)){
    guided[0].options=slug==='indefinite'?['ein','eine','einen']:['der','die','das','den','dem','des'];
  }
  return {key,id,title,level,rule,conjugation,examples,guided,practice,test,grammar:true,slug,
    focus:'Тема: '+title+'. Навчись застосовувати правило в реченнях і перевір себе без підказок.'};
}
const grammarLessons=(grammarRows+upperGrammar).trim().split('\n').filter(Boolean).map(grammarLesson);
const readingQ = unit => ({...unit.reading.question,reading:unit.reading.text});
const listeningQ = unit => ({...unit.listening.question,audio:unit.listening.script});
function unitLesson(unit,level,key,scene){
  const {easy,medium,hard}=unit.practice;
  return {key,id:unit.id,title:unit.title,level,focus:unit.focus,rule:unit.grammar,text:unit.lesson,examples:unit.examples,
    scene,vocabulary:unit.vocabulary,assignment:unit.assignment,
    guided:[easy[0],easy[1]],practice:[{type:'match',pairs:unit.vocabulary.slice(0,4),q:'Знайди пари',explanation:'Повтори слова з прикладів.'},medium[0],listeningQ(unit)],
    test:[medium[1],readingQ(unit),hard[1],hard[2]]};
}
const modules=levels.flatMap((level,i)=>{
  const units=CEFR_CURRICULA[level].units.slice();
  if(!i) units.unshift(...units.splice(3,1));
  return units.map((unit,j)=>{
    const key=''+i+j,scene=scenes[i].split(' ')[j];
    const grammar=grammarLessons.filter(g=>g.key===key);
    const lesson=unitLesson(unit,level,key,scene);
    return {key,level,unit,scene,number:j+1,title:unit.title,
      lessons:[...grammar,lesson],
      test:[unit.practice.easy[2],unit.practice.medium[2],unit.practice.hard[0],
        ...grammar.map(g=>orderQuestion(g.examples[0].de,g.examples[0].ua)),
        {type:'match',q:'Поєднай слова й переклади',pairs:unit.vocabulary.slice(-4),explanation:unit.focus}]};
  });
});
const lessons=modules.flatMap(m=>m.lessons);
const moduleBy = key => modules.find(m=>m.key===key);
const lessonBy = id => lessons.find(l=>l.id===id);
const levelModules = level => modules.filter(m=>m.level===level);
const levelLessons = level => lessons.filter(l=>l.level===level);
