const root=document.querySelector('main'), esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
let s,active=false,big=false,warning=''
try{s=parse(localStorage.getItem(key))}catch{if(localStorageAvailable())warning='Сохранение не прочитано'}
function localStorageAvailable(){try{return !!localStorage.getItem(key)}catch{return true}}
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{warning='Автосохранение недоступно. Экспортируйте прогресс.'}}
setInterval(()=>{if(active&&s&&!document.hidden){s.seconds++;if(s.seconds%10===0)save()}},1000)
window.addEventListener('pagehide',()=>{if(s)save()})
const paths={
play:'M6 4l13 8-13 8z',start:'M12 1l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5Z',
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
settings:'M9 3l1-2h4l1 3 3 1 3 0 2 4-2 2v3l1 2-3 4-3-1-2 1-1 3H9l-1-3-3-2-2 1-2-4 2-3-1-4 3-3 2 1z M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0'}
const icon=k=>'<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
const b=(name,action,cl='')=>`<button class="${cl}" ${action?'onclick="'+action+'"':'disabled'}>${name}</button>`
const face=i=>`<div class="face f${i}" role="img" aria-label="${people[i]}"></div>`
const ornament='<div class="orn">── ◇ ◆ ◇ ──</div>'
function draw(html,cl=''){
 root.className=cl
 root.innerHTML=html+(warning?'<p role="alert">'+warning+'</p>':'')
 music.status()
 window.scrollTo(0,0)
}
function home(){
 music.scene(0)
 active=false
 draw(`<section class="title"><svg width="225" height="60" viewBox="0 0 240 60" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M1 34h80l21 14 18-44 18 44 21-14h80M40 34l9-4 8 4-8 4zM200 34l-9-4-8 4 8 4zM68 34l17-7 35 26 35-26 17 7M94 15l26 14 26-14-26 41z"/><path fill="#66e5cc" d="M120 15l6 15-6 10-6-10z"/></svg>
 <h1>Легенда<br><span>об Эйдаре</span></h1>
 <div class="sub">Хранители Равновесия</div>${ornament}
 <nav>${b(icon('start')+'Начать приключение','difficulty()','primary')}${b(icon('play')+'Продолжить',s?(s.course.last?'active=true;goNext()':'resume()'):'')}${b(icon('book')+'Путь обучения','campaign()')}${b(icon('book')+'Великий архив','archive()')}${b(icon('settings')+'Настройки','settings()')}</nav></section>
 ${music.button()}<footer>ДЕМО • Подготовка к 1С:Специалист</footer>`,'home')
}
function bar(){
 return '<header>'+b('⌂ Меню','home()')+music.button()+(active?[['Карта','world'],['Путь','campaign'],['Герой','hero'],['Журнал','journal'],['Архив','archive'],['Прогресс','stats'],['Настройки','settings']].map(([n,a])=>b(n,a+'()')).join('')+`<strong>Ур. ${1+Math.floor(s.xp/100)} · ${s.xp} XP　<span class="hp">${'♥'.repeat(s.hp)+'♡'.repeat(5-s.hp)}</span>　◈ ${s.gold}</strong>`:'')+'</header>'
}
function page(title,body){draw(bar()+'<article><h2>'+title+'</h2>'+body+'</article>')}
function difficulty(){
 page('Выберите сложность',modes.map((m,i)=>b('<b>'+m+'</b>　'+['Теория открыта, две подсказки','Сюжет и подсказки по запросу','Одна подсказка, отбор внутри Остатки','О формате и билетах'][i],'start('+i+')','row '+(i===1?'primary':''))).join('')+(s?'<p>Новая игра заменит текущий прогресс после подтверждения.</p>':''))
}
function start(i){
 if(i===3)return page('Пробный экзамен','<p>Для тех, кто уже готовится к экзамену: откроются все билеты и экзамен Морока, пройденное сохранится. Это тренировка, экзаменационную оценку игра не ставит.</p>'+b('Открыть все билеты','openTickets()','primary')+b('К режимам','difficulty()'))
 if(s&&!confirm('Заменить текущее сохранение?'))return
 s=fresh(i);save();resume()
}
function resume(){
 music.scene(s.intro===1?1:0)
 active=true
 if(s.intro===2)return goNext()
 const first=!s.intro
 page(first?'Раскол Сердца':'Первый след',face(first?2:1)+'<h3>'+people[first?2:1]+'</h3><p>'+(first?'Эйрен, проснись! Это я, Люми. Морок заточил душу в древнем механизме. Сердце Равновесия раскололось, а его искра зажглась у тебя на руке. Видишь знаки на бересте?':'Ты читаешь руны Архитекторов. Я Орвен, хранитель Архива. В книге пропала первая запись. Начнём с наруча, а потом отправимся к Мире.')+'</p>'+b(first?'Вижу. Кто их оставил?':'К Орвену в Архив','s.intro++;save();resume()','primary'))
}
function world(){
 const pin=({A:1,O:2,B:5,R:6,P:1,F:7})[currentLevel()?.[0]]
 music.scene(0)
 draw(bar()+'<section class="map">'+places.map(([id,n,x,y,npc],i)=>`<button style="left:${x}%;top:${y}%" class="pin ${i===pin?'current':''}" onclick="visit(${i})">${i===pin?'◆':i>2?'◇':'✦'} ${n}</button>`).join('')+'</section><aside>'+guide()+b('Путь Архитектора','campaign()')+'</aside>','atlas')
}
function visit(i){
 music.scene(music.regions[i])
 const [id,n,,,who,line]=places[i]
 if(i>2){
 const mentor=[5,5,7,6,1,8][i-3]
 const quote=['У каждой руны есть место. У каждого запроса — цена.','Сначала измерь. Потом берись за молот.','Сведём дебет с кредитом до последней монеты.','Здесь одна запись способна изменить прошлое.','За зеркалом работает сервер. Различай, по какую сторону исполняется код.','Всякий ученик умеет сотворить заклинание. Но лишь мастер знает, что случится, когда его произнесут двое одновременно.'][i-3]
 return page(n,face(mentor)+'<h3>'+people[mentor]+'</h3><p>'+quote+'</p>'+(i===8?(examReady()?b('☠ Экзамен Морока','examHall()','primary'):'<p>Экзамен откроется после 24 уровней.</p>')+b('Подземелья билетов','dungeonHall()'):link('Уроки · '+who,'branch',({3:'A',4:'A',5:'B',6:'R',7:'F'})[i]))+b('На карту','world()'))}
 if(!s.visited.includes(id)){s.visited.push(id);save()}
 if(i===2&&s.step===ids.length)return victory()
 page(n,face(who)+'<h3>'+people[who]+'</h3><p>'+line+'</p>'+link('Курс · '+branches[i===2?'O':'A'][0],'branch',i===2?'O':'A')+(i===1?b('Наруч ученика','enterBrace()','primary')+link('Бизнес-процессы','branch','P'):'')+(i===2?'<h3>'+quest.name+'</h3><p>'+quest.goal+'</p>'+b(s.step?'Продолжить задание':'Принять задание','task()','primary'):i===1?b('Открыть книги','archive()'):b('К Мире','visit(2)')))
}
function archive(){
 music.scene(1)
 page('Великий архив','<details open><summary>Лица Эйдара</summary><div class="cast">'+[4,2,1,0,5,6,7,8].map(i=>'<figure>'+face(i)+'<figcaption>'+people[i]+'</figcaption></figure>').join('')+'</div></details><p>1С:Предприятие 8.3 • '+tickets.shopDemo.label+'</p>'+ids.map(id=>'<details><summary>'+tasks[id][0]+'</summary><p>'+tasks[id][6]+'</p></details>').join('')+b(active?'На карту':'В меню',active?'world()':'home()'))
}
function hero(){
 page('Эйрен · '+(s.step===8?'Хранитель гильдии':'Ученик'),face(4)+`<p>${modes[s.mode]} · ${s.gold} эйдаров · Репутация у Миры ${s.step}/8</p><h3>Инвентарь</h3>${s.course.braceAward?'<p>◆ Руна прихода · Наруч ученика</p>':''}${Object.keys(items).filter(k=>k==='brace'||s.step===8).map(k=>b(items[k]+(s.gear===k?' ✓ Надето':' · Надеть'),"s.gear='"+k+"';save();hero()")).join('')}<h3>Дерево навыков</h3>${[[0,1,2,3],[4,5],[6,7]].map(branch=>'<p>'+branch.map(i=>(i<s.step?'◆ ':'◇ ')+tasks[ids[i]][0]).join(' → ')+'</p>').join('')}<h3>Достижения</h3>${s.visited.length===3?'★ Следопыт':'◇ Встретьте троих на карте'} · ${s.step===8?'★ Победитель голема':'◇ Победите голема'}`)
}
function journal(){
 page('Журнал',guide()+b('Путь Архитектора','campaign()')+'<h3>Побочная история · '+quest.name+'</h3>'+'<p>'+tickets.shopDemo.label+'</p>'+ids.map((id,i)=>b((i<s.step?'✓ ':i===s.step?'◆ ':'◇ ')+tasks[id][0],i<=s.step?'task('+i+')':'','row')).join(''))
}
let index,order
let simulation=false
function task(i=s.step,sim=false){
 music.scene(music.stages[ids[i]]??2)
 simulation=sim
 if(i===ids.length)return victory()
 index=i;order=[]
 const id=ids[i],[name,story,prompt,opts,type,,theory]=(sim?[tasks[id][0],tasks[id][1],documentDesign.prompt,documentDesign.options,'multi',null,tasks[id][6]]:tasks[id]),boss=id==='race'
 let controls=''
 if(type==='schema')controls=opts.map(f=>'<label>'+f+' <select required><option value="">Роль</option><option value="1">Измерение</option><option value="2">Ресурс</option><option value="3">Реквизит</option></select></label>').join('')
 else if(type==='number')controls='<table>'+opts.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table><label>Остаток <input required type="number"></label>'
 else if(type==='order')controls='<p>Выберите шаги по очереди.</p><div id="order"></div>'
 else if(type==='code')controls='<p>Проверяются отдельные конструкции без запуска 1С.'+(s.mode===2?' Оба отбора поместите в параметры таблицы.':'')+'</p><div class="editor"><pre aria-hidden="true"></pre><textarea aria-label="Запрос" spellcheck="false" required oninput="highlight(this)" onscroll="syncScroll(this)">'+esc(s.draft)+'</textarea></div>'
 else controls=(type==='self'?'<b>Самопроверка в Конфигураторе</b>':'')+opts.map((x,j)=>'<label><input '+(type==='one'?'type="radio" required':'type="checkbox"')+' name="answer" value="'+j+'"> '+x+'</label>').join('')
 page(name,`<small>${tickets.shopDemo.label} · ${i+1} / ${ids.length}</small><progress value="${i+1}" max="${ids.length}"></progress>
 ${face(boss?3:0)}<h3>${boss?'Мини-босс · ':''}${people[boss?3:0]}</h3><p>${story}</p>
 <details><summary>Исходное условие главы</summary>${tickets[quest.ticket].original}</details>
 <details ${s.mode===0?'open':''}><summary>Теория</summary>${theory}<pre>${esc(examples[id]||"")}</pre></details>
 ${id==="docs"?b(sim?"Перейти к Конфигуратору":"Нет 1С? Решить в браузере","task("+i+","+!sim+")"):""}
 <form onsubmit="submitTask(event)"><p><b>${prompt}</b></p>${controls}<div id="hint"></div><div id="result" aria-live="polite"></div><div id="actions"><button class="primary">Проверить</button> <button type="button" onclick="hint(true)">Подсказка Люми</button></div></form>
 ${runPanel('demo-'+id,'O')}`)
 if(type==='order')sequence()
 if(type==='code')highlight(root.querySelector('textarea'))
 hint(false)
}
function sequence(j){
 if(j===-1)order.pop()
 else if(j!==undefined)order.push(j)
 const opts=tasks[ids[index]][3]
 document.querySelector('#order').innerHTML=order.map((k,i)=>'<p>'+(i+1)+'. '+opts[k]+'</p>').join('')+opts.map((x,k)=>order.includes(k)?'':'<button type="button" class="row" onclick="sequence('+k+')">'+x+'</button>').join('')+(order.length?'<button type="button" onclick="sequence(-1)">Шаг назад</button>':'')
}
function highlight(el){
 s.draft=el.value
 el.previousElementSibling.innerHTML=esc(el.value).replace(/(ВЫБРАТЬ|ИЗ(?=\s)|КАК|ГДЕ|И(?=\s)|&amp;[а-яё]+)/gi,'<em>$1</em>')+'\n'
 syncScroll(el);save()
}
function syncScroll(el){el.previousElementSibling.scrollTop=el.scrollTop;el.previousElementSibling.scrollLeft=el.scrollLeft}
function hint(add){
 const id=ids[index],t=tasks[id],n=Math.min((s.hints[id]||0)+Number(add),s.mode===2?1:2)
 s.hints[id]=n;save()
 document.querySelector('#hint').innerHTML=n?face(2)+'<p>Люми ✦ '+t.slice(7,7+n).join(' ')+'</p>':''
 root.querySelector('#actions button:last-child').disabled=n===(s.mode===2?1:2)
}
function submitTask(e){
 e.preventDefault()
 const form=e.target,id=ids[index],t=tasks[id],type=t[4],r=form.querySelector('#result')
 if(form.dataset.done)return
 let value=Array.from(form.querySelectorAll(':checked'),x=>+x.value)
 if(type==='one')value=value[0]
 if(type==='number')value=+form.querySelector('input').value
 if(type==='code')value=form.querySelector('textarea').value
 if(type==='order'){
 if(order.length!==t[3].length){r.textContent='Выберите все шаги.';return}
 value=order
 }
 const retry=index<s.step,{error,gain}=attempt(s,id,value,simulation);save()
 const solution=(type==='code'?'<pre>'+t[5]+'</pre>':'')+t[9]
 root.querySelector('.hp').textContent='♥'.repeat(s.hp)+'♡'.repeat(5-s.hp)
 if(error){
 r.innerHTML='<p class="error">Люми · '+error+' Попробуй ещё раз.</p><details ontoggle="if(this.open){s.hints[ids[index]]=2;save()}"><summary>Разобрать решение</summary>'+solution+'</details>'
 }else{
 form.dataset.done=1
 form.querySelectorAll('input,textarea,select,button').forEach(el=>el.disabled=true)
 document.querySelector('#actions').innerHTML=''
 r.innerHTML='<h3>'+(type==='code'?'Конструкции найдены':type==='self'&&!simulation?'Самопроверка отмечена':'Верно')+(gain?' · +'+gain+' XP · +'+Math.ceil(gain/5)+' эйдаров':' · Повторение')+'</h3>'+solution+'<p>'+b(retry?'В журнал':s.step===8?'Забрать осколок':'Дальше',retry?'journal()':'task()','primary')+'</p>'
 root.querySelector('header').outerHTML=bar()
 }
 r.scrollIntoView({block:'nearest'})
}
function victory(){
 music.scene(2)
 page('Тайна раскрыта',face(0)+'<h3>Мира</h3><p>Голем рассыпался! Слышишь звон? Это первый осколок Сердца. А это моя печать. Теперь даже в двух лавках последний мешок продадут один раз.</p><h3>◆ Торговая печать Миры</h3><p>Демонстрационная глава завершена. Проверьте решение в двух сеансах 1С на учебной базе.</p>'+b('Итоги обучения','stats()','primary')+b('Карта','world()'))
}
function stats(){
 page('Прогресс обучения',courseStats()+`<p>${s.step}/8 этапов · Ошибок ${s.log.filter(a=>!a.ok).length} · ${Math.floor(s.seconds/60)} мин ${s.seconds%60} с</p><p>Доля успешных попыток по темам. Самопроверка и подсказки учитываются отдельно при оценке самостоятельности.</p>`+ids.map((id,i)=>{
 const list=s.log.filter(a=>a.id===id),ok=list.filter(a=>a.ok),hard=list.length-ok.length>=2
 return b(tasks[id][0]+' · '+(list.length?Math.round(ok.length/list.length*100)+'% ('+ok.length+'/'+list.length+')':'—')+(hard?' · Повторить':ok.some(a=>!a.help)&&id!=='docs'?' · Без подсказок':''),i<=s.step?'task('+i+')':'','row')
 }).join('')+'<p>Подземелья помогают тренироваться по билетам, но официальной оценки готовности игра не даёт.</p><details><summary>История попыток</summary>'+s.log.slice().reverse().map(a=>'<p>'+new Date(a.time).toLocaleString('ru')+' · '+tasks[a.id][0]+(a.ok?' ✓':' ×')+(a.self?' · самопроверка':'')+(a.help?' · с помощью':'')+'</p>').join('')+'</details>')
}
function settings(){
 page('Настройки и сохранения',music.panel()+b('Размер текста · '+(big?'крупный':'обычный'),'big=!big;document.body.classList.toggle(\'big\',big);settings()')+'<h3>Автосохранение</h3>'+(s?'<p>Эйрен · '+s.xp+' XP · '+modes[s.mode]+'</p>'+b('Экспорт JSON','downloadSave()')+b('Сбросить','resetGame()'):'<p>Нет сохранений</p>')+'<label>Импорт JSON <input type="file" accept=".json" onchange="restore(this)"></label>'+b(active?'Вернуться':'В меню',active?'resume()':'home()'))
}
function downloadSave(){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(s)],{type:'application/json'}));a.download='eydar.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
async function restore(input){
 try{const data=parse(await input.files[0].text());if(s&&!confirm('Заменить сохранение?'))return;s=data;save();home()}catch{alert('Файл повреждён или версия несовместима.')}
}
function resetGame(){if(confirm('Удалить прогресс в этом браузере?')){try{localStorage.removeItem(key)}catch{}s=null;home()}}
home()
