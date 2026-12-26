const link=(text,fn,...args)=>b(text,fn+'('+args.map(v=>typeof v==='string'?"'"+v+"'":v).join(',')+')')
const done=t=>s?.course.done.includes(t[0])
const setFor=k=>Object.keys(levels).filter(l=>l.startsWith(k))
const meter=list=>'<progress max="'+list.length+'" value="'+list.filter(done).length+'"></progress>'
function stepName(l){
 if(l==='A1'&&!s.course.braceStarted)return 'Встреча с Орвеном'
 const ready=nextReady(l)
 if(ready>=0)return 'Практика '+(ready+1)+' · '+caseBook[trials[l][ready][0]][0]
 const key=unread(l)[0]
 if(key)return 'Урок '+(levels[l].sources.indexOf(key)+1)+' · '+shortTitle(key)
 const i=nextTask(l)
 if(i<0)return 'Вернуться к Орвену'
 return 'Практика '+(i+1)+' · '+(l==='A1'?bracerScenes[i].title:caseBook[trials[l][i][0]][0])
}
function shortTitle(k){
 const title=library.sources[k].title
 return esc(title.split(': ').slice(1).join(': ')||title)
}
function guide(){
 const l=currentLevel(),g=pendingGate()
 if(g)return b(g.boss?'☠ К стражу билета № 1 →':'Комната билета № '+g.n+' · '+branches[g.k][0]+' →','goNext()','primary')
 return l?b('Продолжить · '+levels[l].title+" →","resumeLevel('"+l+"')",'primary'):b(examWon()?'Итоги пути':'☠ Экзамен Морока →',examWon()?'ending()':'examHall()','primary')
}
function goNext(){
 const g=pendingGate()
 if(g)return g.boss?bossStart(1):dungeonRoom(g.n,g.k)
 resumeLevel(currentLevel())
}
function gateRow(k){
 const n=gates[k]
 if(!n)return ''
 const ok=roomCleared(n,k),open=roomOpen(n,k)
 return b('<strong>Билет № '+n+' · '+branches[k][0]+'</strong><small>'+(ok?'✓ Дверь открыта':open?'◆ Испытание главы':'Откроется после уровней главы')+'</small>',open?'dungeonRoom('+n+",'"+k+"')":'','row milestone '+(open&&!ok?'primary':'paper'))+
 (k==='P'?b('<strong>☠ Страж билета № 1</strong><small>'+((s.course.bosses??[]).includes(1)?'✓ Побеждён':guardReady()?'◆ Ждёт':'Выйдет, когда открыты все четыре двери билета')+'</small>',guardReady()||(s.course.bosses??[]).includes(1)?'bossStart(1)':'','row milestone '+(guardReady()?'primary':'paper')):'')
}
function ending(){
 if(currentLevel())return campaign()
 page('Хранитель Архива',face(2)+'<h3>Люми</h3><p>'+(examWon()?'Сердце Равновесия снова цело, и Морок больше не прячет записи. Теперь ты Архитектор Эйдара!':'Все шесть глав закрыты! Теперь в Архиве виден весь твой путь. Остался Морок: он выберет билет сам и подсказок не даст.')+'</p><p>24 уровня пройдены. Побочные поручения и остальные билеты доступны.</p>'+(examWon()?b('Экзамен ещё раз','examHall()','primary'):guide())+b('Подземелья билетов','dungeonHall()')+b('Посмотреть результаты','stats()')+b('Повторить материал','campaign()'))
}
function trail(l,n){
 const total=levels[l].sources.length+(l==='A1'?8:trials[l].length)
 return '<div class="trail">'+link('‹ Путь','campaign')+'<span>'+branches[l[0]][0]+' · Уровень '+(journey.indexOf(l)+1)+' из 24<br><b>'+levels[l].title+'</b> · Шаг '+n+' из '+total+'</span></div><progress aria-label="Шаг уровня" max="'+total+'" value="'+n+'"></progress>'
}
function rows(k){
 return setFor(k).map(l=>{
  const open=accessible(l),here=l===currentLevel(),count=levels[l].sources.length
  const label=finished(l)?nextTask(l)<0?'✓ Пройдено · Повторить':'✓ Пройдено · Есть новые задания':here?'◆ Сейчас':open?'Вернуться':'Пока закрыто'
  return b('<strong>'+(journey.indexOf(l)+1)+'. '+levels[l].title+'</strong><small>'+label+' · Уроки '+(count-unread(l).length)+'/'+count+' · Практика '+(l==='A1'?braceProgress()+'/8':trials[l].filter(done).length+'/'+trials[l].length)+'</small>',open?"level('"+l+"')":'','row milestone '+(here?'primary':'paper'))
 }).join('')
}
function campaign(){
 if(!s){s=fresh();save()}
 active=true;music.scene(0)
 const l=currentLevel(),g=pendingGate(),k=g?g.k||'P':l?.[0],count=journey.filter(finished).length
 page('Путь Архитектора','<p>Пройдено уровней · '+count+' из 24</p><progress max="24" value="'+count+'"></progress>'+
 (l||g?'<section class="talk">'+face(branches[k][2])+'<div><b>'+people[branches[k][2]]+' · '+branches[k][1]+'</b><p>'+(g?gateLines[k]:chapterLines[k])+'</p><strong>'+(g?'Испытание главы':stepName(l))+'</strong><p>'+guide()+'</p></div></section>':guide())+(l&&g?b('Пока пропустить · '+levels[l].title,"resumeLevel('"+l+"')"):'')+
 Object.keys(branches).map((id,i)=>'<details class="chapter" '+(id===k?'open':'')+'><summary>Глава '+(i+1)+' · '+branches[id][0]+'　'+setFor(id).filter(finished).length+'/'+setFor(id).length+'</summary>'+rows(id)+gateRow(id)+'</details>').join('')+
 b('<strong>☠ Экзамен Морока</strong><small>'+(examWon()?'✓ Морок побеждён':examReady()?'Случайный билет, четыре раздела, без подсказок':'Откроется после 24 уровней')+'</small>',examReady()?'examHall()':'','row milestone '+(examReady()&&!examWon()?'primary':'paper'))+
 '<p>В конце главы ждёт комната билета. После главы откроются такие же комнаты во всех билетах. Комнаты и побочные поручения можно оставить на потом.</p>'+b('☠ Подземелья билетов','dungeonHall()')+b('Диагностика 1С','diagnostics()')+b('Билеты по бухучёту','ledgerPractice()')+b('Карта мира','world()'))
}
function branch(k){
 music.scene(branches[k][3])
 page(branches[k][0],b('‹ Все главы','campaign()')+guide()+'<p>'+chapterLines[k]+'</p>'+rows(k)+gateRow(k))
}
function resumeLevel(l){
 active=true
 if(!l)return ending()
 if(!accessible(l))return campaign()
 if(finished(l))return level(l)
 s.course.last=l;save()
 if(l==='A1'&&!s.course.braceStarted)return enterBrace()
 music.scene(l==='A3'?5:branches[l[0]][3])
 const ready=nextReady(l)
 if(ready>=0)return exercise(l,ready)
 const key=unread(l)[0]
 if(key)return lesson(l,key)
 const i=nextTask(l)
 if(l==='A1')return i<0?braceEnd():braceStep(i)
 exercise(l,i)
}
function onward(l){
 const next=currentLevel(),g=pendingGate()
 if(g)return '<div class="brief"><b>Глава пройдена · Испытание</b><p>'+gateLines[g.k||'P']+'</p>'+guide()+(next?b('Пока пропустить',"resumeLevel('"+next+"')"):'')+'</div>'
 if(!next)return guide()
 const k=next[0],cross=k!==l[0]
 return '<div class="brief"><b>'+(cross?'Следующая глава · '+branches[k][0]:'Следующий уровень · '+levels[next].title)+'</b><p>'+(cross?people[branches[k][2]]+' · '+chapterLines[k]:stepName(next))+'</p>'+guide()+'</div>'
}
function lessonList(l){
 const keys=levels[l].sources,first=unread(l)[0]
 return keys.map((key,i)=>{
  const raw=library.sources[key].title,title=raw.split(': ').slice(1).join(': ')||raw
  const label=(key===first?'Читать → ':s.course.read.includes(key)?'✓ ':'')+(i+1)+'. '+esc(title)
  return b(label,key!==first&&!s.course.read.includes(key)?'':"lesson('"+l+"','"+key+"')",key===first?'row primary':'row paper')
 }).join('')
}
function study(l){
 const total=levels[l].sources.length,count=total-unread(l).length
 page(levels[l].title,link('‹ '+branches[l[0]][0],'branch',l[0])+
  '<h3>1. Уроки · '+count+' из '+total+'</h3><progress max="'+total+'" value="'+count+'"></progress>'+
  '<p>В конце каждого урока нажмите «Прочитано». Если прервётесь, продолжим с первого непрочитанного урока.</p>'+
  lessonList(l)+'<h3>2. Практика</h3>'+(l==='A1'?'':trials[l].map((t,i)=>taskReady(l,i)?b((done(t)?'✓ ':'◆ ')+(i+1)+' · '+caseBook[t[0]][0],done(t)||i===nextReady(l)?"exercise('"+l+"',"+i+')':'','row paper'):'').join(''))+'<p>Задания откроются по мере чтения: часть сразу после своего урока, остальные после всех уроков уровня.</p>')
}
function review(l){
 return '<details><summary>✓ Все уроки прочитаны · Повторить материал</summary>'+lessonList(l)+'</details>'
}
function level(l){
 if(!accessible(l))return campaign()
 if(l==="A1")return enterBrace()
 s.course.last=l;save()
 const {title,sources}=levels[l],list=trials[l],k=l[0]
 music.scene(l==='A3'?5:branches[k][3])
 if(unread(l).length)return study(l)
 const pending=nextTask(l)
 page(title,link('‹ '+branches[k][0],'branch',k)+(l==='O1'?'<section class="talk">'+face(0)+'<div><b>Мира</b><p>Помоги разобрать три дела гильдии. Сначала отделим доставку от товара. Затем соберём заказ с трёх складов и проверим движения. Напоследок сверим отдельный отчёт за октябрь.</p></div></section>':'')+'<h3>2. Практика · '+list.filter(done).length+'/'+list.length+'</h3>'+meter(list)+list.map(([id,key,,q],i)=>{
 const failed=s.course.history.filter(a=>a.id===id&&!a.ok).length
 return b((done(list[i])?'✓ ':'◆ ')+(i+1)+' · '+caseBook[id][0]+(failed>=2?'　↻ Повторить':''),i===pending||done(list[i])?"exercise('"+l+"',"+i+")":"","row "+(i===pending?"primary":"paper"))
 }).join('')+(list.every(done)?'<h3>Испытания пройдены</h3>'+(l==='O1'?'<p>Мира · Все 16 холодильников отгружены. На третьем складе осталось пять, а себестоимость отгрузки составила 166 500 ₽. Можно закрывать накладную!</p>':'')+onward(l):'')+review(l))
}
function lesson(l,key,returnTo){
 const keys=levels[l].sources,idx=keys.indexOf(key),src=library.sources[key]
 const back=returnTo!==undefined?link('‹ К этапу · '+bracerScenes[returnTo].title,'braceStep',returnTo):link('‹ '+levels[l].title,'level',l)
 const next=unread(l).find(k=>k!==key)
 const drill=l!=='A1'&&trials[l].some(t=>!done(t)&&addedTasks.has(t[0])&&(t[1]===key||nextReady(l)>=0))
 const label=(s.course.read.includes(key)?'✓ ':'Прочитано · ')+(returnTo!==undefined?'Вернуться к этапу':drill?'К заданию →':next?'Далее · '+shortTitle(next)+' →':finished(l)?'К итогам':'К практике →')
 const goals=l==='A1'?braceCore.map(x=>x.title):trials[l].map(t=>caseBook[t[0]][0])
 const preview=idx===0?'<section class="brief"><b>Цель уровня</b><p>'+(l==='A1'?'Помогите Орвену найти след поставки.':caseBook[trials[l][0][0]][1])+'</p><details><summary>Что предстоит на практике</summary><ol>'+goals.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol></details></section>':''
 page('Урок '+(idx+1)+' из '+keys.length,trail(l,idx+1)+back+preview+'<h3>'+esc(src.title)+'</h3><section class="reader">'+src.body+'</section>'+
  b(label,"readPage('"+l+"','"+key+"'"+(returnTo===undefined?'':','+returnTo)+")",'primary row'))
}
function readPage(l,key,returnTo){
 const r=s.course.read
 if(!r.includes(key))r.push(key)
 save()
 if(returnTo!==undefined)return braceStep(returnTo)
 resumeLevel(l)
}
let sequenceChoice=[],assisted=false
function exercise(l,i){
 if(!done(trials[l][i])&&i!==nextReady(l))return level(l)
 const [id,key,,q,a]=trials[l][i]
 const [title,line,context,hint]=caseBook[id]
 const npc=branches[l[0]][2]
 sequenceChoice=[];assisted=false
 const seq=Array.isArray(a),grid=!seq&&typeof a==='object'
 const fields=seq?'<p>Нажимайте на действия в порядке выполнения. Чтобы исправить порядок, вернитесь на шаг назад.</p><div id="steps"></div>':grid?Object.keys(a).map((name,n)=>caseField(id,name,n,a[name])).join(''):caseField(id,typeof a==='number'?'Ответ числом':'Ответ',0,a)
 page(title,trail(l,Math.min(levels[l].sources.length-unread(l).length+trials[l].filter(done).length+1,levels[l].sources.length+trials[l].length))+link('‹ '+levels[l].title,'level',l)+`<small>Задание ${i+1} из ${trials[l].length}</small>
 <section class="talk">${face(npc)}<div><b>${people[npc]}</b><p>${line}</p></div></section>
 <div class="brief">${context}</div>
 <h3>${prompts[id]||q}</h3>
 <form onsubmit="grade(event,'${l}',${i})">
 ${fields}
 <button class="primary" id="check">Проверить</button>
 <div id="feedback" aria-live="polite"></div></form>
 <details ontoggle="if(this.open)assisted=true"><summary>Подсказка Люми</summary><p>${hint}</p></details>
 ${runPanel(id,l[0])}
 ${l==='B2'?link('К проверке проводок · Билет № 1','ledgerPractice',1):''}
 ${l==='F3'&&formChecksOpen?link('К проверке форм · Билет № 2','formsPractice',2):''}
 ${l==='P2'?link('К проверке процесса · Билет № 1','processPractice',1):''}
 ${l==='R2'?link('К проверке начислений · Билет № 1','payrollPractice',1):''}
 <details class="reader" ontoggle="if(this.open)assisted=true"><summary>Открыть урок · ${esc(library.sources[key].title.split(': ').pop())}</summary>${library.sources[key].body}</details>`)
 if(seq)chooseStep(l,i)
}
function chooseStep(l,i,j){
 const a=trials[l][i][4]
 if(j===-1)sequenceChoice.pop()
 else if(j!==undefined)sequenceChoice.push(j)
 const order=a.map((_,n)=>(n+1)%a.length)
 document.querySelector('#steps').innerHTML=sequenceChoice.map((v,n)=>'<p>'+(n+1)+'. '+a[v]+'</p>').join('')+
 [...order.filter(n=>!sequenceChoice.includes(n)),...(sequenceChoice.length?[-1]:[])].map(n=>`<button class="row" type="button" onclick="chooseStep('${l}',${i},${n})">${n===-1?'Шаг назад':a[n]}</button>`).join('')
 document.querySelector('#check').disabled=sequenceChoice.length!==a.length
}
function grade(e,l,i){
 e.preventDefault()
 if(!done(trials[l][i])&&i!==nextReady(l))return level(l)
 const form=e.target,t=trials[l][i],a=t[4],feedback=form.querySelector('#feedback')
 if(form.dataset.done)return
 const grid=typeof a==='object'&&!Array.isArray(a)
 const controls=Array.from(form.querySelectorAll('[name="cell"]'))
 const values=controls.map(el=>el.value.trim())
 const value=grid?values:Array.isArray(a)?sequenceChoice:values[0]
 if(values.some(v=>!v))return
 controls.forEach((el,n)=>el.setAttribute('aria-invalid',!correct(grid?Object.values(a)[n]:a,values[n])))
 if(!value.length)return
 const {ok,first}=record(s,t,value,assisted)
 save();root.querySelector('header').outerHTML=bar()
 if(!ok){
  const mistakes=grid?Object.keys(a).filter((k,n)=>!correct(a[k],value[n])):[]
  const solution=grid?Object.entries(a).map(([field,v])=>field+' — '+String(v).split('|')[0]).join('<br>'):Array.isArray(a)?a.join(' → '):String(a).split('|')[0]
  feedback.innerHTML='<p class="error">'+(mistakes.length?'Проверьте поля «'+mistakes.join('», «')+'». ':Array.isArray(a)?'Проверьте порядок действий. ':'Попробуйте ещё раз. ')+explainMistake(t[0],values,mistakes)+'</p><details ontoggle="if(this.open)assisted=true"><summary>Разбор решения</summary><p>'+t[5]+'</p><p>'+solution+'</p>'+evidence(t[0])+'</details>'
  return
 }
 form.dataset.done=1;form.querySelector('#check').hidden=true
 form.querySelectorAll('input,select,button').forEach(el=>el.disabled=true)
 feedback.innerHTML='<h3>Верно'+(first?' · +'+rewards.basic+' XP':' · повторение')+'</h3><p>'+t[5]+'</p>'+evidence(t[0])+(finished(l)?nextTask(l)<0?'<h3>Уровень пройден</h3>'+onward(l):b('Следующее задание →',"exercise('"+l+"',"+nextTask(l)+")",'primary'):b('Дальше · '+stepName(l),"resumeLevel('"+l+"')",'primary'))
 feedback.scrollIntoView?.({block:'nearest'})
}
function courseStats(){
 const c=s.course,all=Object.values(trials).flat()
 return '<h3>Курс · '+c.done.length+'/'+all.length+' заданий</h3>'+meter(all)+'<p>Прочитано '+c.read.length+'/119 · Попыток '+c.history.length+' · Ошибок '+c.history.filter(x=>!x.ok).length+'</p>'+b('Разделы курса','campaign()')+'<details><summary>История курса</summary>'+c.history.slice().reverse().map(x=>{
 const t=all.find(t=>t[0]===x.id)
 return t?'<p>'+t[1]+' · '+(caseBook[t[0]]?.[0]||t[3])+(x.ok?' ✓':' ×')+(x.external?' · отчёт 1С':'')+(x.help?' · с разбором':'')+'</p>':''
 }).join('')+'</details>'+practiceSummary()+b('К проверкам в 1С','diagnostics()')+ledgerCases.map((_,i)=>{const n=i+1,id='ledger-ticket-'+n;return link('Бухучёт № '+n+' · '+practiceMark(id),'ledgerPractice',n)}).join('')+Object.keys(payrollSpecs).map(n=>link('Расчёты № '+n+' · '+practiceMark('payroll-ticket-'+n),'payrollPractice',n)).join('')+Object.keys(processSpecs).map(n=>link('Бизнес-процесс № '+n+' · '+practiceMark('process-ticket-'+n),'processPractice',n)).join('')+(formChecksOpen?Object.keys(formSpecs).map(n=>link('Формы № '+n+' · '+practiceMark('forms-ticket-'+n),'formsPractice',n)).join(''):'<p>Проверка управляемых форм · в разработке</p>')+'<h3>Демолавка</h3>'
}

const diagnosticStatuses={ok:'✓ Проверено',fail:'Ошибка',missing:'Нет объекта',empty:'Нет данных',skip:'Не применяется',error:'Не удалось проверить'}
function diagnosticHtml(raw){
 let data
 try{data=JSON.parse(raw.replace(/^\uFEFF/,''))}catch{throw Error('Выберите JSON из обработки «Эйдар».')}
 requireChecker(data)
 const rows=data?.checks
 if(data?.schema!==2||!['overview','document'].includes(data.stage)||!Array.isArray(rows)||!rows.length||rows.length>3000||
  !rows.every(r=>r&&typeof r.section==='string'&&Object.hasOwn(branches,r.section)&&typeof r.status==='string'&&Object.hasOwn(diagnosticStatuses,r.status)&&
   typeof r.label==='string'&&r.label.length<=300&&Number.isSafeInteger(r.count)&&r.count>=0)||
  !Object.keys(branches).every(k=>rows.some(r=>r.section===k)))throw Error('Нужен полный отчёт «Диагностика разделов». Отчёты о накладной загружайте на этапах 7 и 8.')
 return '<h3>'+(data.stage==='overview'?'Обзор конфигурации':'Диагностика документа')+'</h3>'+Object.entries(branches).map(([k,[name]])=>{
  const list=rows.filter(r=>r.section===k),errors=list.filter(r=>['error','fail'].includes(r.status)).length
  return '<details '+(errors?'open':'')+'><summary>'+name+(errors?' · Требуют внимания '+errors:'')+'</summary>'+
    list.map(r=>'<p class="'+(['error','fail'].includes(r.status)?'error':'')+'">'+esc(r.label)+' — '+diagnosticStatuses[r.status]+(['ok','fail'].includes(r.status)?' ('+r.count+')':'')+'</p>').join('')+'</details>'
 }).join('')
}
function practiceCatalog(){
 return [
 ['receipt','Приходная накладная'],['stock','Контроль остатков'],['before','Средняя себестоимость'],['service','Товары и услуги'],['dispatch','Приоритеты складов'],
 ...['lots','policy','manualLot','costs','itemCosts'].map(k=>[k,batchProfiles[k][0]]),...Object.entries({...supplyProfiles,...moneyProfiles,...detailProfiles}).map(([k,x])=>[k,x.title])
 ]
}
function practiceMark(k){
 const last=s.course.practiceResults?.[k]
 return last?(last.ok?'✓ Пройдено':'↻ Повторить')+' · v'+last.version+' · '+new Date(last.time).toLocaleDateString('ru'):'Без отчёта'
}
function practiceSummary(){
 const list=practiceCatalog(),results=s.course.practiceResults||{}
 const passed=list.filter(([k])=>results[k]?.ok).length
 const repeat=list.filter(([k])=>results[k]?.ok===false)
 return '<h3>Практика в 1С · '+passed+' из '+list.length+'</h3><p>Учитывается последний загруженный результат каждого примера. Это отдельные механизмы, для зачёта билета потребуется комплексная проверка.</p>'+
 repeat.map(([k,title])=>link('Повторить · '+title,'diagnostics',0,k)).join('')
}
function practiceReading(k){
 const key=practiceAliases[k]||k,code=practiceGuide[key]?.[0]||(['fifo','lifo'].includes(key)?'G14':null)
 if(!code)return ''
 return '<details><summary>Связанный урок '+code+' · '+shortTitle(code)+'</summary><section class="reader">'+library.sources[code].body+'</section></details>'
}
function diagnostics(ticket=0,focus=''){
 const list=practiceCatalog().filter(([k])=>!ticket||practiceGuide[k][1].includes(ticket))
 page('Диагностика 1С',b('‹ Путь обучения','campaign()')+'<div id="practiceSummary">'+practiceSummary()+'</div><h3>Оперативный учёт</h3>'+
 '<label>Практика по теме билета <select onchange="diagnostics(Number(this.value))"><option value="0">Все примеры</option>'+
 Array.from({length:16},(_,i)=>'<option value="'+(i+1)+'"'+(ticket===i+1?' selected':'')+'>Билет № '+(i+1)+'</option>').join('')+'</select></label>'+
 (ticket?'<p>Подобрано примеров — '+list.length+'. Каждый запускается отдельно. Настройки базы могут отличаться от полного условия билета.</p>':'')+
 list.map(([k,title])=>'<details class="brief" id="check-'+k+'"'+(focus===k?' open':'')+'><summary>'+title+' · <span class="practiceMark">'+practiceMark(k)+'</span></summary>'+practiceReading(k)+runPanel(k,k==='receipt'?'A':'O')+'</details>').join('')+'<h3>Бухгалтерский учёт</h3>'+b('Разобрать 16 билетов','ledgerPractice()')+'<h3>Обзор разделов</h3>'+
 '<p>Проверьте учебную базу или движения одного документа. Эта проверка не начисляет опыт и не засчитывает билет.</p>'+
 '<a href="checker/Eydar.epf?v=16" download="Eydar.epf">Скачать обработку «Эйдар»</a> · <a href="checker/Eydar/Forms/Check/Ext/Form/Module.bsl?v=16" download>Код проверки</a>'+
 '<ol><li>В учебной копии откройте Eydar.epf через «Файл → Открыть» в 1С:Предприятии.</li><li>Для обзора оставьте оба поля пустыми. Для проверки документа укажите его полный номер и имя из Конфигуратора, например ПриходнаяНакладная или НачислениеЗарплаты.</li><li>Нажмите «Диагностика разделов» и сохраните JSON. Он содержит имена объектов, статусы и счётчики.</li></ol>'+
 '<label>Загрузить отчёт <input type="file" accept=".json,application/json" onchange="openDiagnostic(this)"></label>'+
 '<section id="diagnostic" aria-live="polite"></section><p>Проверяется наличие объектов и базовые свойства движений. Пустой раздел может быть нормой для каркаса. Суммы начислений, маршруты и поведение интерфейса требуют отдельных сценариев. Отчёт остаётся в браузере до выхода с экрана.</p>')
 if(focus)document.getElementById('check-'+focus)?.scrollIntoView()
}
async function openDiagnostic(input){
 const f=input.files[0],box=document.querySelector('#diagnostic')
 if(!f)return
 input.disabled=true
 try{
  if(f.size>1048576)throw Error('Размер отчёта превышает 1 МБ.')
  box.innerHTML=diagnosticHtml(await f.text())
 }catch(e){box.textContent=e.message}
 finally{input.value='';input.disabled=false}
}

const inspectionScope={
 'ledger-expiry':'План счетов и регистры бухгалтерии. Сроки и суммы списания здесь не проверяются',
 cancel:'Настройки проведения и удаления движений',
 'schema-a1':'Типы номенклатуры и количества в документе и регистре',
 register:'Связь приходной и расходной накладных с регистром',
 'nav-a1':'Наличие подсистем и групп команд',
 'shortcut-a1':'Регистраторы и наличие форм расходной накладной',
 'console-a1':'Наличие встроенной консоли запросов',
 'demo-docs':'Документы Поступление и Продажа, реквизит Склад и табличная часть Строки'
}
function runPanel(task='receipt',section='A'){
 if(section==='B'&&task==='expiry')task='ledger-expiry'
 const {runner,minVersion}=planFor(task,section,'')
 const brief={supply:supplyBrief,batches:batchBrief,stock:operationalBrief,warehouses:operationalBrief,money:moneyBrief,detail:detailBrief,ledger:ledgerBrief,payroll:payrollBrief,process:processBrief,forms:formsBrief}[runner]
 const args="'"+task+"','"+section+"'"
 const last=typeof s!=='undefined'&&s?.course?.lastChecker
 const note=Number.isSafeInteger(last)?(last<minVersion?'Обновите обработку. ':'')+'Последний отчёт · v'+last:'Если версия уже подходит, повторно скачивать обработку не нужно.'
 return '<section class="brief practice"><h3>Практика в Конфигураторе</h3>'+
 (brief?brief(task,runner):runner==='receipt'?'<p>Автотест G06 · Запись, проведение, повторное проведение и отмена накладной на 10 штук по 100. В каркасе используйте СписокНоменклатуры.</p><p><b>Только в отдельной учебной базе.</b> Транзакция отменяется, внешние действия могут сохраниться.</p>':
 '<p>Диагностика · '+(inspectionScope[task]||'Обзор объектов раздела «'+branches[section][0]+'»')+'. Результат справочный. Ответ на задание проверяется отдельно.</p>')+
 '<p>Обновите конфигурацию учебной базы. Требуется Eydar.epf v'+minVersion+' или новее. '+note+'</p>'+
 '<a href="checker/Eydar.epf?v='+checkerVersion+'" download="Eydar.epf">Скачать обработку · v'+checkerVersion+'</a>'+
 b('Скачать задание JSON','downloadRun('+args+')','primary')+
 '<p>В 1С откройте Eydar.epf через «Файл → Открыть». Выберите «Выполнить задание из JSON», укажите eydar-'+task+'-task.json и сохраните результат.</p>'+
 '<label>Загрузить результат · eydar-'+runner+'.json <input type="file" accept=".json,application/json" onchange="uploadRun(this,'+args+')"></label>'+
 '<div class="runResult" aria-live="polite"></div></section>'
}
function downloadRun(task,section){
 const c=s.course
 const token=task==='receipt'?(c.runAttempt??=crypto.randomUUID()):((c.practiceTokens??={})[task]??=crypto.randomUUID())
 save()
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify(planFor(task,section,token))],{type:'application/json'}))
 a.download='eydar-'+task+'-task.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
function inspectionResult(raw,token,task,section){
 const data=readResult(raw,token,task,'inspect')
 if(!Array.isArray(data.checks)||!data.checks.length||data.checks.length>3000||!data.checks.every(r=>r?.section===section&&typeof r.label==='string'&&r.label.length<=300&&Number.isSafeInteger(r.count)&&r.count>=0&&typeof r.status==='string'&&(r.status==='info'||Object.hasOwn(diagnosticStatuses,r.status))))throw Error('Неверные данные раздела. Выполните задание ещё раз.')
 return data.checks.map(r=>'<p>'+esc(r.label)+(r.status==='info'?'':' · '+diagnosticStatuses[r.status]+(r.count?' ('+r.count+')':''))+'</p>').join('')
}
async function uploadRun(input,task,section){
 const f=input.files[0],player=s,box=input.closest('.practice').querySelector('.runResult')
 if(!f)return
 input.disabled=true
 try{
  if(f.size>1048576)throw Error('Размер отчёта больше 1 МБ.')
  const raw=await f.text()
  if(!box.isConnected||s!==player)return
  const data=JSON.parse(raw.replace(/^\uFEFF/,''))
  const token=s.course.practiceTokens?.[task]
  let html
  const {runner}=planFor(task,section,'')
  const verify={supply:supplyResult,batches:batchResult,stock:operationalResult,warehouses:operationalResult,money:moneyResult,detail:detailResult,ledger:ledgerResult,payroll:payrollResult,process:processResult,forms:formsResult}[runner]
  if(verify){
   const rows=verify(raw,token,task)
   rememberPractice(s.course,task,rows.every(r=>r.ok),data.version)
   if(runner==='ledger'){
    revealLedgerReview()
    const status=document.getElementById('ledgerStatus')
    if(status)status.textContent=practiceMark(task)
   }
   if(['payroll','process','forms'].includes(runner))document.getElementById(runner+'Status').textContent=practiceMark(task)
   html=rows.map(({ok,label})=>'<p class="'+(ok?'':'error')+'">'+(ok?'✓ ':'✗ ')+esc(label)+'</p>').join('')
   html+=rows.every(r=>r.ok)?'<b>Контрольный пример пройден.</b>':'<p>Проверьте подготовку базы и решение и повторите тест с тем же заданием.</p>'
  }else if(runner==='inspect'){
   html=inspectionResult(raw,token,task,section)
  }else{
   const {rows,ok,eligible,earned}=task==='receipt'?importRun(player,raw):{rows:verifyRun(raw,token,task)}
   rememberPractice(s.course,task,rows.every(r=>!r.failed.length),data.version)
   save();root.querySelector('header').outerHTML=bar()
   html=rows.map(({action,failed})=>'<p class="'+(failed.length?'error':'')+'">'+(failed.length?'✗ ':'✓ ')+(actionNames[action]||'Подготовка')+(failed.length?' · '+failed.join('. '):'')+'</p>').join('')
   if(ok&&eligible){
    html+='<h3>Этапы 7 и 8 пройдены'+(earned?' · +'+earned+' XP':'')+'</h3>'+b('К Орвену','braceEnd()','primary')
    const next=document.querySelector('#brace-next')
    if(next)next.innerHTML=''
   }else if(ok)html+='<p>Тест пройден вне зачёта. Повторите после этапа 6.</p>'
   else if(rows.some(r=>r.failed.length))html+='<p>После исправления используйте тот же файл задания.</p>'
  }
  const seals=claimSeals(player)
  if(seals.length){
   root.querySelector('header').outerHTML=bar()
   html+='<h3>◉ '+(seals.length>1?'Печати':'Печать')+' 1С · +'+seals.length*rewards.practice+' XP</h3>'+seals.map(x=>{const [n,k]=x.split('-');return b('Билет № '+n+' · '+branches[k][0],'dungeon('+n+')')}).join('')
  }
  s.course.lastChecker=data.version
  save()
  const mark=box.closest('details')?.querySelector('.practiceMark')
  if(mark)mark.textContent=practiceMark(task)
  const summary=document.getElementById('practiceSummary')
  if(summary)summary.innerHTML=practiceSummary()
  box.innerHTML='<b>Отчёт Eydar.epf v'+data.version+'</b>'+html
  box.scrollIntoView({block:'nearest'})
 }catch(e){box.textContent=e instanceof SyntaxError?'Не удалось прочитать файл JSON.':e.message}
 finally{input.value='';input.disabled=false}
}

function operationalBrief(task,runner){
 const service=task==='service'
 const text=runner==='warehouses'
  ?'<h4>O11 · Списание с трёх складов</h4><p>Настройте Склад в шапке обеих накладных, справочник Склады и независимый регистр сведений ПриоритетыСкладов с измерением Склад и ресурсом Приоритет. В ОстаткиНоменклатуры добавьте измерение Склад и ресурс Сумма. Реализуйте проведение по O11.</p>'+stockTable+'<p>Обработка создаст эти остатки и продаст 16 штук по 14 000 ₽ со склада 1. Проверим расход по складам и общий остаток.</p>'
  :'<h4>'+(service?'O01 · Товар и доставка':task==='before'?'G09 · Средняя себестоимость':'G08 · Контроль остатков')+'</h4><p>Реализуйте приход по G06 и расход по '+(task==='before'?'G09':'G08')+'. Проверьте управляемый режим блокировок и регистраторов ОстаткиНоменклатуры.</p>'+
   (service?'<p>В Номенклатуре заполните ВидНоменклатуры или признак Услуга. В расход добавим доставку без запаса. Она не должна попасть в ОстаткиНоменклатуры. Регистр продаж здесь не проверяется.</p>':'')+
   (task==='before'?'<p>Добавьте ресурс Сумма и заполняйте его при приходе. Тест примет 4 шт. по 100 ₽ и 6 по 200 ₽, спишет 4 + 1, изменит расход на 4 + 6 и отменит проведение. Отдельно проверим отказ при попытке списать 11 шт.</p>':
   '<p>Обработка примет 10 штук по 100 ₽. В первой накладной две строки одного товара, 4 и 6. Проверим проведение, перепроведение и отмену. В другой попытке запросим 4 и 7. Нужен отказ с сообщением о недостающей единице по образцу урока.</p>')
 return text+'<p><b>Только в отдельной учебной базе.</b> Тест отменяет транзакцию. Файлы и внешние вызовы не откатываются. Отдельный пример XP не приносит: печать 1С билет получает за все свои примеры.</p>'
}

function batchBrief(task){
 const expenses=['costs','itemCosts'].includes(task)
 const scenario={
  policy:'В первом году продадим 5 штук по FIFO, в следующем ещё 15 по LIFO. Обе записи политики создаются до продаж.',
  manualLot:'В строке СписокНоменклатуры укажите реквизит Партия типа ДокументСсылка.ПриходнаяНакладная. Тест продаст 15 из второй партии. Отдельно запросит 11 из первой. При нехватке выведите сообщение с названием товара и откажите в проведении.',
  costs:'В документе ДополнительныеЗатраты используйте реквизиты Накладная и Сумма. Распределите доставку пропорционально количеству по G28. Сохраните общую сумму после округления.',
  itemCosts:'В документе ДополнительныеЗатраты используйте Накладная и СписокНоменклатуры с полями Номенклатура и Сумма. Все 100 ₽ относятся к первому товару. Второй товар должен сохранить прежнюю себестоимость.'
 }
 return '<h4>'+batchProfiles[task][0]+'</h4><p>'+
 (expenses?'Проведём продажу двух товаров, 10 и 20 штук по 2 000 ₽. Через месяц добавим 100 ₽ затрат. Отразите их в месяце продажи без изменения количества и выручки.':
 'Примем один товар двумя партиями, 10 шт. по 1 000 ₽ и 20 шт. по 1 500 ₽. Цена продажи 2 000 ₽.')+
 '</p><p>'+(scenario[task==='fridges'?'policy':task]||('Продайте 15 шт. по методу '+batchProfiles[task][0]+'. '+(task==='lots'?'Каждый метод проверим отдельно.':'')))+'</p>'+
 '<details><summary>Как подготовить базу</summary><p>'+
 (expenses?'Регистр оборотов с измерениями Накладная и Номенклатура, ресурсами Количество, Себестоимость, СуммаПродажи.':
 'Регистр остатков с измерениями Номенклатура и Партия, ресурсами Количество и Сумма. '+(task==='manualLot'?'':'Независимый годовой регистр УчетнаяПолитикаПредприятия с ресурсом МетодСписанияСебестоимости типа ПеречислениеСсылка.УчетнаяПолитика.'))+
 ' Имена документов и табличных частей возьмите из каркаса. Имя регистра накопления определяется автоматически. При нескольких совпадениях впишите имя в поле «Регистр для v6».</p></details>'+
 '<p><b>Только для отдельной учебной базы.</b> Транзакция будет отменена. Внешние вызовы и файлы сохраняются. Отдельный пример XP не приносит: печать 1С билет получает за все свои примеры.</p>'
}

function supplyBrief(task){
 const x=supplyProfiles[task]
 return '<h4>'+x.title+'</h4><p>'+x.story+'</p>'+(x.reject?'<p>Ожидается отказ. '+x.reject+'. Выведите сообщение о причине с наименованием позиции.</p>':'')+
 '<details><summary>Как подготовить базу</summary><p>'+x.setup+'</p></details><p><b>Работайте в учебной копии.</b> Данные теста откатываются, файлы и внешние вызовы сохраняются. Проверка не начисляет XP.</p>'
}

function moneyBrief(task){
 const x=moneyProfiles[task]
 return '<h4>'+x.title+'</h4><p>'+x.story+'</p><details><summary>Как подготовить базу</summary><p>'+
 (task==='budget'?'':'Используйте документы РасходнаяНакладная и ПриходДенег с полями Контрагент и СуммаПоДокументу. Ресурс регистра остатков Взаиморасчеты — Сумма. ')+x.setup+
 '</p></details><p><b>Работайте в отдельной учебной базе.</b> Обработка отменяет транзакцию. Файлы и внешние вызовы сохраняются. Отдельный пример XP не приносит: печать 1С билет получает за все свои примеры.</p>'
}

function detailBrief(task){
 const x=detailProfiles[task]
 return '<h4>'+x.title+'</h4><p>'+x.story+'</p><p><b>Работайте в отдельной учебной базе.</b> '+x.setup+'</p>'+
 (task==='lock'?'<ol><li>Создайте новый товар и проведите приходную накладную одной строкой на 10 штук.</li><li>Запишите без проведения две расходные накладные с более поздней датой. В каждой оставьте одну строку на 6 штук этого товара.</li><li>Откройте разные накладные в двух сеансах и одновременно нажмите «Провести». Дождитесь ответа обоих сеансов.</li><li>В обработке укажите в поле номера полный номер приходной накладной, включая начальные нули. Запустите проверку.</li></ol><p>Обработка только читает итог. Одновременность попыток и причину отказа можно проверить по журналу регистрации. Документы останутся в учебной базе.</p>':'<p>Обработка сама создаёт пример и отменяет транзакцию. Файлы и внешние вызовы могут сохраниться.</p>')+
 '<p>Самопроверка без зачёта билета и XP.</p>'
}

function revealLedgerReview(){
 const review=document.getElementById('ledgerReview')
 if(!review)return
 review.hidden=false
 document.getElementById('ledgerPrompt').hidden=true
}
function ledgerPractice(n=1){
 const [,title,lessons,task,expected]=ledgerCases[n-1]
 const id='ledger-ticket-'+n
 const select='<label>Бухгалтерский учёт <select onchange="ledgerPractice(Number(this.value))">'+
 ledgerCases.map((x,i)=>'<option value="'+(i+1)+'"'+(n===i+1?' selected':'')+'>№ '+(i+1)+' · '+x[1]+'</option>').join('')+'</select></label>'
 const readings=(n===5?lessons:'B05 '+lessons).split(' ').map(k=>'<details><summary>'+k+' · '+shortTitle(k)+'</summary><section class="reader">'+library.sources[k].body+'</section></details>').join('')
 page('Крепость золотых весов',b('‹ Путь обучения','campaign()')+select+
 '<h3>№ '+n+' · '+title+'</h3><p>Учебный сценарий по своду от 03.11.2021. '+sealNote(n,'B')+'</p>'+
 '<h4>1. Изучите связанные приёмы</h4>'+readings+
 '<h4>2. Подготовьте учебную копию</h4><p>'+(n===5?'':'Реализуйте документ «Операция» для ручных проводок. Учитывайте эти записи при расчёте остатков и оборотов. ')+task+'</p>'+
 '<h4>3. Получите отчёт из 1С</h4>'+'<p id="ledgerStatus">'+practiceMark(id)+'</p>'+runPanel(id,'B')+
 '<h4>4. Сопоставьте проводки и отчёт</h4><p id="ledgerPrompt">Разбор откроется после загрузки отчёта из 1С.</p><details id="ledgerReview" hidden><summary>Что должно получиться</summary><p>'+expected+'</p></details>'+
 (n>1?link('‹ Предыдущий билет','ledgerPractice',n-1):'')+(n<16?link('Следующий билет ›','ledgerPractice',n+1):b('К проверкам в 1С','diagnostics()')))
}

function payrollPractice(n=1){
 const id='payroll-ticket-'+n,room=dungeons[n-1].rooms.R
 page(branches.R[1],b('‹ Путь обучения','campaign()')+'<label>Расчётные задачи <select onchange="payrollPractice(Number(this.value))">'+
 Object.entries(payrollSpecs).map(([k,x])=>'<option value="'+k+'"'+(Number(k)===n?' selected':'')+'>№ '+k+' · '+x.title+'</option>').join('')+'</select></label>'+
 '<h3>№ '+n+' · '+payrollSpecs[n].title+'</h3><p>Учебный сценарий по своду от 03.11.2021. '+sealNote(n,'R')+' Календарь 2019 года, графики заполнит обработка.</p>'+
 '<h4>1. Изучите связанные приёмы</h4>'+room.l.split(' ').map(k=>'<details><summary>'+k+' · '+shortTitle(k)+'</summary><section class="reader">'+library.sources[k].body+'</section></details>').join('')+
 b('Комната расчётов билета № '+n,'dungeonRoom('+n+",'R')")+
 '<h4>2. Получите отчёт из 1С</h4><p id="payrollStatus">'+practiceMark(id)+'</p>'+runPanel(id,'R')+
 (n>1?link('‹ Предыдущий билет','payrollPractice',n-1):'')+(n<16?link('Следующий билет ›','payrollPractice',n+1):b('К проверкам в 1С','diagnostics()')))
}
function payrollBrief(task){
 const spec=payrollProfiles[task].spec
 return '<p>Обработка сама создаст сотрудников, графики и документы. Каждое проверяемое начисление она перепроведёт, отменит и проведёт снова.</p><ol>'+spec.story.map(x=>'<li>'+x+'</li>').join('')+'</ol>'+
 '<details><summary>Как подготовить базу</summary><p>Документ НачислениеЗарплаты, в табличной части Сотрудник, ВидРасчета, ДатаНачала, ДатаОкончания, а для нужных задач Подразделение, график и Размер. Обработка пишет дату окончания без времени, конец дня добавьте при проведении. В регистрах расчёта измерение Сотрудник и ресурс Результат. Регистр сведений ГрафикиРаботы с датой и часами. Виды расчёта должны быть предопределёнными. '+spec.setup+'</p></details>'+
 '<p><b>Запускайте только в отдельной учебной копии.</b> Изменения отменяются вместе с транзакцией, файлы и внешние вызовы могут сохраниться. Проверяются записи регистров. Отчёт билета'+(spec.skip?' и '+spec.skip:'')+' сверьте отдельно.</p>'
}
function formsPractice(n=2){
 const id='forms-ticket-'+n,room=dungeons[n-1].rooms.F,all=Object.keys(formSpecs).map(Number),i=all.indexOf(n)
 page(branches.F[1],b('‹ Путь обучения','campaign()')+'<label>Управляемые формы <select onchange="formsPractice(Number(this.value))">'+
 all.map(k=>'<option value="'+k+'"'+(k===n?' selected':'')+'>№ '+k+' · '+formSpecs[k].title+'</option>').join('')+'</select></label>'+
 '<h3>№ '+n+' · '+formSpecs[n].title+'</h3><p>Учебный сценарий по своду от 03.11.2021. '+sealNote(n,'F')+'</p>'+
 '<h4>1. Изучите связанные приёмы</h4>'+room.l.split(' ').map(k=>'<details><summary>'+k+' · '+shortTitle(k)+'</summary><section class="reader">'+library.sources[k].body+'</section></details>').join('')+
 b('Комната форм билета № '+n,'dungeonRoom('+n+",'F')")+
 '<h4>2. Получите отчёт из 1С</h4><p id="formsStatus">'+practiceMark(id)+'</p>'+runPanel(id,'F')+
 '<h4>3. Проверьте глазами</h4><p>Этого обработка не видит. Откройте базу и убедитесь сами:</p><ul>'+formSpecs[n].eyes.map(x=>'<li>'+x+'</li>').join('')+'</ul>'+
 (i?link('‹ Предыдущий билет','formsPractice',all[i-1]):'')+(i<all.length-1?link('Следующий билет ›','formsPractice',all[i+1]):b('К проверкам в 1С','diagnostics()')))
}
function formsBrief(task){
 const {story,setup,run}=formProfiles[task].spec
 return '<p>Обработка опишет объекты и устройство форм'+(run?' и выполнит пример в базе':'')+'. Оценку поставит игра.</p><ol>'+story.map(x=>'<li>'+x+'</li>').join('')+'</ol>'+
 '<details><summary>Как подготовить базу</summary><p>'+setup+'</p></details>'+
 '<p><b>Запускайте только в отдельной учебной копии.</b> '+(run?'Изменения отменяются вместе с транзакцией, файлы и внешние вызовы могут сохраниться. ':'')+'Формы создаются без показа, но код их события «При создании на сервере» выполнится. В отчёт попадут имена объектов, реквизитов и элементов форм, а значений из вашей базы там не будет.</p>'
}
function processPractice(n=1){
 const id='process-ticket-'+n,room=dungeons[n-1].rooms.P,all=Object.keys(processSpecs).map(Number),i=all.indexOf(n)
 page(branches.P[1],b('‹ Путь обучения','campaign()')+'<label>Бизнес-процессы <select onchange="processPractice(Number(this.value))">'+
 all.map(k=>'<option value="'+k+'"'+(k===n?' selected':'')+'>№ '+k+' · '+processSpecs[k].title+'</option>').join('')+'</select></label>'+
 '<h3>№ '+n+' · '+processSpecs[n].title+'</h3><p>Учебный сценарий по своду от 03.11.2021. '+sealNote(n,'P')+'</p>'+
 '<h4>1. Изучите связанные приёмы</h4>'+room.l.split(' ').map(k=>'<details><summary>'+k+' · '+shortTitle(k)+'</summary><section class="reader">'+library.sources[k].body+'</section></details>').join('')+
 b('Комната процессов билета № '+n,'dungeonRoom('+n+",'P')")+
 '<h4>2. Получите отчёт из 1С</h4><p id="processStatus">'+practiceMark(id)+'</p>'+runPanel(id,'P')+
 (i?link('‹ Предыдущий билет','processPractice',all[i-1]):'')+(i<all.length-1?link('Следующий билет ›','processPractice',all[i+1]):b('К проверкам в 1С','diagnostics()')))
}
function processBrief(task){
 const {spec,staff,runs}=processProfiles[task],n=task.replace('process-ticket-','')
 const who=p=>p.who||(p.all?'все '+({Кладовщик:'кладовщики',Менеджер:'менеджеры'}[p.post]||'сотрудники'):'любой '+(p.post?p.post.toLowerCase():'сотрудник'))+(p.dept?' · '+processDepts[p.dept]:'')
 const point=k=>{const [title,p]=spec.points[k];return '«'+title+'» — '+who(p)}
 const stage=x=>x==='?'?'Условие «Оплата наличными». Да: '+point('cash')+'. Нет: '+point('bank'):Array.isArray(x)?'Одновременно: '+x.map(point).join('; '):point(x)
 return '<p>Постройте карту маршрута:</p><ol>'+spec.route.map(x=>'<li>'+stage(x)+'</li>').join('')+'</ol>'+
 '<p>Обработка запустит процесс и выполнит задачи от имени сотрудников'+(runs.length>1?'. Прогонов два: '+runs.map(r=>r.title.toLowerCase()).join(' и '):'')+'. После каждого шага она запишет, сколько задач открыто и кто их видит.</p>'+
 '<details><summary>Сотрудники билета</summary><table><tr><th>Сотрудник</th><th>Подразделение</th><th>Должность</th></tr>'+staff.map(r=>'<tr>'+r.map(x=>'<td>'+(x||'—')+'</td>').join('')+'</tr>').join('')+'</table></details>'+
 '<details><summary>Как подготовить базу</summary><p>Бизнес-процесс и задача. Если процессов в базе несколько, назовите нужный Билет'+n+'. В РегистрАдресации измерения Исполнитель, Подразделение и Должность. У задачи выберите этот регистр, такие же реквизиты адресации и основной реквизит Исполнитель. В свойстве «Текущий исполнитель» укажите параметр сеанса. Должности — предопределённые элементы: Менеджер, Кладовщик, Бухгалтер, Кассир. '+(n==='15'?'Способ оплаты хранит реквизит процесса ОплатаНаличными типа Булево. ':'')+'Измерения и должности, которые билету не нужны, можно не создавать.</p>'+
 '<p>Регистр адресации обработка очистит и заполнит сама, после проверки прежние записи вернутся. Групповая точка отбирает записи только по заполненным полям. Две записи одного человека дадут ему две задачи.</p></details>'+
 '<p><b>Запускайте только в отдельной учебной копии.</b> Изменения отменяются вместе с транзакцией, файлы и внешние вызовы могут сохраниться. Форму с картой маршрута и список задач на начальной странице сверьте отдельно.</p>'
}
function ledgerBrief(task){
 if(ledgerProfiles[task]?.batches)return ledgerBatchBrief(task)
 if(ledgerProfiles[task]?.spec)return ledgerSpecBrief(ledgerProfiles[task].spec)
 if(task!=='ledger-ticket-1'){
  const adjusted=task==='ledger-ticket-8'
  return '<p>Обработка создаст товар и два разных инвентарных номера. '+
  (adjusted?'Обе единицы стоят по 50 000 ₽. Обработка запишет дополнительную проводку на 2 000 ₽ по второму номеру с новым регистратором Операция. Количество останется прежним.':'Закупочные цены — 50 000 и 52 000 ₽.')+
  ' Сначала продадим первый экземпляр за 70 000 ₽ и перепроведём накладную. Затем продадим второй за '+(adjusted?'75 990':'75 890')+' ₽, отменим вторую продажу и снова попробуем продать первый номер.</p>'+
  '<details><summary>Как подготовить базу по B07</summary><p>План счетов и регистр бухгалтерии с корреспонденцией — Управленческий. Счета Товары, Поставщики, Покупатели, ПрибылиУбытки. Ресурсы Количество и Сумма. ВидыСубконто — Номенклатура и ИнвентарныеНомера. В обеих накладных добавьте в СписокНоменклатуры реквизит ИнвентарныйНомер типа СправочникСсылка.ИнвентарныеНомера. Поля Цена и Количество можно убрать. При отказе сообщите название товара и причину нехватки.</p></details>'+
  '<p><b>Запускайте только в учебной копии.</b> Изменения в транзакции отменяются. Внешние вызовы и файлы могут сохраниться. Проверяем учёт товаров. Отчёт о продажах'+(adjusted?', свойства сотрудника и интерфейс ручных операций':'')+' проверьте отдельно.</p>'
 }
 return '<p>Реализуйте проведение обеих накладных по B09. Вводить пачки вручную не нужно. Обработка создаёт новый товар, заполняет приход в обратном порядке сроков и продаёт по одной пачке за 110 ₽. Затем отменяет вторую продажу и пробует продать сразу две.</p>'+
 '<details><summary>Какие объекты использует проверка</summary><p>План счетов и регистр бухгалтерии с корреспонденцией — Управленческий. Счета Товары, Поставщики, Покупатели, ПрибылиУбытки. Ресурсы Сумма и Количество. ПВХ ВидыСубконто с элементами Номенклатура и СрокиГодности. В СписокНоменклатуры приходной накладной добавьте СрокГодности типа Дата. Для отказа укажите товар и причину нехватки в сообщении.</p></details>'+
 '<p><b>Только для отдельной учебной базы.</b> Обработка отменяет транзакцию. Файлы и обращения к внешним системам могут сохраниться. Проверяются проводки и остатки. Отчёт B10 и ручные операции сверяйте отдельно.</p>'
}

function ledgerSpecBrief(spec){
 return '<p>Обработка сама создаст данные и проведёт документы. Каждый документ она перепроведёт, отменит и проведёт снова.</p><ol>'+spec.story.map(x=>'<li>'+x+'</li>').join('')+'</ol>'+
 '<details><summary>Как подготовить базу</summary><p>План счетов и регистр бухгалтерии с корреспонденцией — Управленческий. Счета из каркаса, ресурсы Сумма и Количество, документ Операция. '+spec.setup+' При отказе выведите сообщение о причине. Если не хватает товара, укажите его название.</p></details>'+
 '<p><b>Запускайте только в отдельной учебной копии.</b> Изменения отменяются вместе с транзакцией, файлы и внешние вызовы могут сохраниться. Проверяются проводки. Отчёт билета сверьте отдельно.</p>'
}
function ledgerBatchBrief(task){
 const spoil=task==='ledger-ticket-16'
 const setup=spoil?'На счёте Товары задайте субконто Номенклатура, Партии и СостоянияТоваров. Перечисление СостоянияТоваров должно включать значения Неиспорченный и Испорченный. Документ Операция должен быть регистратором. Обработка сама запишет перенос между состояниями по дебету и кредиту счёта Товары.':
 'На счёте Товары задайте субконто Номенклатура, Склады и Партии. Склад имеет тип СправочникСсылка.Склады. У прихода он в строке СписокНоменклатуры, у расхода в шапке.'
 return '<p>Проверьте проведение по двум годовым политикам. В каждом примере обработка создаст новый товар и две партии. В первой 10 шт. по 1 000 ₽, во второй 20 шт. по 1 500 ₽.</p><ol><li>'+
 (spoil?'Четыре единицы из первой партии перейдут в состояние «Испорченный». Для продажи доступны только годные.':'На выбранный склад поступят 6 шт. из первой партии и вся вторая партия. Остальные 4 шт. останутся на другом складе. '+(task==='ledger-ticket-6'?'Контролируйте количество по складу и выбирайте партии по всей компании.':'И количество, и стоимость определяйте по партиям выбранного склада.'))+
 '</li><li>Продайте 15 шт. по 2 000 ₽. Обработка перепроведёт продажу, отменит её и проведёт снова.</li><li>Следующий покупатель попросит 12 шт. При нехватке откажите и сообщите наименование товара и причину.</li></ol>'+
 '<details><summary>Как подготовить базу</summary><p>План счетов и регистр бухгалтерии с корреспонденцией — Управленческий. Нужны счета Товары, Поставщики, Покупатели, ПрибылиУбытки, ресурсы Количество и Сумма, ПВХ ВидыСубконто. Партия — ссылка на приходную накладную. '+setup+
 '</p><p>В независимом годовом регистре УчетнаяПолитикаПредприятия нужен ресурс МетодСписанияСебестоимости типа ПеречислениеСсылка.УчетнаяПолитика со значениями ФИФО и ЛИФО. Метод выбирается на дату накладной.</p></details>'+
 '<p><b>Используйте только отдельную учебную копию.</b> Обработка временно меняет политику двух прошлых лет. Транзакции отменяются, файлы и внешние вызовы могут сохраниться. Проверяются проводки и остатки. Отчёт и дополнительные требования билета сверяйте отдельно.</p>'
}
