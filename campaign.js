const branches={
 A:['Общие механизмы','Великий архив',1,1],
 O:['Оперативный учёт и управление','Купеческий посад',0,2],
 B:['Бухгалтерский учёт','Крепость золотых весов',7,1],
 R:['Сложные периодические расчёты','Долина времени',6,4],
 P:['Бизнес-процессы и задачи','Почтовая башня',1,3],
 F:['Управляемые формы','Святилище зеркал',1,4]
}
const levels={
  "A1": {
    "title": "Наруч ученика"
  },
  "A2": {
    "title": "Две печати склада"
  },
  "A3": {
    "title": "Последняя копейка"
  },
  "A4": {
    "title": "Свиток свойств"
  },
  "O1": {
    "title": "Две пристани"
  },
  "O2": {
    "title": "Лабиринт амбаров"
  },
  "O3": {
    "title": "Заказ на переправе"
  },
  "O4": {
    "title": "Книга долгов"
  },
  "O5": {
    "title": "Заморский караван"
  },
  "B1": {
    "title": "Золотые весы"
  },
  "B2": {
    "title": "Погреб с тремя датами"
  },
  "B3": {
    "title": "Договоры посольства"
  },
  "B4": {
    "title": "Три торговых дома"
  },
  "B5": {
    "title": "Двойная мера"
  },
  "R1": {
    "title": "Календарь Селены"
  },
  "R2": {
    "title": "Исчезнувшие дни"
  },
  "R3": {
    "title": "Шкала мастеров"
  },
  "R4": {
    "title": "Эхо прошлого"
  },
  "R5": {
    "title": "Часы расчётчика"
  },
  "P1": {
    "title": "Печать поручения"
  },
  "P2": {
    "title": "Живой маршрут"
  },
  "F1": {
    "title": "Связанные зеркала"
  },
  "F2": {
    "title": "Знаки мастера"
  },
  "F3": {
    "title": "Галерея памяти"
  }
}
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
