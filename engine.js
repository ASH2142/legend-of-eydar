const key='eydar-v1', quest=quests[0], ids=quest.steps
function fresh(mode=1){return {version:2,course:{done:[],read:[],history:[],last:null,passed:[],openAll:false},mode,step:0,hp:5,xp:0,gold:0,log:[],hints:{},seconds:0,gear:'brace',intro:0,draft:'',visited:[]}}
const validReceiptId=value=>typeof value==='string'&&/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(value)
function parse(raw){
 const s=JSON.parse(raw)
 if(s?.version===1){s.version=2;s.course=fresh().course}
 if(s?.version!==2)throw Error('Неподдерживаемая версия')
 const valid=(x,max)=>Number.isSafeInteger(x)&&x>=0&&x<=max
 if(!valid(s.step,ids.length)||!valid(s.hp,5)||!valid(s.mode,2)||!valid(s.intro,2)||![s.xp,s.gold,s.seconds].every(x=>valid(x,1e9))||!Object.hasOwn(items,s.gear)||typeof s.draft!=='string'||!Array.isArray(s.visited)||!s.hints||typeof s.hints!=='object'||!ids.every(id=>valid(s.hints[id]??0,2))||!Array.isArray(s.log)||!s.log.every(a=>a&&ids.includes(a.id)&&typeof a.ok==='boolean'&&valid(a.time,1e14)))throw Error('Повреждённое сохранение')
 const c=s.course
 if(c?.practiceTokens!==undefined&&(!c.practiceTokens||typeof c.practiceTokens!=='object'||Array.isArray(c.practiceTokens)||!Object.entries(c.practiceTokens).every(([k,v])=>/^[a-z0-9-]+$/i.test(k)&&validReceiptId(v))))throw Error('Повреждены попытки практики')
 if(c?.runAttempt!==undefined&&!validReceiptId(c.runAttempt))throw Error("Некорректная попытка автотеста")
 if(c?.receiptId!==undefined&&!validReceiptId(c.receiptId))throw Error("Некорректный идентификатор накладной")
 const code=x=>typeof x==='string'&&/^[a-z0-9-]+$/i.test(x)
 if(c?.practiceResults!==undefined&&(!c.practiceResults||typeof c.practiceResults!=='object'||Array.isArray(c.practiceResults)||!Object.entries(c.practiceResults).every(([k,r])=>code(k)&&r&&typeof r.ok==='boolean'&&Number.isSafeInteger(r.version)&&r.version>=4&&valid(r.time,1e14))))throw Error('Повреждены результаты практики')
 if(!c||![c.read,c.done].every(a=>Array.isArray(a)&&a.every(code)&&new Set(a).size===a.length)||!(c.last===null||/^([AOBRPF])[1-5]$/.test(c.last)&&typeof c.last==='string')||!Array.isArray(c.history)||!c.history.every(x=>x&&code(x.id)&&typeof x.ok==='boolean'&&valid(x.time,1e14)))throw Error('Повреждён прогресс курса')
 for(const name of ['braceChecks','braceHelp'])if(c[name]!==undefined&&(!Array.isArray(c[name])||!c[name].every(code)))throw Error('Повреждены отметки A1')
 if(c.passed!==undefined&&(!Array.isArray(c.passed)||!c.passed.every(x=>/^[AOBRPF][1-5]$/.test(x))))throw Error('Повреждены пройденные уровни')
 if(c.rooms!==undefined&&(!Array.isArray(c.rooms)||!c.rooms.every(x=>/^([1-9]|1[0-6])-[OBRPF]$/.test(x))||new Set(c.rooms).size!==c.rooms.length))throw Error('Повреждены комнаты подземелий')
 if(c.bosses!==undefined&&(!Array.isArray(c.bosses)||!c.bosses.every(x=>Number.isInteger(x)&&x>0&&x<17)||new Set(c.bosses).size!==c.bosses.length))throw Error('Повреждены победы над стражами')
 // До связки глав с билетами все комнаты были открыты. Такой доступ сохраняем.
 if(c.openAll===undefined)c.openAll=!!c.rooms?.length
 if(c.seals!==undefined&&(!Array.isArray(c.seals)||!c.seals.every(x=>/^([1-9]|1[0-6])-[OBRPF]$/.test(x))||new Set(c.seals).size!==c.seals.length))throw Error('Повреждены печати 1С')
 const examRecord=x=>x&&Number.isInteger(x.n)&&x.n>0&&x.n<17&&x.score&&typeof x.score==='object'&&!Array.isArray(x.score)&&Object.entries(x.score).every(([k,v])=>/^[OBRPF]$/.test(k)&&Array.isArray(v)&&v.every(i=>valid(i,30))&&new Set(v).size===v.length)
 if(c.exam!==undefined&&!examRecord(c.exam))throw Error('Повреждён экзамен')
 if(c.exams!==undefined&&(!Array.isArray(c.exams)||!c.exams.every(x=>examRecord(x)&&valid(x.time,1e14))))throw Error('Повреждена история экзаменов')
 for(const name of ['braceStarted','braceAward','openAll'])if(c[name]!==undefined&&typeof c[name]!=='boolean')throw Error('Повреждён флаг A1')
 if(c.braceDraft!==undefined&&(!c.braceDraft||typeof c.braceDraft!=='object'||Array.isArray(c.braceDraft)||!Object.values(c.braceDraft).every(v=>Array.isArray(v)&&v.every(f=>typeof f==='string'&&f.length<=500))))throw Error('Повреждён черновик A1')
 return s
}
function check(id,value,master=false){
 const [,,,options,type,answer]=tasks[id]
 if(type==='self')return value.length===options.length?'':'Подтвердите каждую проверку после работы в Конфигураторе.'
 if(type==='code'){
 const q=value.replace(/\/\/[^\n]*/g,'').replace(/"[^"]*"/g,'').toLowerCase().replace(/\s+/g,'')
 if(!/^выбрать.*количествоостаток.*изрегистрнакопления\.запасы\.остатки\(&момент[,)]/.test(q))return 'Проверьте поле ресурса, источник данных и первый параметр Остатки.'
 for(const f of ['товар','склад'])if(!q.includes(f+'=&'+f)&&!q.includes('&'+f+'='+f))return 'Не найден отбор по полю «'+f+'».'
 if(!q.includes(')')||!/(?:&товар|&склад|товар|склад)и/.test(q)||q.includes('или'))return 'Оба отбора должны выполняться вместе.'
 if(master&&!q.split(')')[0].includes('склад'))return 'Поместите отбор по складу в параметры таблицы.'
 if(master&&!/остатки\(&момент,[^)]*товар[^)]*\)/.test(q))return 'Для этого упражнения перенесите отбор внутрь виртуальной таблицы.'
 return ''
 }
 return JSON.stringify(value)===JSON.stringify(answer)?'':({one:'Проверьте назначение объекта.',multi:'Есть лишние или пропущенные признаки.',number:'Пересчитайте движения одного склада.',order:'Проверьте, когда читаются защищаемые данные.',schema:'Разделите разрезы учёта и суммируемые значения.'})[type]
}
function attempt(s,id,value,sim=false){
 const error=sim&&id==='docs'?(JSON.stringify(value)===JSON.stringify(documentDesign.answer)?'':'Проверьте тип ссылки и общие поля шапки.'):check(id,value,s.mode===2)
 const first=id===ids[s.step]
 const gain=error||!first?0:(id==='race'?rewards.boss+rewards.finish:tasks[id][4]==='code'?rewards.code:['self','schema','order'].includes(tasks[id][4])?rewards.practice:rewards.basic)
 s.log.push({id,self:id==='docs'&&!sim,ok:!error,time:Date.now(),help:!!s.hints[id],retry:!first})
 s.hp=Math.max(0,Math.min(5,s.hp+(error?-1:1)))
 if(gain){s.step++;s.xp+=gain;s.gold+=Math.ceil(gain/5);if(id==='race')s.gear='seal'}
 return {error,gain}
}
