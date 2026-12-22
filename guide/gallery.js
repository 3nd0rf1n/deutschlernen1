'use strict';
const $=id=>document.getElementById(id);
const base=catalog.base;
let group='mascot', current=0, shown=[], source=[], playMotion=false;
const matches=Object.fromEntries(['words','dialogues','levels','time','prepositions','mascots'].flatMap(k=>learning[k].map(a=>[a.image,a])));
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const motion=Object.fromEntries(learning.mascots.filter(a=>a.animation).map(a=>[a.animation,a.image]));
const all=catalog.entries.filter(r=>r.group!=='mascot'||r.format==='webp');
const entries=['mascot','motion','scenes','cards','grammar','levels','hero','icons','badges','brand','sounds','content','fonts','themes','widgets'];
const el=(tag,cls='',str='')=>{let e=document.createElement(tag);e.className=cls;e.textContent=str;return e};
function btn(str,fn,cls=''){let e=el('button',cls,str);e.type='button';e.onclick=fn;return e}
function graphic(r,large=false) {
 const art=el('div','art'),url=base+r.path;
 if(r.group==='icons'){
 const i=el('span','dl-icon'); if(location.protocol==='file:'){
 let img=el('img');img.src=url;img.alt='';img.style.width=img.style.height=large?'108px':'40px';if(document.documentElement.dataset.dlTheme==='dark')img.style.filter='brightness(0) invert(1)'; art.append(img);
 } else {i.style.setProperty('--dl-icon','url("'+new URL(url,location.href).href+'")');art.append(i)}
 }else if(r.width){
 let im=el('img');im.alt='';im.loading=large?'eager':'lazy';im.src=reduce.matches&&motion[r.path]&&!(large&&playMotion)?base+motion[r.path]:url;
 if(['scenes','levels','hero'].includes(r.group))art.classList.add('landscape');
 if(r.path.includes('wordmark'))art.classList.add(r.path.includes('dark')?'darkpad':'lightpad');
 art.append(im)
 }else{art.classList.add('note');art.textContent=r.format==='wav'?'♫':r.format.toUpperCase()}
 return art
}
function menu() {
 for(let g of entries){
 let a=btn(catalog.groups[g],()=>{ group=g; $('search').value=''; draw(); a.scrollIntoView({block:'nearest',inline:'nearest'}) });
 a.dataset.group=g;$('filters').append(a)
 }
}
function draw() {
 const q=$('search').value.toLowerCase().trim();
 shown=all.filter(r=>q?[r.title,r.path,JSON.stringify(matches[r.path]||{})].join(' ').toLowerCase().includes(q):r.group===group);
 for(let b of $('filters').children)b.setAttribute('aria-pressed',String(!q&&b.dataset.group===group));
 $('count').textContent=shown.length;$('grid').replaceChildren();$('grid').className=q?'':['scenes','levels','hero'].includes(group)?'wide':group==='icons'?'small':'';
 if(!shown.length)$('grid').append(el('p','','Совпадений нет.'));
 shown.forEach((r,i)=>{
 let a=btn('',()=>{source=shown;show(i)},'card'),m=matches[r.path];
 let note=m?.title?.uk?m.level+' · '+m.title.uk:m?.uk&&typeof m.uk==='string'?m.uk:r.path.split('/').pop();
 if(r.group==='mascot') note=r.id.split('/').pop()+' · WebP + PNG';
 if(r.group==='grammar'&&m?.time)note=m.de;
 a.append(graphic(r),el('strong','',r.title),el('small','',note));a.title=r.path;$('grid').append(a)
 })
}
function clearMedia(){
 DLGerman.stop();
 for(let a of document.querySelectorAll('audio'))a.pause()
}
function show(index){
 clearMedia(); playMotion=false;current=(index+source.length)%source.length;
 const r=source[current],m=matches[r.path],t=$('inside');
 $('modalTitle').textContent=r.title;
 $('position').textContent=(current+1)+' / '+source.length;
 $('path').value=base+r.path;$('copy').textContent='Копировать';
 t.replaceChildren(graphic(r,true));
 let status=el('p');status.id='status';status.setAttribute('aria-live','polite');
 const say=(text,rate=.88)=>{status.textContent='';DLGerman.speak(text,rate).then(v=>{if(['unavailable','error'].includes(v))status.textContent='Немецкий голос недоступен. Проверьте голоса браузера и системы.'})};
 const row=el('div','hrow');
 const speech=text=>row.append(btn('▶ Произнести',()=>say(text)),btn('Медленно',()=>say(text,.65)));
 if(r.format==='gif'&&reduce.matches)row.append(btn('Запустить GIF',()=>{playMotion=true;t.firstChild.replaceWith(graphic(r,true))}));
 if(m?.noun){
 let title=el('p','',m.de+' — '+m.uk);title.style.fontWeight=700;title.style.color='var(--dl-'+m.article+')';t.append(title);
 if(m.plural)t.append(el('small','','Plural · die '+m.plural));
 t.append(el('p','',m.example.de),el('small','',m.example.uk));speech(m.de);row.append(btn('Пример',()=>say(m.example.de)));
 } else if(m?.quiz){
 const transcript=el('details');transcript.append(el('summary','','Діалог і переклад'));
 for(const turn of m.turns){transcript.append(el('p','',turn.speaker+' · '+turn.de),el('small','',turn.uk))}
 const box=el('div','hrow');box.append(btn('▶ Слухати',()=>say(m.turns.map(a=>a.de).join(' '))),btn('Зупинити',()=>DLGerman.stop()));t.append(box,status,transcript,el('p','',m.quiz.question));
 let feedback=el('b');feedback.setAttribute('aria-live','polite');
 m.quiz.options.forEach((answer,i)=>{const a=btn(answer,()=>{let ok=i===m.quiz.correctIndex;
 for(let b of t.querySelectorAll('.option'))b.classList.remove('right','wrong');
 a.classList.add(ok?'right':'wrong');feedback.textContent=ok?'Richtig! Правильно.':'Versuch es noch einmal. Спробуй ще раз.'},'option');t.append(a)});t.append(feedback);
 }else if(m?.label){
 t.append(el('p','',m.de),el('small','',m.uk));speech(m.de);
 const swap=btn('Выбрать PNG',()=>{
    const png=$('path').value.endsWith('.webp');
    const chosen=png?m.png:m.image;
    const variant=catalog.entries.find(x=>x.path===chosen);
    $('path').value=base+chosen;link.href=base+chosen;
    t.firstChild.replaceWith(graphic(variant,true));
    swap.textContent=png?'Выбрать WebP':'Выбрать PNG';
    stats.textContent=variant.width+' × '+variant.height+' · '+(variant.bytes/1024).toFixed(1)+' КБ · ';
    $('copy').textContent='Копировать'
 });row.append(swap)
 }else if(m?.answer){t.append(el('p','',m.answer.de),el('small','',m.answer.uk));speech(m.answer.de)}
 else if(m?.time){t.append(el('p','',m.de));speech(m.de)}
 else if(m?.topic)t.append(el('p','',m.topic));
 if(r.format==='wav'){let audio=el('audio');audio.src=base+r.path;audio.controls=true;t.firstChild.replaceWith(audio)}
 if(row.children.length)t.append(row);
 if(!m?.quiz)t.append(status);
 let link=el('a','','Открыть файл');link.href=base+r.path;link.target='_blank';link.rel='noopener';
 let stats=el('small','',[(r.width?r.width+' × '+r.height:r.format.toUpperCase()),(r.bytes/1024).toFixed(1)+' КБ',r.frames?r.frames+' кадров':r.seconds?r.seconds+' с':null].filter(Boolean).join(' · ')+' · ');t.append(stats,link);
 if(!$('modal').open)$('modal').showModal();$('modal').scrollTop=0
}
$('modal').onclose=()=>{clearMedia();$('inside').replaceChildren()};
$('close').onclick=()=>$('modal').close();
$('prev').onclick=()=>show(current-1);
$('next').onclick=()=>show(current+1);
$('example').onclick=()=>{source=all.filter(r=>r.group==='scenes');show(source.findIndex(r=>r.id==='scenes/bakery'))};
$('copy').onclick=async()=>{let a=$('path');a.select();let ok=false;
try{await navigator.clipboard.writeText(a.value);ok=true}catch{try{ok=document.execCommand('copy')}catch{}}
$('copy').textContent=ok?'Скопировано':'Ctrl + C'};
$('search').oninput=draw;
$('theme').onclick=()=>{
 let d=document.documentElement.dataset,night=d.dlTheme!=='dark';
 d.dlTheme=night?'dark':'light';$('logo').src=base+'brand/wordmark'+(night?'-dark':'')+'.svg';draw()
};
menu();draw();
