const braceTrial=x=>trials.A1.find(t=>t[0]===x.test)
const braceProgress=()=>braceCore.filter(x=>completedBrace(s,x)).length
function enterBrace(){
 s.course.last='A1';save();music.scene(1)
 if(s.course.braceStarted)return braceBook()
 braceIntro(0)
}
function braceIntro(n){
 const [img,npc,line,next]=[
 ['orven',1,'Эйрен, подойди к окну. Видишь обоз у ворот? Товар приняли, накладную записали. Только в книге остатков от этой поставки нет ни следа.','А при чём тут мой наруч?'],
 ['eyren',1,'Наруч ученика помнит каждое движение товара. Когда проведёшь накладную и найдёшь её след в регистре, на бронзе проступит первая руна.','Люми, с чего начнём?'],
 ['lumi',2,'Я принёс страницы Архива. Сначала прочитай семь уроков. Потом откроем учебную базу в Конфигураторе и проследим путь поставки.','К урокам']
 ][n]
 page('Наруч ученика',`<img class="panorama" src="art/${img}.jpg" alt=""><h3>${people[npc]} · Великий архив</h3><p>${line}</p>`+b(next,n===2?'acceptBrace()':'braceIntro('+(n+1)+')','primary')+link('К разделу','branch','A')+(s.course.braceStarted?b('В журнал','braceBook()'):''))
}
function acceptBrace(){s.course.braceStarted=true;save();resumeLevel('A1')}
function braceBook(){
 if(unread('A1').length)return study('A1')
 const count=braceProgress(),next=braceCore.findIndex(x=>!completedBrace(s,x))
 const rows=bracerScenes.map((x,i)=>{
  const cleared=completedBrace(s,x),locked=i<8&&next>=0&&i>next&&!cleared
  return b((cleared?'✓ ':locked?'◇ ':'◆ ')+x.title+' · '+x.source,locked?'':'braceStep('+i+')','row '+(next===i?'primary':'paper'))
 })
 page('Наруч ученика',`<small>ОБЩИЕ МЕХАНИЗМЫ　 /　 A1</small><h3>2. Практика · ${count} из 8 · ${count===8?'Поставка найдена':'Найти след поставки'}</h3><progress max="8" value="${count}"></progress>
 ${s.course.braceAward?onward('A1'):''}
 <p>Работайте в учебной копии каркасной конфигурации из курса. На этапах 7 и 8 запустите автотест в 1С и загрузите один отчёт для обоих этапов.</p>
 <details><summary>Исходное условие · G06</summary>${esc(originalReceipt())}</details>
 ${count===8?b('Финал · Руна прихода','braceEnd()','primary'):''}${rows.slice(0,8).join('')}
 <h3>Побочные поручения</h3>${rows.slice(8).join('')}
 ${review('A1')}`+b('Повторить вступление','braceIntro(0)')+link('К разделу','branch','A'))
}
function originalReceipt(){
 const box=document.createElement('div')
 box.innerHTML=library.sources.G06.body
 return box.textContent.split('Постановка задачи:')[1].split('Для решения поставленной задачи')[0].trim()
}
function illustration(k,n){
 const url='lessons/'+k+'-img_'+(n+2)+'.png'
 return `<figure><a href="${url}" target="_blank" rel="noopener"><img src="${url}" loading="lazy" alt="${k} · рисунок ${n}"></a><figcaption>${k} · рисунок ${n} · открыть крупнее</figcaption></figure>`
}
function braceStep(i){
 if(unread('A1').length)return enterBrace()
 if(i===6||i===7)return receiptScreen(i)
 const x=bracerScenes[i],t=braceTrial(x),a=t[4],c=s.course
 const passed=c.done.includes(x.test),attempted=passed||c.history.some(h=>h.id===x.test)
 const fields=typeof a==='object'?Object.keys(a):['Ответ']
 const key=x.test
 const fig=x.figure.map(n=>illustration(x.source,n)).join('')+(i===2?illustration('G06',5)+illustration('G06',6):'')
 const code=i===3?'<pre>'+esc(library.sources.G06.body.match(/Процедура ОбработкаПроведения[\s\S]*?КонецПроцедуры/)[0])+'</pre>':''
 const draft=c.braceDraft?.[key]||[]
 const checks=x.checks.map((text,j)=>`<label><input type="checkbox" ${c.braceChecks?.includes(key+'-'+j)?'checked':''} onchange="braceTick(${i},${j},this.checked)"> ${text}</label>`).join('')
 const sample=i===6?illustration('G06',8):i===4?illustration('G03',1)+illustration('G03',2):''
 page(x.title,(i<8?trail('A1',levels.A1.sources.length+i+1):'')+b('‹ Наруч ученика','braceBook()')+`<small>${i<8?'Этап '+(i+1)+' / 8':'Побочное поручение'} · ${x.source}</small>
 <section class="talk">${face(x.speaker)}<div><b>${people[x.speaker]}</b><p>${x.line}</p></div></section>
 <h3>${i===4?'Шкала времени':i===6||i===7?'1С:Предприятие':'Практика в Конфигураторе'}</h3><p>${x.work}</p>
 ${sample?'<div class="reader">'+sample+'</div>':''}
 <details ontoggle="if(this.open)braceHelp(${i})"><summary>Подсказка Люми</summary>${x.hint}</details>
 ${[x.source,x.extra].filter(Boolean).map(k=>b('Открыть '+k,"braceHelp("+i+");lesson('A1','"+k+"',"+i+")")).join('')}
 <h3>Сверка с курсом</h3><p>${t[3]}</p>
 <form onsubmit="braceGrade(event,${i})" oninput="braceDraft(this,${i})">
 ${fields.map((f,j)=>{
 const opts=braceOptions[key]?.[j],v=draft[j]||''
 const input=opts?'<select required name="field"><option value="">Выберите вариант</option>'+opts.map(o=>'<option '+(norm(v)===norm(o)?'selected':'')+'>'+o+'</option>').join('')+'</select>':'<input required name="field" inputmode="numeric" placeholder="Число" value="'+esc(v).replaceAll('"','&quot;')+'">'
 return '<label class="cell">'+f+input+'</label>'
 }).join('')}
 <button class="primary">Проверить ответ</button></form>
 <div id="brace-result" aria-live="polite">${passed?'Ответ уже зачтён.':''}</div>
 <details id="brace-solution" class="reader" ${attempted?'':'hidden'} ontoggle="if(this.open)braceHelp(${i})"><summary>Решение курса · ${x.source}</summary><p>${x.solution}</p>${fig}${code}</details>
 ${checks?'<h3>Самопроверка в 1С</h3>'+checks:''}
 <section id="brace-next"></section>`)
 braceNext(i)
}
function braceDraft(form,i){
 const drafts=s.course.braceDraft??={}
 drafts[bracerScenes[i].test]=Array.from(form.querySelectorAll('[name=field]'),el=>el.value.slice(0,500))
 save()
}
function braceHelp(i){
 const h=s.course.braceHelp??=[],id=bracerScenes[i].test
 if(!h.includes(id)){h.push(id);save()}
}
function braceTick(i,j,checked){
 const marks=new Set(s.course.braceChecks),id=bracerScenes[i].test+'-'+j
 if(checked)marks.add(id);else marks.delete(id)
 s.course.braceChecks=[...marks];save();braceNext(i)
}
function braceNext(i){
 const x=bracerScenes[i],ready=completedBrace(s,x)
 document.querySelector('#brace-next').innerHTML=ready?'<p>✓ Этап пройден</p>'+b(i===7?'Вернуться к Орвену':i>=8?'К журналу':'Дальше · '+bracerScenes[i+1].title,i===7?'braceEnd()':i>=8?'braceBook()':'braceStep('+(i+1)+')','primary'):'<p>'+(done(braceTrial(x))?'Осталось сверить действия в 1С.':'Для перехода проверьте ответ'+(x.checks.length?' и подтвердите действия в 1С':'')+'.')+'</p>'
}
function braceGrade(e,i){
 e.preventDefault()
 if(i===6||i===7)return
 const x=bracerScenes[i],t=braceTrial(x),a=t[4]
 braceDraft(e.target,i)
 const v=s.course.braceDraft[x.test],grid=typeof a==='object'
 if(v.some(f=>!f.trim()))return
 const {ok,first}=record(s,t,grid?v:v[0],!!s.course.braceHelp?.includes(x.test))
 save()
 root.querySelector('header').outerHTML=bar()
 document.querySelector('#brace-solution').hidden=false
 const missed=grid?Object.keys(a).filter((k,j)=>!correct(a[k],v[j])):[]
 document.querySelector('#brace-result').innerHTML=ok?'<h3>Верно'+(first?' · +'+rewards.basic+' XP':'')+'</h3><p>'+x.solution+'</p>':'<p class="error">Люми · '+(missed.length?'Проверь поля «'+missed.join('», «')+'». ':'')+x.hint+' Разбор доступен ниже.</p>'
 braceNext(i)
}
function braceEnd(){
 if(braceProgress()!==8)return braceBook()
 const first=awardBrace(s);save()
 page('Руна прихода','<img class="panorama" src="art/eyren.jpg" alt="Эйрен с наручем">'+face(1)+'<h3>Орвен</h3><p>Вот она, пропавшая строка. Десять единиц. Теперь ты умеешь читать след документа. Береги наруч, Эйрен. На следующей странице книги проступил знак расхода.</p><h3>◆ Наруч ученика · Руна прихода</h3><p>'+(first?'+'+rewards.practice+' XP · +'+Math.ceil(rewards.practice/5)+' эйдаров':'Награда получена')+' · Поставка найдена.</p>'+onward('A1')+b('Журнал A1','braceBook()'))
}

function receiptScreen(i){
 const x=braceCore[i],posted=i===7,cleared=completedBrace(s,x)
 page(x.title,trail('A1',levels.A1.sources.length+i+1)+b('‹ Наруч ученика','braceBook()')+
  '<section class="talk">'+face(x.speaker)+'<div><b>'+people[x.speaker]+'</b><p>'+
  'Проверим, как меняется книга после каждой записи. Один автотест проверит оба этапа.'+'</p></div></section>'+
  runPanel()+'<details><summary>Проверить свою накладную по этапам</summary><h3>Практика в 1С · '+(posted?'Проведение':'Черновик')+'</h3>'+
  '<p>Работайте в учебной базе на каркасе 8.3.25.1445. Проверяющая обработка собрана в 1С 8.5.1.1302. Используйте её только в учебной копии.</p>'+
  '<a href="checker/Eydar.epf?v=3" download="Eydar.epf">Скачать обработку «Эйдар» (.epf)</a> · <a href="checker/Eydar/Forms/Check/Ext/Form/Module.bsl?v=3" download>Код проверки</a>'+
  '<ol><li>'+(posted?'Проведите накладную с предыдущего этапа.':'В режиме «1С:Предприятие» создайте приходную накладную. Одна строка Big (капилярная), 10 штук по 100, сумма 1 000. Нажмите «Записать».')+'</li>'+
  '<li>В 1С выберите «Файл → Открыть», откройте Eydar.epf и укажите номер накладной со всеми нулями.</li>'+
  '<li>Нажмите «Проверить и сохранить JSON». Загрузите полученный файл ниже. Он содержит только идентификатор документа, этап, версию и результаты проверок.</li></ol>'+
  '<label>Отчёт 1С · eydar-'+(posted?'posted':'saved')+'.json <input type="file" accept=".json,application/json" onchange="loadReceipt(this,'+i+')"></label>'+
  '<div id="report" aria-live="polite"></div>'+
  (cleared&&!s.course.history.some(h=>h.id===x.test&&h.external&&h.ok)?'<p>Сохранён зачёт из предыдущей версии.</p>':'')+
  '<details><summary>Пример из урока G06</summary>'+illustration('G06',posted?9:8)+'</details></details><section id="brace-next"></section>')
 receiptNext(i)
}
function receiptNext(i){
 document.querySelector('#brace-next').innerHTML=completedBrace(s,braceCore[i])?
 '<p>✓ Этап зачтён</p>'+b(i===6?'К проведению →':'Вернуться к Орвену',i===6?'braceStep(7)':'braceEnd()','primary'):''
}
async function loadReceipt(input,i){
 const file=input.files[0],player=s,box=document.querySelector('#report')
 if(!file)return
 try{
  if(file.size>16384)throw Error('Выберите небольшой JSON из обработки, до 16 КБ.')
  input.disabled=true
  const raw=await file.text()
  if(!box.isConnected||s!==player)return
  const r=acceptReceipt(player,i,raw)
  save();root.querySelector('header').outerHTML=bar()
  box.innerHTML='<h3>Пройдено '+(r.keys.length-r.failed.length)+' из '+r.keys.length+(r.first?' · +'+rewards.basic+' XP':'')+'</h3>'+
   r.keys.map(k=>'<p class="'+(r.failed.includes(k)?'error">✗ ':'">✓ ')+(k==='records'&&i===7?'Одно движение по этой накладной':receiptChecks[k])+'</p>').join('')+
   (r.failed.length?'<p>Исправьте отмеченные пункты в 1С и выгрузите новый файл.</p>':'')
  receiptNext(i)
 }catch(e){box.textContent=e.message}
 finally{input.value='';input.disabled=false}
}

function runPanel(){
 return '<section class="brief"><h3>Автотест · Приходная накладная</h3>'+
 '<p>Реализуйте проведение по G06 в Конфигураторе и обновите конфигурацию базы. В каркасе табличная часть называется СписокНоменклатуры.</p>'+
 '<p>Обработка создаст товар и накладную на 10 штук по 100, запишет документ, проведёт дважды и отменит проведение. Проверим, не задвоились ли движения. Повторное проведение и отмена — дополнительные проверки игры.</p>'+
 '<p><b>Только для изолированной учебной копии.</b> Транзакция отменяется. Отключите обмены и внешние вызовы в учебной базе, их последствия могут сохраниться.</p>'+
 '<p><a download="Eydar.epf" href="checker/Eydar.epf?v=3">1. Скачать Eydar.epf · версия 3</a></p>'+
 b('2. Скачать задание JSON','downloadRun()','primary')+
 '<p>3. В режиме «1С:Предприятие» откройте Eydar.epf. Нажмите «Выполнить задание из JSON», выберите eydar-task.json и сохраните результат.</p>'+
 '<label>4. Загрузить eydar-receipt.json <input type="file" accept=".json,application/json" onchange="uploadRun(this)"></label>'+
 '<div id="runResult" aria-live="polite"></div></section>'
}
function downloadRun(){
 s.course.runAttempt??=crypto.randomUUID()
 save()
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify(receiptPlan(s.course.runAttempt))],{type:'application/json'}))
 a.download='eydar-task.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
async function uploadRun(input){
 const f=input.files[0],player=s,box=document.querySelector('#runResult')
 if(!f)return
 input.disabled=true
 try{
  if(f.size>65536)throw Error('Размер отчёта больше 64 КБ.')
  const raw=await f.text()
  if(!box.isConnected||s!==player)return
  const {rows,ok,eligible,earned}=importRun(player,raw)
  save();root.querySelector('header').outerHTML=bar()
  box.innerHTML=rows.map(({action,failed})=>'<p class="'+(failed.length?'error':'')+'">'+(failed.length?'✗ ':'✓ ')+(actionNames[action]||'Подготовка')+(failed.length?' · '+failed.join('. '):'')+'</p>').join('')+
   (ok?(eligible?'<h3>Этапы 7 и 8 пройдены'+(earned?' · +'+earned+' XP':'')+'</h3>'+b('К Орвену','braceEnd()','primary'):'<p>Проверка пройдена. Для зачёта сначала завершите уроки и этапы 1–6, затем повторите тест.</p>'):'<p>После исправления используйте тот же файл задания.</p>')
  if(ok&&eligible&&document.querySelector('#brace-next'))document.querySelector('#brace-next').innerHTML=''
  box.scrollIntoView({block:'nearest'})
 }catch(e){box.textContent=e.message}
 finally{input.disabled=false;input.value=''}
}
