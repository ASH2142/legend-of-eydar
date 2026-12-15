const link=(text,fn,...args)=>b(text,fn+'('+args.map(v=>typeof v==='string'?"'"+v+"'":v).join(',')+')')
const done=t=>s?.course.done.includes(t[0])
const setFor=k=>Object.keys(levels).filter(l=>l.startsWith(k))
const meter=list=>'<progress max="'+list.length+'" value="'+list.filter(done).length+'"></progress>'
function campaign(){
 if(!s){s=fresh();save()}
 active=true
 music.scene(0)
 const c=s.course,last=c.last
 page('Разделы курса',`<p>Прочитано ${c.read.length} из 119 уроков · 24 уровня · ${c.done.length} из ${Object.values(trials).flat().length} заданий решено</p>
 <p>Выберите раздел и уровень. Читайте уроки по порядку и отмечайте их в конце страницы. После последнего откроется практика.</p>
 ${levels[last]?b((unread(last).length?'Продолжить чтение · ':'К практике · ')+levels[last].title,"resumeLevel('"+last+"')",'primary'):b('Начать с первого уровня · Наруч ученика',"level('A1')",'primary')}
 <section class="branches">${Object.entries(branches).map(([k,[name,zone,npc]])=>{
 const parts=setFor(k),list=parts.flatMap(l=>trials[l])
 return `<button onclick="branch('${k}')">${face(npc)}<b>${name}</b><small>${zone}</small><small>${parts.length} ур. · ${list.filter(done).length}/${list.length} заданий</small>${meter(list)}</button>`
 }).join('')}</section><p>Опыт начисляется за решение заданий. Чтение сохраняется отдельно.</p>`+b('Карта мира','world()'))
}
function branch(k){
 const [name,zone,npc,song]=branches[k]
 music.scene(song)
 page(name,face(npc)+'<h3>'+zone+'</h3><p>'+people[npc]+'</p>'+b('Все разделы','campaign()')+'<section style="clear:both">'+setFor(k).map(l=>{
 const total=levels[l].sources.length,left=unread(l).length
 const state=left?'Уроки · '+(total-left)+'/'+total:'Практика · '+trials[l].filter(done).length+'/'+trials[l].length
 return b(l+' · '+levels[l].title+'　'+state,"level('"+l+"')",'row')
 }).join('')+'</section>')
}
function resumeLevel(l){
 const key=unread(l)[0]
 if(!key||l==='A1'&&!s.course.braceStarted)return level(l)
 music.scene(l==='A3'?5:branches[l[0]][3])
 lesson(l,key)
}
function lessonList(l){
 const keys=levels[l].sources,first=unread(l)[0]
 return keys.map((key,i)=>{
  const raw=library.sources[key].title,title=raw.split(': ').slice(1).join(': ')||raw
  const label=(key===first?'Читать → ':s.course.read.includes(key)?'✓ ':'')+(i+1)+'. '+esc(title)
  return b(label,"lesson('"+l+"','"+key+"')",key===first?'row primary':'row paper')
 }).join('')
}
function study(l){
 const total=levels[l].sources.length,count=total-unread(l).length
 page(levels[l].title,link('‹ '+branches[l[0]][0],'branch',l[0])+
  '<h3>1. Уроки · '+count+' из '+total+'</h3><progress max="'+total+'" value="'+count+'"></progress>'+
  '<p>В конце каждого урока нажмите «Прочитано». Если прервётесь, продолжим с первого непрочитанного урока.</p>'+
  lessonList(l)+'<h3>2. Практика</h3><p>Задания откроются, когда вы отметите все уроки уровня.</p>')
}
function review(l){
 return '<details><summary>✓ Все уроки прочитаны · Повторить материал</summary>'+lessonList(l)+'</details>'
}
function level(l){
 if(l==="A1")return enterBrace()
 s.course.last=l;save()
 const {title,sources}=levels[l],list=trials[l],k=l[0]
 music.scene(l==='A3'?5:branches[k][3])
 if(unread(l).length)return study(l)
 const next=setFor(k)[setFor(k).indexOf(l)+1]
 page(title,link('‹ '+branches[k][0],'branch',k)+(l==='O1'?'<section class="talk">'+face(0)+'<div><b>Мира</b><p>Помоги разобрать три дела гильдии. Сначала отделим доставку от товара. Затем соберём заказ с трёх складов и проверим движения. Напоследок сверим отдельный отчёт за октябрь.</p></div></section>':'')+'<h3>2. Практика · '+list.filter(done).length+'/'+list.length+'</h3>'+meter(list)+list.map(([id,key,,q],i)=>{
 const failed=s.course.history.filter(a=>a.id===id&&!a.ok).length
 return b((done(list[i])?'✓ ':'◆ ')+(i+1)+' · '+caseBook[id][0]+(failed>=2?'　↻ Повторить':''),"exercise('"+l+"',"+i+")",'row')
 }).join('')+(list.every(done)?'<h3>Испытания пройдены</h3>'+(l==='O1'?'<p>Мира · Все 16 холодильников отгружены. На третьем складе осталось пять, а себестоимость отгрузки составила 166 500 ₽. Можно закрывать накладную!</p>':'')+(next?link('Дальше · '+levels[next].title,'level',next):b('Выбрать раздел','campaign()')):'')+review(l))
}
function lesson(l,key,returnTo){
 const keys=levels[l].sources,idx=keys.indexOf(key),src=library.sources[key]
 const back=returnTo!==undefined?link('‹ К этапу · '+bracerScenes[returnTo].title,'braceStep',returnTo):link('‹ '+levels[l].title,'level',l)
 const next=unread(l).find(k=>k!==key)
 const label=(s.course.read.includes(key)?'✓ ':'Прочитано · ')+(returnTo!==undefined?'Вернуться к этапу':next?'Следующий урок →':'К практике →')
 page('Урок '+(idx+1)+' из '+keys.length,back+'<h3>'+esc(src.title)+'</h3><section class="reader">'+src.body+'</section>'+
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
 if(unread(l).length)return level(l)
 const [id,key,,q,a]=trials[l][i]
 const [title,line,context,hint]=caseBook[id]
 const npc=branches[l[0]][2]
 sequenceChoice=[];assisted=false
 const seq=Array.isArray(a),grid=!seq&&typeof a==='object'
 const fields=seq?'<p>Нажимайте на действия в порядке выполнения. Чтобы исправить порядок, вернитесь на шаг назад.</p><div id="steps"></div>':grid?Object.keys(a).map((name,n)=>caseField(id,name,n,a[name])).join(''):caseField(id,typeof a==='number'?'Ответ числом':'Ответ',0,a)
 page(title,link('‹ '+levels[l].title,'level',l)+`<small>Задание ${i+1} из ${trials[l].length}</small>
 <section class="talk">${face(npc)}<div><b>${people[npc]}</b><p>${line}</p></div></section>
 <div class="brief">${context}</div>
 <h3>${prompts[id]||q}</h3>
 <form onsubmit="grade(event,'${l}',${i})">
 ${fields}
 <button class="primary" id="check">Проверить</button>
 <div id="feedback" aria-live="polite"></div></form>
 <details ontoggle="if(this.open)assisted=true"><summary>Подсказка Люми</summary><p>${hint}</p></details>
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
 if(unread(l).length)return level(l)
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
 feedback.innerHTML='<h3>Верно'+(first?' · +'+rewards.basic+' XP':' · повторение')+'</h3><p>'+t[5]+'</p>'+evidence(t[0])+(trials[l][i+1]?link('Дальше · '+caseBook[trials[l][i+1][0]][0],'exercise',l,i+1):link('Итоги уровня','level',l))
}
function courseStats(){
 const c=s.course,all=Object.values(trials).flat()
 return '<h3>Курс · '+c.done.length+'/'+all.length+' заданий</h3>'+meter(all)+'<p>Прочитано '+c.read.length+'/119 · Попыток '+c.history.length+' · Ошибок '+c.history.filter(x=>!x.ok).length+'</p>'+b('Разделы курса','campaign()')+'<details><summary>История курса</summary>'+c.history.slice().reverse().map(x=>{
 const t=all.find(t=>t[0]===x.id)
 return t?'<p>'+t[1]+' · '+(caseBook[t[0]]?.[0]||t[3])+(x.ok?' ✓':' ×')+(x.help?' · с разбором':'')+'</p>':''
 }).join('')+'</details><h3>Демолавка</h3>'
}
