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
