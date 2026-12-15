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
 ['lumi',2,'Я принёс страницы Архива. Открой учебную копию каркасной конфигурации в Конфигураторе. Сверяй свои действия с рисунками, а я сохраню наши отметки.','Принять поручение']
 ][n]
 page('Наруч ученика',`<img class="panorama" src="art/${img}.jpg" alt=""><h3>${people[npc]} · Великий архив</h3><p>${line}</p>`+b(next,n===2?'acceptBrace()':'braceIntro('+(n+1)+')','primary')+link('К разделу','branch','A')+(s.course.braceStarted?b('В журнал','braceBook()'):''))
}
function acceptBrace(){s.course.braceStarted=true;save();braceBook()}
function braceBook(){
 const count=braceProgress(),next=braceCore.findIndex(x=>!completedBrace(s,x))
 const rows=bracerScenes.map((x,i)=>{
  const cleared=completedBrace(s,x),locked=i<8&&next>=0&&i>next&&!cleared
  return b((cleared?'✓ ':locked?'◇ ':'◆ ')+x.title+' · '+x.source,locked?'':'braceStep('+i+')','row '+(next===i?'primary':'paper'))
 })
 page('Наруч ученика',`<small>ОБЩИЕ МЕХАНИЗМЫ　 /　 A1</small><h3>${count} из 8 · ${count===8?'Поставка найдена':'Найти след поставки'}</h3><progress max="8" value="${count}"></progress>
 <p>Работайте в учебной копии каркасной конфигурации из курса. Игра проверяет введённые ответы. Действия в 1С вы сверяете самостоятельно.</p>
 <details><summary>Исходное условие · G06</summary>${esc(originalReceipt())}</details>
 ${count===8?b('Финал · Руна прихода','braceEnd()','primary'):''}${rows.slice(0,8).join('')}
 <h3>Побочные поручения</h3>${rows.slice(8).join('')}
 <details><summary>Все семь уроков курса</summary>${levels.A1.sources.map(k=>link(k+' · '+esc(library.sources[k].title.split(': ').pop()),'lesson','A1',k)).join('')}</details>`+b('Повторить вступление','braceIntro(0)')+link('К разделу','branch','A'))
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
 const x=bracerScenes[i],t=braceTrial(x),a=t[4],c=s.course
 const passed=c.done.includes(x.test),attempted=passed||c.history.some(h=>h.id===x.test)
 const fields=typeof a==='object'?Object.keys(a):['Ответ']
 const key=x.test
 const fig=x.figure.map(n=>illustration(x.source,n)).join('')+(i===2?illustration('G06',5)+illustration('G06',6):'')
 const code=i===3?'<pre>'+esc(library.sources.G06.body.match(/Процедура ОбработкаПроведения[\s\S]*?КонецПроцедуры/)[0])+'</pre>':''
 const draft=c.braceDraft?.[key]||[]
 const checks=x.checks.map((text,j)=>`<label><input type="checkbox" ${c.braceChecks?.includes(key+'-'+j)?'checked':''} onchange="braceTick(${i},${j},this.checked)"> ${text}</label>`).join('')
 const sample=i===6?illustration('G06',8):i===4?illustration('G03',1)+illustration('G03',2):''
 page(x.title,b('‹ Наруч ученика','braceBook()')+`<small>${i<8?'Этап '+(i+1)+' / 8':'Побочное поручение'} · ${x.source}</small>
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
 page('Руна прихода','<img class="panorama" src="art/eyren.jpg" alt="Эйрен с наручем">'+face(1)+'<h3>Орвен</h3><p>Вот она, пропавшая строка. Десять единиц. Теперь ты умеешь читать след документа. Береги наруч, Эйрен. На следующей странице книги проступил знак расхода.</p><h3>◆ Наруч ученика · Руна прихода</h3><p>'+(first?'+'+rewards.practice+' XP · +'+Math.ceil(rewards.practice/5)+' эйдаров':'Награда получена')+' · Практика подтверждена самостоятельно.</p>'+link('A2 · Две печати склада','level','A2')+b('Журнал A1','braceBook()'))
}
