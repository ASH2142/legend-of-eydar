const branches={
 A:['Общие механизмы','Великий архив',1,1],
 O:['Оперативный учёт и управление','Купеческий посад',0,2],
 B:['Бухгалтерский учёт','Крепость золотых весов',7,1],
 R:['Сложные периодические расчёты','Долина времени',6,4],
 P:['Бизнес-процессы и задачи','Почтовая башня',1,3],
 F:['Управляемые формы','Святилище зеркал',1,4]
}
const levels=Object.fromEntries(library.levels.map(l=>[l.id.slice(6),l]))
const norm=v=>String(v).toLowerCase().replace(/ё/g,'е').replace(/[\s«»"().;]+/g,'')
function correct(expected,value){
 if(Array.isArray(expected))return value.length===expected.length&&value.every((n,i)=>n===i)
 if(typeof expected==='object')return Object.values(expected).every((a,i)=>correct(a,value[i]))
 if(typeof expected==='number')return String(value).trim()!==''&&Number(String(value).replace(/\s/g,'').replace(',','.'))===expected
 return expected.split('|').some(a=>norm(a)===norm(value))
}
function record(player,t,value,help){
 const [id,,,,answer]=t,ok=correct(answer,value)
 const c=player.course,first=ok&&!c.done.includes(id)
 c.history.push({id,ok,help,time:Date.now()})
 if(first){
  c.done.push(id)
  player.xp+=rewards.basic
  player.gold+=Math.ceil(rewards.basic/5)
 }
 player.hp=Math.max(0,Math.min(5,player.hp+(ok?1:-1)))
 return {ok,first}
}

function unread(l){
 return levels[l].sources.filter(key=>!s.course.read.includes(key))
}

const journey=Object.keys(branches).flatMap(k=>Object.keys(levels).filter(l=>l[0]===k))
const chapterLines={
 A:'В архиве пропала запись о поставке. Проследи путь товара от накладной до регистра и разберись, как сохранить верные остатки.',
 O:'Орвен прислал тебя вовремя! У пристани ждёт обоз. Проверим запасы и разберёмся, что и кому должна гильдия.',
 B:'Караван добрался до крепости. Теперь каждая сделка должна найти своё место в книгах казны.',
 R:'В казне сошлись суммы, но в долине пропали дни. Верни каждому работнику его время.',
 P:'Часы снова идут. Теперь проследи, чтобы каждое поручение дошло до своего исполнителя.',
 F:'За зеркалом видны записи Архива. Помоги мастерам работать с ними через формы и верни последнее воспоминание.'
}
const addedTasks=new Set(Object.values(extraPractice).flat().map(t=>t.id))
// Уровни, закрытые до появления дополнительной практики, остаются пройденными.
function passed(l){
 const c=s.course
 c.passed??=journey.filter(x=>x!=='A1'&&!unread(x).length&&trials[x].some(t=>addedTasks.has(t[0]))&&trials[x].every(t=>addedTasks.has(t[0])||done(t)))
 return c.passed.includes(l)
}
function finished(l){
 return !unread(l).length&&(l==='A1'?!!s.course.braceAward:trials[l].every(done)||passed(l))
}
function currentLevel(){return journey.find(l=>!finished(l))}
function accessible(l){
 return l===currentLevel()||finished(l)||levels[l].sources.some(k=>s.course.read.includes(k))||trials[l].some(done)
}
function nextTask(l){
 return l==='A1'?braceCore.findIndex(x=>!completedBrace(s,x)):trials[l].findIndex(t=>!done(t))
}
// Дополнительное задание открывается сразу после своего урока, исходные задания уровня ждут всех уроков.
function taskReady(l,i){
 const [id,key]=trials[l][i]
 return !unread(l).length||addedTasks.has(id)&&levels[l].sources.includes(key)&&s.course.read.includes(key)
}
function nextReady(l){
 return l==='A1'?-1:trials[l].findIndex((t,i)=>!done(t)&&taskReady(l,i))
}

// Главу закрывает комната билета. Билет № 1 проходится по частям и заканчивается стражем.
const gates={O:1,B:1,R:1,P:1,F:14}
const gateLines={
 O:'Обоз отправлен, но у ворот Морока висит замок с торговой печатью. Проверь себя на настоящем билете.',
 B:'Казна сошлась. За второй дверью билета сделку ждут верные проводки.',
 R:'Дни вернулись на места. Третья дверь откроется тому, кто верно рассчитает начисления.',
 P:'Поручения дошли до исполнителей. Осталась последняя дверь, а за ней страж билета.',
 F:'Зеркала снова отражают Архив. Открой последнюю дверь, и дорога к Мороку свободна.'
}
const chapterDone=k=>journey.filter(l=>l[0]===k).every(finished)
const roomCleared=(n,k)=>(s.course.rooms??[]).includes(n+'-'+k)
const roomOpen=(n,k)=>!!s.course.openAll||roomCleared(n,k)||chapterDone(k)
const guardReady=()=>['O','B','R','P'].every(k=>roomCleared(1,k))&&!(s.course.bosses??[]).includes(1)
// Комнату предлагаем на границе глав. Начатый уровень она не прерывает.
function pendingGate(){
 const l=currentLevel()
 if(l&&(journey[journey.indexOf(l)-1]?.[0]===l[0]||levels[l].sources.some(k=>s.course.read.includes(k))||trials[l].some(done)))return null
 for(const [k,n] of Object.entries(gates)){
  if(chapterDone(k)&&!roomCleared(n,k))return {n,k}
  if(k==='P'&&chapterDone(k)&&guardReady())return {n:1,boss:true}
 }
 return null
}
const examWon=()=>(s.course.exams??[]).some(x=>examPass(x))
const examReady=()=>!!s.course.openAll||!currentLevel()
