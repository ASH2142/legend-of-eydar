// Финал пути: случайный билет, четыре раздела подряд, результат только в конце.
// Порог 75% в каждом разделе придуман для игры, официального регламента в проекте нет.
const examShare=.75
const examTotal=(n,k)=>dungeons[n-1].rooms[k].f.length
const examSection=(x,k)=>1-(x.score[k]?.length??examTotal(x.n,k))/examTotal(x.n,k)
const examPass=x=>roomsOf(x.n).every(k=>examSection(x,k)>=examShare)

function examHall(){
 if(!examReady())return campaign()
 active=true;music.scene(5)
 const c=s.course,past=(c.exams??[]).slice().reverse()
 page('Экзамен Морока','<section class="talk">'+face(8)+'<div><b>Морок Бессчётный</b><p>'+(examWon()?'Ты уже победил меня. Хочешь убедиться, что это не случайность?':'Ты открыл чужие двери. Теперь я выберу дверь сам, и Люми тебе не поможет.')+'</p></div></section>'+
 '<div class="brief"><p>Морок выдаст один из шестнадцати билетов. Четыре раздела идут подряд, ответ сдаётся один раз. Ошибки и разбор увидите в конце.</p><p>Для победы нужно верно заполнить не меньше 75% полей в каждом разделе. Это порог игры, а не настоящего экзамена.</p></div>'+
 (c.exam?b('Продолжить · Билет № '+c.exam.n,'examStep()','primary')+b('Сдаться и взять другой билет','examStart()'):b('Тянуть билет','examStart()','primary'))+
 (past.length?'<h3>Прошлые попытки</h3>'+past.map((x,i)=>b((examPass(x)?'✓ ':'✗ ')+'Билет № '+x.n+' · '+new Date(x.time).toLocaleDateString('ru')+'<small>'+roomsOf(x.n).map(k=>branches[k][0]+' '+Math.round(examSection(x,k)*100)+'%').join(' · ')+'</small>','examReport('+(past.length-1-i)+')','row milestone paper')).join(''):'')+
 b('‹ Путь обучения','campaign()'))
}
function examStart(){
 if(!examReady())return campaign()
 const c=s.course,all=dungeons.map((_,i)=>i+1).filter(n=>n!==c.exam?.n)
 // Сначала незнакомые билеты: на них видно, что тема понята, а не заучена.
 const pick=[n=>!roomsDone(n)&&!(c.exams??[]).some(x=>x.n===n),n=>!beaten(n)&&!(c.exams??[]).some(x=>x.n===n),n=>n!==c.exams?.at(-1)?.n].map(f=>all.filter(f)).find(x=>x.length)
 c.exam={n:pick[Math.floor(Math.random()*pick.length)],score:{}}
 save();examStep()
}
function examStep(){
 const x=s.course.exam
 if(!x)return examHall()
 const list=roomsOf(x.n),k=list.find(k=>!Object.hasOwn(x.score,k))
 if(!k)return examFinish()
 const r=dungeons[x.n-1].rooms[k],at=list.indexOf(k)
 active=true;music.scene(5)
 page('Экзамен · Билет № '+x.n,'<progress aria-label="Сдано разделов" max="4" value="'+at+'"></progress><small>Раздел '+(at+1)+' из 4</small><h3>'+branches[k][0]+'</h3><div class="brief">'+r.c+'</div>'+
 '<form onsubmit="examSubmit(event,\''+k+'\')">'+r.f.map((f,i)=>roomField(f,i,x.n+7).replace(' required','')).join('')+
 '<p>Пустое поле считается ошибкой. После сдачи вернуться к разделу нельзя.</p><button class="primary">'+(at<3?'Сдать раздел →':'Закончить экзамен →')+'</button></form>')
}
function examSubmit(e,k){
 e.preventDefault()
 const x=s.course.exam
 if(!x||Object.hasOwn(x.score,k))return
 const values=Array.from(e.target.querySelectorAll('[name="cell"]')).map(c=>c.value.trim())
 x.score[k]=dungeons[x.n-1].rooms[k].f.flatMap((f,i)=>values[i]&&correct(f[1],values[i])?[]:[i])
 save();examStep()
}
function examFinish(){
 const c=s.course,x={...c.exam,time:Date.now()},first=examPass(x)&&!examWon()
 ;(c.exams??=[]).push(x);delete c.exam
 if(first){s.xp+=rewards.finish;s.gold+=Math.ceil(rewards.finish/5)}
 save();examReport(c.exams.length-1,first)
}
function examReport(i,first=false){
 const x=s.course.exams?.[i]
 if(!x)return examHall()
 const win=examPass(x),list=roomsOf(x.n),weak=list.filter(k=>x.score[k].length).sort((a,b)=>examSection(x,a)-examSection(x,b))
 active=true;music.scene(win?2:5)
 page(win?'Морок повержен':'Морок устоял',(win?'<section class="talk">'+face(2)+'<div><b>Люми</b><p>Слышишь? Сердце Равновесия снова бьётся! Морок рассеялся, а его записи вернулись в Архив. Теперь ты Архитектор Эйдара.</p></div></section>'+(first?'<h3>+'+rewards.finish+' XP</h3>':''):'<section class="talk">'+face(8)+'<div><b>Морок Бессчётный</b><p>Ты близко, но в твоих книгах ещё есть пробелы. Возвращайся, когда заполнишь их.</p></div></section>')+
 '<h3>Билет № '+x.n+' · '+dungeons[x.n-1].name+'</h3>'+list.map(k=>'<p class="'+(examSection(x,k)<examShare?'error':'')+'">'+(examSection(x,k)<examShare?'✗ ':'✓ ')+branches[k][0]+' — верно '+(examTotal(x.n,k)-x.score[k].length)+' из '+examTotal(x.n,k)+'</p>').join('')+
 (weak.length?'<h3>Что повторить</h3>'+weak.map(k=>{
  const r=dungeons[x.n-1].rooms[k]
  return '<details class="brief"><summary>'+branches[k][0]+' · ошибок '+x.score[k].length+'</summary><ul>'+x.score[k].filter(i=>r.f[i]).map(i=>'<li>'+esc(r.f[i][0])+' — '+esc(String(r.f[i][1]).split('|')[0])+'</li>').join('')+'</ul><p>'+r.w+'</p>'+
  r.l.split(' ').map(c=>'<details><summary>Урок · '+shortTitle(c)+'</summary><section class="reader">'+library.sources[c].body+'</section></details>').join('')+
  (roomOpen(x.n,k)?b('Решить комнату заново',"dungeonRoom("+x.n+",'"+k+"')"):'')+'</details>'
 }).join(''):'<p>Ни одной ошибки!</p>')+
 (win?b('Итоги пути','campaign()','primary'):b('Новый билет','examStart()','primary'))+b('К Мороку','examHall()'))
}
