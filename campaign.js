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
function finished(l){
 return !unread(l).length&&(l==='A1'?!!s.course.braceAward:trials[l].every(done))
}
function currentLevel(){return journey.find(l=>!finished(l))}
function accessible(l){
 return l===currentLevel()||finished(l)||levels[l].sources.some(k=>s.course.read.includes(k))||trials[l].some(done)
}
function nextTask(l){
 return l==='A1'?braceCore.findIndex(x=>!completedBrace(s,x)):trials[l].findIndex(t=>!done(t))
}
