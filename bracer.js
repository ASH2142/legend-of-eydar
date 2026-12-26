// Technical cards refer to the local G-series. Dialogue is original.
const bracerScenes=[
 {title:'Пропавший приход',speaker:1,source:'G01',test:'cancel',figure:[],
 line:'Мира прислала накладную. Печать цела, а книга остатков пуста. Эйрен, начни с того, что документу дозволено делать.',
 work:'Откройте в Конфигураторе каркасной базы документ «Приходная накладная». Сверьте свойства проведения с рекомендациями G01 для проводимого документа.',
 checks:['В свойствах документа разрешено проведение.','Сверил удаление движений и запись движений при проведении с итоговой таблицей G01.'],
 hint:'В конце урока есть таблица для разных условий. В этом примере документ должен проводиться.',
 solution:'Проведение — «Разрешить». Удаление движений — «Удалять автоматически при отмене проведения». Запись движений при проведении — «Записывать выбранные». Условие о будущей дате в G01 разобрано отдельно.'},
 {title:'Чертёж книги',speaker:0,source:'G06',test:'schema-a1',figure:[1,2,3,4],
 line:'Вот мой товарный список. И, ради всех купцов, не заводи вторую книгу, пока не заглянул в первую!',
 work:'Выполните задачу о поступлении из G06. Проверьте уже имеющиеся справочник, документ и регистр. Сопоставьте табличную часть с данными регистра. Настройте защиту от пустой номенклатуры.',
 checks:['Нашёл справочник «Номенклатура» и табличную часть «Список номенклатуры» приходной накладной.','Сверил типы полей документа и регистра.','У измерения включил «Запрет незаполненных значений».'],
 hint:'У регистра откройте «Основные» и «Данные». Что именно накапливается и в каком разрезе?',
 solution:'Вид регистра «Остатки номенклатуры» — Остатки. Номенклатура — измерение типа СправочникСсылка.Номенклатура, Количество — ресурс типа Число (10, 0). В документе соответствующие поля имеют те же типы. Для задачи G06 отдельная форма не требуется.',
 question:'Прочитайте настройки регистра накопления в своей базе.',answer:{'Вид регистра':'Остатки','Имя измерения':'Номенклатура','Имя ресурса':'Количество','Разрядность количества':10,'Точность количества':0},anchor:'Запрет незаполненных значений'},
 {title:'Право записи',speaker:1,source:'G02',test:'register',figure:[1,2],
 line:'На переплёте два гнезда для печатей. Одной мы отмечаем поступление, другой — расход. Кто вправе оставлять записи?',
 work:'По G06, рисунки 5 и 6, назначьте регистраторов и настройте проверку пустой табличной части. Откройте документ и найдите обратную связь с регистром по G02.',
 checks:['В регистраторах указаны «Приходная накладная» и «Расходная накладная».','У табличной части «Список номенклатуры» проверка заполнения установлена в «Выдавать ошибку».','В документе вижу регистр «Остатки номенклатуры».'],
 hint:'Проверьте верхнюю таблицу со списком регистров в окне редактирования документа.',
 solution:'В документе это закладка «Движения». По G06 на закладке «Регистраторы» регистра указаны обе накладные. Проверка табличной части и запрет пустого измерения — две разные настройки.',extra:'G06'},
 {title:'Первая руна',speaker:2,source:'G06',test:'builder-a1',figure:[7],
 line:'Нашёл резец Архитекторов! Он сам вырезает целые строки. Только посмотри, откуда он берёт количество.',
 work:'Вызовите конструктор движений приходной накладной. Сформируйте обработчик из строк документа и проверьте выражения для полей. После ОК изучите модуль объекта. Повторный запуск конструктора может затереть ручные правки.',
 checks:['Проверил источник строк и заполнение обоих выражений.','В модуле объекта нашёл сформированную процедуру и сверил вид движения, период и поля.'],
 hint:'По G02 конструктор подбирает выражения по именам и типам. При неоднозначности поле может остаться пустым.',
 solution:'Рисунок 7 показывает «Приход», «СписокНоменклатуры» и «Заполнить выражения». Период берётся из даты документа. В тексте кода G06 цикл идёт по Товары, хотя на рисунке 7 выбрана СписокНоменклатуры. Ориентируйтесь на реальные имена в вашей базе и результат конструктора.',
 question:'Сверьте с конструктором и модулем объекта в примере G06.',answer:{'Вид движения':'Приход|ВидДвиженияНакопления.Приход','Имя процедуры':'ОбработкаПроведения','Выражение для периода':'Дата','Значение свойства Записывать':'Истина'},anchor:'ВидДвиженияНакопления.Приход'},
 {title:'Две записи за секунду',speaker:2,source:'G03',test:'moment',figure:[1,2,3],
 line:'Две накладные, а часы пробили один раз. Я уж думал, Морок снова взялся за время.',
 work:'Остановитесь у шкалы времени G03. Сопоставьте документы на рисунках 1 и 2. Объясните, как платформа различает документы с одинаковой датой и временем. Это разбор схемы, изменения базы не нужны.',
 checks:[],hint:'Точность даты — секунда. Какая ещё часть момента уникальна для документа?',
 solution:'Момент времени складывается из даты и ссылки. Внутри одной секунды платформа задаёт порядок автоматически. Чтобы изменить хронологию, в примере G03 дату одного документа сдвигают на следующую секунду.'},
 {title:'Дорога к регистру',speaker:1,source:'G34',test:'nav-a1',figure:[6,10,11,12,13,14],
 line:'Книга уже в архиве. Теперь проложи к ней дорогу так, чтобы Мира смогла сама найти записи.',
 work:'Выполните часть задачи G34 для раздела оперативного учёта. Включите объекты поступления в состав подсистемы. Сгруппируйте команды по видам объектов. Проверьте доступность регистра из панели навигации.',
 checks:['Объекты задачи включены в состав подсистемы.','В командном интерфейсе подсистемы видны отдельные группы для справочников, документов и регистров.','Проверил видимость команд в пользовательском режиме.'],
 hint:'Для размещения группы команд сверьте свойство «Категория» с рисунком 11.',
 solution:'В составе подсистемы отмечают объекты. Группам команд задают категорию «Панель навигации». В редакторе командного интерфейса распределяют команды по группам и устанавливают видимость.',
 question:'Какое значение категории устанавливает автор урока для этих групп команд?',answer:'Панель навигации|ПанельНавигации',anchor:'Категория'},
 {title:'Печать на черновике',speaker:0,source:'G02',test:'draft-a1',figure:[6],
 line:'Вот в чём дело! Писарь клянётся, что сохранил накладную. Проверим, хватило ли этого.',
 work:'Запустите учебную конфигурацию в режиме «1С:Предприятие». По рисунку 8 из G06 введите приходную накладную с одной строкой. На этом шаге только запишите новый документ. Сверьте результат с последним абзацем G02.',
 checks:['Ввёл строку Big (капилярная), количество 10, цена 100, сумма 1 000 по образцу G06.','Сохранил новый документ без проведения и проверил записи именно этого регистратора.'],
 hint:'Сравните «Записать» и «Провести». В G02 это описано на примере приходной накладной.',
 solution:'Новый документ, который только записали, остаётся черновиком. Движений по регистру «ОстаткиНоменклатуры» нет. Остатки не меняются.',
 question:'Сколько движений по регистру создал новый непроведённый документ?',answer:0,anchor:'черновик',extra:'G06'},
 {title:'След в книге',speaker:1,source:'G06',test:'ledger-a1',figure:[8,9],
 line:'Наруч засветился. Осталась последняя сверка. Назови мне то, что видишь в регистре, а не в накладной.',
 work:'Проведите документ из предыдущего шага. Откройте «Остатки номенклатуры» и найдите движения своей накладной. Сверьте регистратор, период, номенклатуру и количество с документом.',
 checks:['Проверил, что регистратор — моя приходная накладная и период совпадает с её датой.','Сопоставил номенклатуру и количество в регистре со строкой накладной.'],
 hint:'Рисунок 9 показывает результат по этому документу. Укажите изменение количества, а не стоимость поступления.',
 solution:'На рисунке 9 одна строка прихода с количеством 10. Регистратор — приходная накладная. В G06 контроль недостатка не требуется, поскольку этот документ только увеличивает остаток.',
 question:'Перенесите результат по образцу G06 из регистра.',answer:{'Число движений':1,'Вид движения':'Приход|+','Количество':10},anchor:'Движения сформировались верно'},
 {title:'Потайной переход',speaker:2,source:'G04',test:'shortcut-a1',figure:[1,2,3,4,5,6],
 line:'Хочешь, покажу короткую дорогу? Откроем записи прямо из расходной накладной.',
 work:'Отдельная задача G04. Для документа реализации настройте просмотр движений в управляемой форме документа и форме списка без кода. На рисунке 6 показана расходная накладная. Не меняйте для этого форму прихода G06.',
 checks:['В форме документа доступны ссылки на связанные регистры.','В списке открываются команды просмотра движений выбранной накладной.'],
 hint:'Для формы документа найдите «Перейти», для списка откройте глобальные команды.',
 solution:'В командном интерфейсе формы документа включите видимость регистров в «Перейти». В командной панели формы списка создайте подменю ГруппаПерейти. Перетащите туда из глобальных параметризуемых команд открытие записей регистров.',
 question:'В каком списке глобальных команд находятся нужные команды регистров?',answer:'Параметризуемые|Параметризуемые команды',anchor:'Параметризуемые'},
 {title:'Старинная консоль',speaker:1,source:'G05',test:'console-a1',figure:[6,7,9,10,11],
 line:'В дальнем шкафу хранится старый инструмент. В твоей версии каркаса он может уже выглядеть иначе.',
 work:'Отдельная задача для каркаса с обычной формой обработки «Консоль запросов». По G05 обеспечьте её запуск в управляемом приложении. Если в вашем каркасе такой обработки нет, оставьте поручение открытым.',
 checks:['Проверил режим редактирования конфигурации и разрешение обычных форм.','Открыл «Консоль запросов» через «Сервис» в управляемом приложении.'],
 hint:'См. раздел «Итоги» G05. Проверьте вид клиента и режим приложения одновременно.',
 solution:'Сервис → Параметры → Общие → «Управляемое приложение и обычное приложение». Установите свойство конфигурации «Использовать обычные формы в управляемом приложении». Запустите «Толстый клиент (управляемое приложение)».',
 question:'Укажите вариант запуска целиком, как в итогах G05.',answer:'Толстый клиент (управляемое приложение)',anchor:'Толстый клиент (управляемое приложение)'}
]
for(const x of bracerScenes)if(x.question)trials.A1.push([x.test,x.source,x.anchor,x.question,x.answer,x.solution])
const braceCore=bracerScenes.slice(0,8)
function completedBrace(player,x){
 return player.course.done.includes(x.test)&&(!x.checks.length||x.checks.every((_,j)=>player.course.braceChecks?.includes(x.test+'-'+j)))
}
function awardBrace(player){
 if(player.course.braceAward||!braceCore.every(x=>completedBrace(player,x)))return false
 player.course.braceAward=true
 player.xp+=rewards.practice
 player.gold+=Math.ceil(rewards.practice/5)
 return true
}
const braceOptions={
 cancel:[['Удалять автоматически','Удалять автоматически при отмене проведения','Не удалять автоматически']],
 register:[['Данные','Движения','Формы']],
 moment:[['Номер','Ссылка','Проведён']],
 'schema-a1':[['Обороты','Остатки'],['Количество','Номенклатура'],['Номенклатура','Количество']],
 'builder-a1':[['Расход','Приход'],['ОбработкаПроведения','ПриЗаписи','ПередЗаписью'],['Дата','Ссылка','Номер'],['Ложь','Истина']],
 'nav-a1':[['Панель действий','Панель навигации']],
 'ledger-a1':[null,['Расход','Приход']],
 'shortcut-a1':[['Независимые','Параметризуемые']],
 'console-a1':[['Тонкий клиент','Толстый клиент (обычное приложение)','Толстый клиент (управляемое приложение)']]
}

const receiptChecks={
 line:'Одна строка с заполненной номенклатурой',
 values:'Количество 10, цена 100, сумма 1 000',
 records:'Нет движений по этому документу',
 receipt:'Активное движение вида «Приход»',
 period:'Период совпадает с датой накладной',
 item:'Номенклатура совпадает со строкой накладной',
 quantity:'В регистр поступило 10 единиц'
}
function receiptReport(raw,i){
 if(![6,7].includes(i))throw Error('Неизвестный этап.')
 let data
 try{data=JSON.parse(raw.replace(/^\uFEFF/,''))}catch{throw Error('Не удалось прочитать JSON. Сохраните отчёт заново.')}
 requireChecker(data)
 if(data?.schema!==1||!validReceiptId(data.documentId))throw Error('Загрузите отчёт по номеру накладной.')
 if(data.stage!==(i===6?'saved':'posted'))throw Error(i===6?'Сначала запишите накладную без проведения и выгрузите черновик.':'Проведите накладную и сохраните новый отчёт.')
 const keys=Object.keys(receiptChecks).slice(0,i===6?3:7)
 if(!data.checks||Object.keys(data.checks).length!==keys.length||keys.some(k=>typeof data.checks[k]!=='boolean'))throw Error('Состав проверок не совпадает. Запустите обработку ещё раз.')
 return {id:data.documentId,keys,failed:keys.filter(k=>!data.checks[k])}
}
function acceptReceipt(player,i,raw){
 const report=receiptReport(raw,i),c=player.course,x=braceCore[i]
 if(!braceCore.slice(0,i).every(step=>completedBrace(player,step)))throw Error('Сначала завершите предыдущие этапы.')
 if(i===7&&c.receiptId&&report.id!==c.receiptId)throw Error('Нужна та же накладная, что и на этапе 7. Проверьте номер.')
 const ok=!report.failed.length
 if(completedBrace(player,x)&&c.receiptId&&report.id!==c.receiptId)throw Error('Уже зачтена другая накладная.')
 const first=ok&&!c.done.includes(x.test)
 if(!completedBrace(player,x)){
  c.history.push({id:x.test,ok,help:false,time:Date.now(),external:true})
  if(ok){
   c.receiptId=report.id
   if(i===7)c.postedReceipt=true
   c.braceChecks=[...new Set([...(c.braceChecks||[]),...x.checks.map((_,j)=>x.test+'-'+j)])]
   if(first){c.done.push(x.test);player.xp+=rewards.basic;player.gold+=Math.ceil(rewards.basic/5)}
  }
 }
 return {...report,first}
}

// Версия 3. Сценарии задаются данными. Внешняя обработка разрешает только известные операции.
const receiptCases=[{qty:10,price:100,steps:['save','post','repost','unpost']}]
const actionNames={save:'Запись черновика',post:'Проведение',repost:'Повторное проведение',unpost:'Отмена проведения'}
const checkerVersion=16
function requireChecker(data,min=4){
 if(!Number.isSafeInteger(data?.version)||data.version<min){
  throw Error('Для проверки нужна Eydar.epf v'+min+' или новее. Скачайте обработку и задание заново, затем сформируйте новый отчёт.')
 }
}
function planFor(task,section,attempt){
 const plan={schema:4,minVersion:4,kind:'exercise',task,section,attempt,runner:'inspect'}
 if(['receipt','builder-a1'].includes(task))Object.assign(plan,{runner:'receipt',cases:receiptCases})
 if(['after','before','stock','service'].includes(task))Object.assign(plan,{runner:'stock',minVersion:5})
 if(['priority','dispatch','expense'].includes(task))Object.assign(plan,{runner:'warehouses',minVersion:5})
 if(Object.hasOwn(batchProfiles,task))Object.assign(plan,{runner:'batches',minVersion:6})
 if(Object.hasOwn(supplyProfiles,task))Object.assign(plan,{runner:'supply',minVersion:7})
 if(Object.hasOwn(moneyProfiles,task))Object.assign(plan,{runner:'money',minVersion:8})
 if(Object.hasOwn(detailProfiles,task))Object.assign(plan,{runner:"detail",minVersion:9})
 if(Object.hasOwn(ledgerProfiles,task))Object.assign(plan,{runner:'ledger',minVersion:ledgerProfiles[task].version})
 if(Object.hasOwn(payrollProfiles,task))Object.assign(plan,{runner:'payroll',minVersion:payrollProfiles[task].version})
 if(Object.hasOwn(processProfiles,task)){
  const {people,records,runs}=processProfiles[task]
  Object.assign(plan,{runner:'process',minVersion:15,people,records,runs:runs.map(({key,cash,who})=>({key,cash,who}))})
 }
 if(Object.hasOwn(formProfiles,task))Object.assign(plan,{runner:'forms',minVersion:16,look:formProfiles[task].spec.look})
 return plan
}
function readResult(raw,attempt,task,stage){
 let data
 try{data=JSON.parse(raw.replace(/^\uFEFF/,''))}catch{throw Error('Не удалось прочитать файл JSON.')}
 if(data?.kind==='exercise')throw Error('Это задание. Выберите результат, сохранённый обработкой.')
 requireChecker(data,planFor(task,null,attempt).minVersion)
 if(data.schema!==4||data.kind!=='result'||data.task!==task||data.stage!==stage)throw Error('Отчёт другой версии формата или другого задания. Проверьте выбранный файл.')
 if(!validReceiptId(attempt)||data.attempt!==attempt)throw Error('Другая попытка. Выполните последнее скачанное задание.')
 return data
}
function verifyRun(raw,attempt,task='receipt'){
 const data=readResult(raw,attempt,task,'receipt')
 const requireMatch=value=>{if(!value)throw Error('Неполный отчёт или другой сценарий. Повторите проверку в 1С.')}
 requireMatch(Array.isArray(data.results)&&data.results.length===receiptCases.length)
 const rows=[]
 for(const [index,spec] of receiptCases.entries()){
  const run=data.results[index]
  requireMatch(run?.qty===spec.qty&&run.price===spec.price&&Array.isArray(run.steps))
  const n=run.steps.length
  requireMatch(run.issue===''?n===spec.steps.length:n<spec.steps.length&&(run.issue===spec.steps[n]||(!n&&run.issue==='setup')))
  for(const [i,step] of run.steps.entries()){
   const action=spec.steps[i],posted=['post','repost'].includes(action)
   const rules={posted:posted?'Документ должен быть проведён':'Проверьте отмену проведения',line:'Сверьте строку документа с контрольными данными',records:posted?'Должно быть ровно одно движение':'После записи или отмены движений быть не должно'}
   if(posted)Object.assign(rules,{receipt:'Нужен активный приход',item:'Проверьте перенос номенклатуры',period:'Период должен совпадать с датой накладной',quantity:'Количество должно совпадать со строкой'})
   requireMatch(step?.action===action&&step.checks&&Object.keys(step.checks).length===Object.keys(rules).length)
   const failed=[]
   for(const [k,msg] of Object.entries(rules)){
    requireMatch(typeof step.checks[k]==='boolean')
    if(!step.checks[k]&&(step.checks.records||['posted','line','records'].includes(k)))failed.push(msg)
   }
   rows.push({action,failed})
  }
  if(run.issue)rows.push({action:run.issue,failed:['Тест остановлен. Откройте сообщения 1С, исправьте ошибку и запустите задание повторно.']})
 }
 return rows
}
function importRun(player,raw){
 const c=player.course,rows=verifyRun(raw,c.runAttempt)
 const ok=rows.every(r=>!r.failed.length)
 const eligible=braceCore.slice(0,6).every(x=>completedBrace(player,x))&&levels.A1.sources.every(k=>c.read.includes(k))
 const before=player.xp
 if(eligible){
  for(const x of braceCore.slice(6)){
   if(completedBrace(player,x))continue
   c.history.push({id:x.test,ok,external:true,time:Date.now()})
   if(!ok)break
   c.braceChecks=[...new Set([...(c.braceChecks||[]),...x.checks.map((_,j)=>x.test+'-'+j)])]
   if(!c.done.includes(x.test)){
    c.done.push(x.test);player.xp+=rewards.basic;player.gold+=Math.ceil(rewards.basic/5)
   }
  }
 }
 if(ok)delete c.runAttempt
 return {rows,ok,eligible,earned:player.xp-before}
}

function operationalResult(raw,token,task){
 const {runner}=planFor(task,null,token)
 const {results:r}=readResult(raw,token,task,runner)
 const rows=[],add=(ok,label)=>rows.push({ok,label})
 const invalid=()=>{throw Error('Неполный отчёт по оперативному учёту. Повторите проверку.')}
 if(runner==='warehouses'){
  const errors={schema:'Проверьте Склады и ПриоритетыСкладов по O11',setup:'Три прихода должны дать 21 штуку',post:'Не удалось провести продажу 16 штук',records:'Проверьте склад, сумму, товар, период и направление расхода'}
  if(!r||!Array.isArray(r.rows)||r.rows.length!==3)invalid()
  if(r.issue!==''){
   if(!Object.hasOwn(errors,r.issue))invalid()
   add(false,errors[r.issue])
   return rows
  }
  for(const [i,[qty,price,priority,sold]] of [[10,10000,3,10],[5,11000,1,5],[6,11500,2,1]].entries()){
   const x=r.rows[i]
   if(!x||x.qty!==qty||x.price!==price||x.priority!==priority||![x.sold,x.cost].every(Number.isFinite))invalid()
   add(x.sold===sold&&x.cost===sold*price,'Склад '+(i+1)+' · списано '+x.sold+' шт. на '+x.cost+' ₽, ожидается '+sold+' шт. на '+sold*price+' ₽')
  }
  if(!Number.isFinite(r.balance))invalid()
  add(r.balance===5,'Осталось '+r.balance+' шт. из 21, должно остаться 5')
  return rows
 }
 if(runner!=='stock'||!Array.isArray(r)||r.length!==2||r[0]?.scenario!=='sale'||r[1]?.scenario!=='shortage')invalid()
 const [sale,short]=r
 for(const x of r){
  if(x.issue==='setup'){
   add(false,task==='before'?'Проверьте оба прихода и ресурс Сумма по G09':'Проверьте приход 10 штук по G06'+(task==='service'?' и признак услуги по O01':''))
   return rows
  }
  if(x.initial!==10)invalid()
 }
 add(true,'Начальный остаток 10 шт.')
 for(const step of ['post','repost','unpost']){
  if(sale.issue===step){
   add(false,actionNames[step]+' прервано. Проверьте режим блокировок'+(task==='before'?', ресурс Сумма':'')+' и сообщения в 1С.')
   break
  }
  const check=sale[step],expected=step==='unpost'?10:task==='before'&&step==='post'?5:0
  if(!Number.isFinite(check?.balance)||typeof check.movements!=='boolean')invalid()
  if(task==='before'){
   const cost=(10-expected)*160
   if(!Number.isFinite(check.cost))invalid()
   add(check.cost===cost,actionNames[step]+' · сумма расхода '+check.cost+' ₽, ожидается '+cost+' ₽')
  }
  add(check.movements&&check.balance===expected,actionNames[step]+' · остаток '+check.balance+' шт., ожидается '+expected+
    (check.movements?'':step==='unpost'?' · остались движения или признак проведения':' · проверьте товар, период, направление и сумму количеств'+(task==='service'?' без доставки':'')))
 }
 if(!['','post','repost','unpost'].includes(sale.issue)||!['','allowed','post','shortage'].includes(short.issue))invalid()
 if(short.issue===''&&short.refused!==true)invalid()
 add(short.issue==='',short.issue===''?'Продажа 11 из 10 отклонена с сообщением о нехватке 1 шт.':short.issue==='allowed'?'Продажа 11 из 10 прошла. Проверьте суммирование строк и Отказ.':'Отказ из-за нехватки не подтверждён. Проверьте ошибки 1С и сообщение с названием товара и количеством по образцу G08.')
 return rows
}

// Контрольные примеры G14–G17, G28 и отдельных требований ОУ 2 и 15.
const batchProfiles={
 fifo:['FIFO',['fifo']],lifo:['LIFO',['lifo']],lots:['FIFO и LIFO',['fifo','lifo']],
 policy:['Смена метода списания',['switch']],fridges:['Партии и политика',['switch']],
 manualLot:['Выбор партии в накладной',['manualLot','limit']],
 costs:['Распределение доставки',['costs']],itemCosts:['Затраты по позиции',['itemCosts']]
}
function batchResult(raw,token,task){
 const {results}=readResult(raw,token,task,'batches')
 const scenarios=batchProfiles[task][1],rows=[]
 const check=(ok,label)=>rows.push({ok,label})
 const validate=ok=>{if(!ok)throw Error('Неполный отчёт v6. Повторите проверку по файлу задания.')}
 const errors={
  schema:'Проверьте измерения и ресурсы. Если подходят несколько регистров, укажите имя в форме 1С.',
  setup:'Проверьте создание товара и начальные данные в 1С.',
  policy:'Проверьте независимый регистр УчетнаяПолитикаПредприятия и ресурс МетодСписанияСебестоимости.',
  receipt:'Не удалось провести поступления. Проверьте движения по партиям.',
  sale:'Проведение расходной накладной прервано. Проверьте реквизиты и сообщение в 1С.',
  records:'Не удалось прочитать движения. Сверьте поля регистра с уроком.',
  extra:'Проверьте документ ДополнительныеЗатраты, его реквизиты и проведение.',
  limit:'Отказ по выбранной партии не подтверждён. Нужны сообщение о нехватке с названием товара и отказ от проведения.',
  allowed:'Из первой партии с остатком 10 продано 11. Проверьте отбор по партии.'
 }
 validate(Array.isArray(results)&&results.length===scenarios.length)
 results.forEach((r,i)=>{
  const mode=scenarios[i]
  validate(r?.scenario===mode&&typeof r.issue==='string'&&Array.isArray(r.steps))
  if(r.issue){
   validate(Object.hasOwn(errors,r.issue))
   check(false,errors[r.issue])
   return
  }
  if(mode==='limit'){
   validate(r.refused===true&&r.steps.length===0)
   check(true,'Продажа 11 из первой партии отклонена при достаточном общем запасе')
   return
  }
  if(['costs','itemCosts'].includes(mode)){
   validate([r.first,r.second].every(Number.isFinite)&&typeof r.valid==='boolean'&&!r.steps.length)
   const [a,b]=mode==='costs'?[33.33,66.67]:[100,0]
   check(r.valid,'Движения относятся к месяцу продажи и исходной накладной, количество и выручка не меняются')
   check(r.first===a&&r.second===b,'Затраты по товарам составили '+r.first+' и '+r.second+' ₽. Ожидается '+a+' и '+b+' ₽')
   return
  }
  const expected=mode==='switch'?[[5,0],[0,15]]:mode==='fifo'?[[10,5]]:[[0,15]]
  validate(r.steps.length===expected.length)
  expected.forEach(([a,b],j)=>{
   const x=r.steps[j]
   validate(typeof x?.valid==='boolean'&&[x.qty1,x.qty2,x.sum1,x.sum2].every(Number.isFinite))
   const name=mode==='manualLot'?'Выбранная партия':a?'FIFO':'LIFO'
   check(x.valid,name+' · товар, партия, период и направление расхода')
   for(const [k,q,c] of [[1,a,1000],[2,b,1500]]){
    const qty=x['qty'+k],sum=x['sum'+k]
    check(qty===q&&sum===q*c,name+' · партия '+k+' — списано '+qty+' шт. на '+sum+' ₽, ожидается '+q+' шт. на '+q*c+' ₽')
   }
  })
 })
 return rows
}

const supplyProfiles={
 order:{
  title:'O07 · Закупка под заказ',
  setup:'Создайте ЗаказКлиента, регистры ЗаказыКлиентов и ОстаткиНоменклатуры по O06. ЗаказКлиента укажите в строках прихода и шапке расхода. Реализуйте проведение по O07.',
  story:'Два покупателя заказали по 10 единиц одного товара. Первому закупим 4 по 100 ₽ и 6 по 200 ₽, второму 5 по 300 ₽. Отгрузим первому 5 штук. Сверим количество и стоимость по каждому заказу.',
  reject:'Дополнительная закупка одной штуки для уже обеспеченного первого заказа',
  checks:{firstQty:['Запас первого заказа',5],firstCost:['Стоимость первого запаса, ₽',800],secondQty:['Запас второго заказа',5],secondCost:['Стоимость второго запаса, ₽',1500],firstOpen:['Осталось отгрузить первому',5],secondOpen:['Осталось отгрузить второму',10]}
 },
 kit:{
  title:'G21 · Сборка при продаже',
  setup:'Настройте ВидНоменклатуры со значением Комплект. Создайте ИзменениеСоставаКомплекта, его табличную часть Состав с полями Комплектующая и Количество и регистр СоставКомплекта по G19. Реализуйте расход по G21.',
  story:'На стеллаж нужны 4 стойки, 5 полок и 20 болтов. На складе 8 стоек, 15 полок и 30 болтов. Продадим один стеллаж без предварительной сборки. Сверим остатки.',
  reject:'Продажа стеллажа и ещё 11 болтов из исходного запаса',
  checks:{posts:['Стойки',4],shelves:['Полки',10],bolts:['Болты',10],kits:['Готовые стеллажи',0]}
 },
 properties:{
  title:'G33 · Свойства товаров',
  setup:'Разрешите строковые значения в ПВХ СвойстваОбъектов. Настройте независимый непериодический регистр ЗначенияСвойствОбъектов с измерениями Объект, Свойство и ресурсом ЗначениеСвойства.',
  story:'У двух товаров зададим регион «Север» и «Юг». Изменим первый на «Запад» и повторно прочитаем оба значения. Проверяем хранение свойств. Формы и отчёты в этот тест не входят.',
  checks:{updated:['Регион первого товара обновился',true],isolated:['Регион второго товара сохранился',true]}
 },
 expiry:{
  title:'ОУ 13 · Сроки годности оборудования',
  setup:'Используйте СрокЭксплуатацииДней в Номенклатуре, СрокГодности в днях в строке прихода и дату в ОстаткиНоменклатуры. Документ ВводВЭксплуатацию с табличной частью СписокНоменклатуры переносит оборудование в регистр Оборудование с датами СрокГодности и СрокЭксплуатации.',
  story:'1, 2 и 3 января примем по устройству за 100 ₽ со сроками годности 90, 30 и 1 день. 6 января введём одно в эксплуатацию на 10 дней. Выберите годное устройство с ближайшей датой истечения. Ежемесячное выбытие в этот тест не входит.',
  reject:'Ввод всех трёх устройств 6 января',
  checks:{expiry:['Списано устройство с ближайшим допустимым сроком',true],serviceLife:['Срок эксплуатации отсчитан от даты ввода',true],transfer:['Перенесены количество, сумма и срок годности',true]}
 }
}
function supplyResult(raw,token,task){
 const {results}=readResult(raw,token,task,'supply')
 const {checks,reject}=supplyProfiles[task]
 const errors={schema:'Сверьте объекты конфигурации с описанием и проверьте сообщения 1С.',purchase:'Ошибка проведения прихода. Проверьте реквизиты строк и движения.',sale:'Не удалось провести расход или ввод в эксплуатацию.',records:'Не удалось прочитать движения. Проверьте поля и регистраторов.',refusal:'Отказ не подтверждён. Проверьте причину и сообщение с названием товара.',allowed:'Операция прошла, хотя ожидался отказ.'}
 function validate(ok){if(!ok)throw Error('Неполный отчёт по заданию. Выполните проверку ещё раз.')}
 validate(Array.isArray(results)&&results.length===(reject?2:1))
 const rows=[]
 results.forEach((r,i)=>{
  validate(r?.negative===!!i&&typeof r.issue==='string'&&r.values&&typeof r.values==='object')
  if(r.issue){
   validate(Object.hasOwn(errors,r.issue))
   rows.push({ok:false,label:(i?reject+'. ':'')+errors[r.issue]})
   return
  }
  if(i){
   validate(r.values.refused===true)
   rows.push({ok:true,label:reject+' — получен отказ 1С'})
   return
  }
  for(const [key,[label,expected]] of Object.entries(checks)){
   const actual=r.values[key]
   validate(typeof expected==='number'?Number.isFinite(actual):typeof actual==='boolean')
   rows.push({ok:actual===expected,label:typeof expected==='number'?label+' · получено '+actual+', ожидается '+expected:label})
  }
 })
 return rows
}

const moneyProfiles={
 credit:{
  title:'O14 · Кредитный лимит и просрочка',
  story:'Покупателю доступно 1 000 ₽ на 5 дней. 1 января отгрузим на 600 ₽, 2 января получим 100 ₽. На 3 января проверим две суммы отгрузки в отдельных попытках, 500 и 501 ₽. После допустимой отгрузки внесём ещё 600 ₽. Отдельно проверим продажу на 1 ₽ 8 января при старом долге.',
  setup:'Взаиморасчеты по Контрагенту и РасходнойНакладной. В регистре сведений КредитыПокупателям задайте измерение Контрагент и ресурсы СуммаКредита и СрокКредита. Используйте сообщения по образцу O14 с причиной превышения.',
  checks:{debt:['Долг после первой оплаты',500],limit:['Долг на границе лимита',1000],first:['Долг первой накладной после второй оплаты',0],second:['Долг второй накладной',400]}
 },
 projects:{
  title:'O10 · Очередность оплаты проектов',
  story:'В рублёвом примере два проекта по 600 ₽. Срок второго наступает раньше. Проведём платёж 700 ₽ без выбора проекта, затем ещё 800 ₽. Проверим, как аванс повлияет на новую отгрузку по первому проекту на 400 ₽.',
  setup:'Рублёвый вариант O09–O10. Добавьте справочник Проекты с реквизитом ДатаОплаты, реквизит Проект в оба документа и измерения Контрагент и Проект в регистр Взаиморасчеты. Пустой проект обозначает аванс.',
  checks:{first:['Первый проект после оплаты 700 ₽',500],second:['Второй проект после оплаты 700 ₽',0],advance:['Аванс после второго платежа',300],left:['Долг по новой отгрузке',100],unused:['Остаток аванса',0]}
 },
 'fx-sale':{
  title:'ОУ 14 · Оплата в рублях',
  story:'Выпишем две накладные по 10 единиц разных валют. Курсы при отгрузке 50 и 60 ₽, при оплате 70 и 80 ₽. Проведём платежи 1 100 и 550 ₽. Затем отгрузим ещё на 10 единиц первой валюты по 75 ₽. Проверьте курс на дату каждой операции.',
  setup:'Валюта в шапке расходной накладной. КурсыВалют из каркаса. Взаиморасчеты по измерениям Контрагент и Накладная. Пустая накладная хранит аванс в рублях, задолженность ведётся в валюте накладной.',
  checks:{first:['Остаток первой накладной после 1 100 ₽',0],second:['Остаток второй накладной после 1 100 ₽',5],advance:['Рублёвый аванс',150],left:['Долг в первой валюте после зачёта',8],unused:['Остаток аванса в рублях',0]}
 },
 accepted:{
  title:'ОУ 11 · Приёмка с потерями',
  story:'Из 10 единиц на 100 000 ₽ приняли 8 на 80 000 ₽. Вторую поставку на 50 000 ₽ приняли целиком. В платеже на 90 000 ₽ перечислим накладные в обратном порядке. Ещё одну, более раннюю, на 1 000 ₽ оставим вне списка.',
  setup:'В строках СписокНоменклатуры добавьте КоличествоПолучено и СуммаПолучено. ПриходДенег содержит СписокНакладных с полем Накладная. Измерения регистра Взаиморасчеты — Контрагент и Накладная.',
  checks:{accepted:['Долг по принятой части',80000],full:['Полностью принятая поставка',50000],other:['Долг вне списка',1000],first:['Первая из указанных накладных',0],second:['Вторая из указанных накладных',40000]}
 },
 budget:{
  title:'ОУ 8 · Исполнение бюджета',
  story:'Сложите два плана по 50 000 ₽ с допуском по 10 000 ₽. По одной статье проведём обе накладные, приход и расход денег. Нарастающий факт составит 100 000, 100 001, 120 000 и 120 001 ₽. При превышении выведите предупреждение и разрешите проведение. Последний документ проведём дважды.',
  setup:'Документ Бюджет с полями Период, Подразделение, таблицей Статьи и колонками СтатьяЗатрат, Сумма, Превышение. Справочник СтатьиЗатрат. В каждом документе укажите Подразделение, СтатьяЗатрат и СуммаПоДокументу. В регистре оборотов Бюджет используйте ресурсы СуммаПлан, Превышение, СуммаФакт. Для проверки сообщений используйте «Превышение плана» и «Превышение допуска».',
  checks:{planned:['Суммарный план',100000],margin:['Допуск',20000],actual:['Факт после перепроведения',120001]}
 }
}
function moneyResult(raw,token,task){
 const {results}=readResult(raw,token,task,'money')
 const scenarios=task==='credit'?['credit','over','late']:[task]
 const rows=[]
 const validate=ok=>{if(!ok)throw Error('Неполный отчёт по расчётам. Повторите проверку.')}
 const errors={
  schema:'Проверьте реквизиты и регистры по инструкции в задании.',
  precision:'Поле СуммаКредита должно вмещать 1 000 ₽. Проверьте длину и точность.',
  payment:'Не удалось провести оплату или прочитать долг. Посмотрите сообщение 1С.',
  sale:'Проверьте обработку проведения расходной накладной.',
  boundary:'Сумма ровно на границе кредитного лимита должна проходить.',
  allowed:'Проведение разрешено ошибочно.',
  refusal:'Не удалось подтвердить причину отказа. Сверьте сообщение с образцом O14.',
  budget:'Проверьте проведение четырёх документов и повторный расход денег.',
  records:'Проверьте ресурсы регистра Бюджет и период движений.'
 }
 validate(Array.isArray(results)&&results.length===scenarios.length)
 results.forEach((r,i)=>{
  validate(r?.scenario===scenarios[i]&&typeof r.issue==='string'&&r.values&&typeof r.values==='object')
  const label=i===1?'Превышение суммы на 1 ₽':i===2?'Просрочка 8 января':''
  if(r.issue){
   validate(Object.hasOwn(errors,r.issue))
   rows.push({ok:false,label:(label?label+' · ':'')+errors[r.issue]})
   return
  }
  if(i){
   validate(r.values.refused===true&&Number.isFinite(r.values.debt))
   rows.push({ok:r.values.debt===500,label:label+' — отказ при долге '+r.values.debt+' ₽'})
   return
  }
  for(const [key,[name,target]] of Object.entries(moneyProfiles[task].checks)){
   const actual=r.values[key]
   validate(Number.isFinite(actual))
   rows.push({ok:actual===target,label:name+' · получено '+actual+', ожидается '+target})
  }
  if(task==='budget')for(let j=1;j<=4;j++){
   const warn=r.values['warning'+j],beyond=r.values['beyond'+j]
   validate(typeof warn==='boolean'&&typeof beyond==='boolean')
   const actual=beyond?2:warn?1:0,expected=j===1?0:j===4?2:1
   const words=['нет предупреждения','превышение плана','превышение допуска']
   rows.push({ok:actual===expected&&warn===(j>1),label:[100000,100001,120000,120001][j-1]+' ₽ · '+words[actual]+', ожидается '+words[expected]})
  }
 })
 return rows
}

const detailProfiles={
 round:{title:'G12–G13 · Последняя копейка',
 story:'Мира продала все три ручки. Две купили по 33 ₽, третью за 34 ₽. Спишите по одной в трёх строках одной накладной. При повторном проведении стоимость не должна удваиваться. После отмены верните весь запас.',
 setup:'В регистре остатков ОстаткиНоменклатуры нужны измерение Номенклатура и ресурсы Количество и Сумма. Обработка создаёт обе приходные накладные и одну расходную.',
 checks:Object.fromEntries(['post','repost','unpost'].flatMap((step,i)=>{
  const title=['Проведение','Повторное проведение','Отмена проведения'][i]+' · '
  return [['Valid',i===2?'движений нет':'количество списано верно',true],['Amount','сумма расхода',i===2?0:100],['Qty','остаток в штуках',i===2?3:0],['Balance','остаток в рублях',i===2?100:0]].map(([key,label,target])=>[step+key,[title+label,target]])
 }))},
 'print-sale':{title:'G18 · Печать накладной',
 story:'У Миры товар записан дважды. Одна штука по 100 ₽ и ещё две по 140 ₽. В печатной форме объедините строки товара, выведите суммарное количество, простое среднее двух цен и полную сумму. Исключите товары других накладных.',
 setup:'В модуле менеджера РасходнойНакладной нужна экспортная процедура Печать(Ссылка, ТабДок). В одной строке выведите наименование и три числа в отдельных ячейках без единиц измерения. Предел примера — 500 строк и 100 столбцов. Проверяем значения в строке, расположение колонок и оформление проверьте сами.',
 checks:{rows:['Строк с товаром',1],filtered:['Нет товара из другой накладной',true],quantity:['Количество 3',true],price:['Средняя цена 120 ₽',true],amount:['Сумма 380 ₽',true]}},
 lock:{title:'G11 · Два покупателя на один запас',
 story:'Два купца одновременно покупают по шесть единиц одного товара. В наличии десять. Разрешите одну продажу и отклоните вторую без движений.',
 setup:'Используйте регистр ОстаткиНоменклатуры с измерением Номенклатура и ресурсом Количество. В двух сеансах откройте одну и ту же копию базы.',
 checks:{posted:['Проведено расходных накладных',1],clean:['Списано 6 штук, у второй накладной нет движений',true],registrars:['Регистраторов активных движений',2],balance:['Остаток в штуках',4]}}
}
function detailResult(raw,token,task){
 const result=readResult(raw,token,task,'detail').results
 const errors={number:'Укажите полный номер одной проведённой приходной накладной.',receipt:'Проверьте приход одной строкой на 10 штук и его движение.',drafts:'Нужны ровно две расходные накладные позже прихода, каждая с одной строкой на 6 штук.',setup:'Проверьте создание товара и приходных накладных.',post:'Проверьте проведение расходной накладной.',repost:'Проверьте повторное проведение.',unpost:'Проверьте отмену проведения.',print:'Проверьте экспорт процедуры Печать и размер табличного документа.'}
 if(!result||Array.isArray(result)||typeof result.issue!=='string'||!result.values||typeof result.values!=='object'||Array.isArray(result.values))throw Error('Повреждены результаты проверки.')
 if(result.issue){
  if(!Object.hasOwn(errors,result.issue))throw Error('Неизвестный этап проверки.')
  return [{ok:false,label:errors[result.issue]}]
 }
 return Object.entries(detailProfiles[task].checks).map(([key,[name,target]])=>{
  const value=result.values[key]
  if(typeof value!==typeof target)throw Error('В отчёте отсутствует показатель «'+name+'» или неверен его тип.')
  const ok=value===target
  return {ok,label:name+(typeof target==='number'?' — '+value+(ok?'':' (ожидается '+target+')'):'')}
 })
}

// Номера соответствуют разделам оперативного учёта учебного свода 03.11.2021.
// Здесь указаны отдельные приёмы, применимые в билете.
const practiceGuide={
 receipt:['G06',[]],stock:['G08',[1,2,3,4,6,7,9,10,12,13,15]],before:['G09',[3,4,12,13]],
 service:['O01',[1,2,3,4,7,15]],dispatch:['O11',[4]],lots:['G14',[1,3,7,15]],
 policy:['G15',[1,7,15]],manualLot:['G14',[2]],costs:['G28',[15]],itemCosts:['G28',[15]],
 order:['O07',[12]],kit:['G19',[6,10]],properties:['G30',[6,9,10,12]],expiry:['G16',[13]],
 credit:['O14',[16]],projects:['O09',[5]],'fx-sale':['G25',[14]],accepted:['G22',[11]],budget:['G08',[8]],
 round:['G12',[3,4,12,13]],'print-sale':['G18',[]],lock:['G11',[]]
}
const practiceAliases={after:'stock',expense:'dispatch',priority:'dispatch',fridges:'policy'}
function rememberPractice(c,task,ok,version){
 const key=practiceAliases[task]||task
 if(!Object.hasOwn(practiceGuide,key)&&!Object.hasOwn(ledgerProfiles,key)&&!Object.hasOwn(payrollProfiles,key)&&!Object.hasOwn(processProfiles,key)&&!Object.hasOwn(formProfiles,key))return
 ;(c.practiceResults??={})[key]={ok,version,time:Date.now()}
}

// Печать 1С получает раздел билета, когда приняты все его проверки.
// Проверка форм в 1С скрыта: код готов, включается этим флагом.
let formChecksOpen=false
function sealTasks(n,k){
 if(k==='F'&&!formChecksOpen)return []
 if(k==='O')return Object.keys(practiceGuide).filter(t=>practiceGuide[t][1].includes(n))
 const [name,profiles]={B:['ledger',ledgerProfiles],R:['payroll',payrollProfiles],P:['process',processProfiles],F:['forms',formProfiles]}[k]||[]
 return name&&Object.hasOwn(profiles,name+'-ticket-'+n)?[name+'-ticket-'+n]:[]
}
const sealed=(n,k)=>(s.course.seals??[]).includes(n+'-'+k)
const checksPassed=(n,k)=>sealTasks(n,k).filter(t=>s.course.practiceResults?.[t]?.ok).length
function sealNote(n,k){
 return sealed(n,k)?'Печать 1С уже стоит на билете.':'За верный отчёт раздел билета получит печать 1С и +'+rewards.practice+' XP.'
}
function claimSeals(player){
 const c=player.course,fresh=[]
 for(let n=1;n<17;n++)for(const k of ['O','B','R','P','F']){
  const tasks=sealTasks(n,k)
  if(!tasks.length||(c.seals??[]).includes(n+'-'+k)||!tasks.every(t=>c.practiceResults?.[t]?.ok))continue
  ;(c.seals??=[]).push(n+'-'+k);fresh.push(n+'-'+k)
  player.xp+=rewards.practice;player.gold+=Math.ceil(rewards.practice/5)
 }
 return fresh
}

// Свод от 03.11.2021, разделы бухгалтерского учёта. Номера абзацев
// привязаны к локальной текстовой выгрузке с учётом строк таблиц.
const ledgerCases=[
 [111,'Сроки годности','B09 B10','Примите две пачки йогурта по 90 и 110 ₽ со сроками 10 и 30 января. Продайте одну без указания срока. Складов нет.','По количеству уходит первая пачка. Дт «Прибыли и убытки» Кт «Товары» на 100 ₽. Остаётся одна пачка за 100 ₽ со сроком годности до 30 января. В отчёте распределите общую стоимость пропорционально количеству. Попытка продать ещё две должна завершиться отказом.'],
 [256,'Реклама по проектам','B04 B06','Укажите в расходной накладной проект и склад. Отразите документом «Затраты» несколько сумм рекламы за день по проектам. Один документ затрат введите до продаж.','При продаже контролируйте наличие на выбранном складе, среднюю стоимость считайте по компании. Пустой проект продажи недопустим. Затраты относятся к проекту текущего дня даже при вводе до первой продажи. Сверьте продажи и расходы в отчёте.'],
 [361,'Валютный долг','B11 B12 B13','Создайте договоры в разных валютах. Введите отгрузки и частичную оплату. Для отдельной проверки переоцените долг в 10 единиц при изменении курса с 10 до 12 ₽.','Сначала погасите договор с наибольшим рублёвым долгом. Переоценка через «Операцию» увеличивает рублёвый долг со 100 до 120 ₽ при неизменных 10 единицах. Проверьте и снижение курса. В отчёте отберите валюту и раскройте документы.'],
 [520,'Две организации','B14 B15 B16','Документом «КупляПродажа» передайте товар между собственными организациями со сменой склада. Проверьте отдельно продавца и покупателя.','У продавца отразите расход по партии на его складе и выручку. У покупателя отразите поступление по цене закупки. Общий склад не объединяет балансы организаций. Сверьте суммы внутренних продаж.'],
 [589,'Редкие товары','B07 B08','Оприходуйте одинаковые товары по разным ценам с отдельными инвентарными номерами. Введите номер вручную при продаже. Попробуйте продать этот же экземпляр ещё раз.','Контроль наличия идёт по номеру, себестоимость — средняя по всем номерам товара. Повторно списать выбывший номер нельзя. В отчёте сопоставьте номер, себестоимость и цену продажи.'],
 [721,'Партии на складах','B04 B06 G14','В строках прихода задайте склады. В шапке расхода выберите один склад и оставьте выбор партии алгоритму. Проверьте год с FIFO и год с LIFO.','При недостатке на выбранном складе остаток другого склада не спасает продажу. Метод един на год. Стоимость списывается по партиям поступления. Сверьте количество на складах с отчётом.'],
 [812,'Договоры в евро','B11 B12','Для покупателя оформите договоры с разными датами окончания и несколько отгрузок в рублях и евро. Укажите курс вручную. Введите неполную оплату, затем попытайтесь переплатить.','Сначала договор с ближайшим окончанием, внутри него самая ранняя непогашенная накладная. Переплата в рублях запрещена. Остаток в евро при нулевом рублёвом долге закрывается вручную. Исключите выбор чужого договора.'],
 [940,'Продажи сотрудников','B07 B08 G30','Оформите по одной единице в строке с разными инвентарными номерами. Измените стоимость одного номера через «Операцию», затем продайте его и укажите сотрудника.','Спишите изменённую учётную стоимость конкретного номера. В отличие от билета № 5 усреднения по номерам здесь нет. В отчёте проверьте сотрудника, его свойство, инвентарный номер, себестоимость и продажу.'],
 [1050,'Вознаграждение агента','B17 B18','Проведите две продажи со склада, одну через агента и одну напрямую. Укажите валюту агента и курс на дату продажи. Выплату оформите вручную.','Себестоимость определяется по средней на складе. Агент получает 20% разницы между продажей и себестоимостью только своих позиций. Проверьте рубли и валюту, долг на дату и отказ при нехватке.'],
 [1112,'Потери в пути','B03 B06','Отправьте товар со склада. Оформите частичные прибытия по одной отправке, попробуйте добавить неотправленный товар. Оставшуюся потерю спишите через «Операцию».','Единичная стоимость при прибытии сохраняется. Нельзя принять чужой товар. В отчёте о потерях отделите прочие списания со счёта «Товары в пути» от прибытия.'],
 [1242,'Задержки поставок','B03 B06','Оформите отправления с плановыми датами. Введите на их основании прибытия в срок, позже срока и вне периода отчёта.','В отчёт попадают только фактические прибытия внутри периода с положительной просрочкой. Задержка считается в днях от плана. Не используйте дату отправления для отбора.'],
 [1381,'Компьютеры и детали','B04 B06','Отразите одной продажей готовый компьютер и комплектующие. Сравните результаты при разных складах готовых товаров.','Себестоимость компьютера считается по складу на счёте «Товары», комплектующих — по позиции на счёте «Материалы» без склада. Сверьте обе проводки списания и общую выручку.'],
 [1533,'Продажа комплектов','B06 G19','Задайте состав без вложенных комплектов с уникальной принадлежностью деталей. Продайте комплект без предварительной сборки.','Списываются компоненты по спецификации и средней стоимости на складе. В отчёте продажи и себестоимость должны относиться к комплекту.'],
 [1647,'Нестандартная сборка','B06 G19','Создайте документ «Сборка» с двумя складами. Соберите по эталону, затем измените количество одной детали. Повторите при дефиците.','Материалы со склада списания передаются в основное производство, готовые товары поступают на склад выпуска. При нехватке нужен отказ. Изменённый состав попадает в нестандартные сборки.'],
 [1737,'Характеристики и партии','B02 B06 G30 G31','Задайте свойства товара через план видов характеристик. Купите две партии, выберите склад в расходной накладной и сравните годовые методы FIFO и LIFO.','Учитывайте партию на конкретном складе. При недостатке на нём требуется отказ. Перегруппируйте отчёт продаж по выбранной характеристике и сверьте общий итог.'],
 [1856,'Испорченный товар','B03 B04 G14','Примите две партии, вручную отразите порчу части товара. Проведите продажу годного остатка и спишите испорченное через «Операцию».','Годовой метод определяет порядок партий. Испорченный запас недоступен для продажи. При одинаковой корреспонденции списания и продажи отчёт должен разделить их количество и суммы.']
]

const ledgerSteps={
 receipt:['Поступление',1,1,200,0,200,1,1],
 post:['Первая продажа',1,0,100,110,100,0,1],
 repost:['Перепроведение',1,0,100,110,100,0,1],
 second:['Вторая продажа',0,1,100,110,0,0,0],
 undo:['Отмена второй продажи',0,0,0,0,100,0,1]
}
const ledgerIssues={
 serial:'Проверьте справочник ИнвентарныеНомера, реквизит ИнвентарныйНомер и проведение приходной накладной.',
 adjust:'Проверьте, что документ Операция может записываться и является регистратором регистра Управленческий.',
 register:'Создайте регистр бухгалтерии Управленческий и обновите конфигурацию базы.',
 receipt:'Проверьте реквизит СрокГодности, проведение приходной накладной и её связь с регистром.',
 analytics:'Проверьте субконто Номенклатура и СрокиГодности на счёте Товары и ресурсы регистра.',
 post:'Первая продажа не прошла. Проверьте остатки на момент документа и сообщение 1С.',
 repost:'Не удалось перепровести продажу. Проверьте удаление старых движений.',
 second:'Вторая пачка должна оставаться доступной после перепроведения.',
 undo:'Не удалось отменить вторую продажу. Проверьте удаление движений.',
 shortage:'Проведение завершилось ошибкой. Для подтверждения отказа нужно сообщение с наименованием товара и словами «не хватает» или «недостаточно».',
 allowed:'Продажа двух пачек при остатке в одну проведена. Проверьте условие отказа.'
}
function ledgerResult(raw,token,task){
 const {results}=readResult(raw,token,task,'ledger')
 if(ledgerProfiles[task]?.batches)return ledgerBatchResult(results,task)
 if(ledgerProfiles[task]?.spec)return ledgerSpecResult(results,ledgerProfiles[task].spec)
 const fail=()=>{throw Error('Неполный отчёт по проводкам. Повторите проверку в 1С.')}
 if(!Object.hasOwn(ledgerProfiles,task)||!results||Array.isArray(results)||typeof results.issue!=='string'||!results.values||typeof results.values!=='object'||Array.isArray(results.values))fail()
 const {issue,values}=results,rows=[]
 const serial=task!=='ledger-ticket-1',adjusted=task==='ledger-ticket-8'
 if(issue&&!Object.hasOwn(ledgerIssues,issue))fail()
 const keys=['early','late','amount','revenue','balance','earlyLeft','lateLeft']
 const labels=['количество по раннему сроку','количество по позднему сроку','сумма по счёту Товары','выручка','стоимость остатка','остаток по раннему сроку','остаток по позднему сроку']
 if(serial){
  labels[0]='количество по первому номеру'
  labels[1]='количество по второму номеру'
  labels[5]='остаток по первому номеру'
  labels[6]='остаток по второму номеру'
 }
 for(const [step,[title,...expected]] of Object.entries(ledgerProfiles[task].steps)){
  const v=values[step]
  if(issue&&!Object.hasOwn(values,step))break
  if(typeof v?.valid!=='boolean'||keys.some(k=>!Number.isFinite(v[k])))fail()
  const errors=[]
  if(!v.valid)errors.push('проверьте корреспонденцию счетов, товар и значения субконто')
  keys.forEach((k,i)=>{if(v[k]!==expected[i])errors.push(labels[i]+' — '+v[k]+', ожидается '+expected[i])})
  if(['post','repost','second'].includes(step)&&v.amount!==expected[2])errors.push(adjusted?'используйте остаток по выбранному номеру с учётом ручной проводки':serial?'рассчитайте среднюю по всем экземплярам товара':'определите среднюю по всем срокам товара')
  if(errors.length)rows.push({ok:false,label:title+' · '+errors.join('. ')})
  else rows.push({ok:true,label:title+' · по счёту Товары '+v.amount+' ₽, выручка '+v.revenue+' ₽, осталось '+(v.earlyLeft+v.lateLeft)+' шт. на '+v.balance+' ₽'})
 }
 const advice=serial?{
  analytics:'Проверьте субконто Номенклатура и ИнвентарныеНомера на счёте Товары и ресурсы регистра.',
  second:'Второй номер должен остаться доступным после продажи первого.',
  allowed:'Повторная продажа уже списанного номера прошла. Проверяйте наличие по номеру.'
 }:{}
 rows.push({ok:!issue,label:issue?(advice[issue]||ledgerIssues[issue]):'При нехватке товара получен отказ с сообщением'})
 return rows
}

function serialSteps(adjusted){
 const first=adjusted?50000:51000,second=adjusted?52000:51000,initial=adjusted?100000:102000
 return {
  receipt:['Поступление',1,1,initial,0,initial,1,1],
  ...(adjusted?{adjust:['После операции · приход и новый остаток',1,1,initial,0,102000,1,1]}:{}),
  post:['Продажа первого номера',1,0,first,70000,second,0,1],
  repost:['Перепроведение',1,0,first,70000,second,0,1],
  second:['Продажа второго номера',0,1,second,adjusted?75990:75890,0,0,0],
  undo:['Отмена второй продажи',0,0,0,0,second,0,1]
 }
}
const ledgerProfiles={
 'ledger-ticket-1':{version:10,steps:ledgerSteps},
 'ledger-ticket-5':{version:11,steps:serialSteps(false)},
 'ledger-ticket-6':{version:12,batches:true},
 'ledger-ticket-8':{version:11,steps:serialSteps(true)},
 'ledger-ticket-15':{version:12,batches:true},
 'ledger-ticket-16':{version:12,batches:true}
}

// Контрольные данные G14–G17. Размеры долей выбраны для различения
// общего партионного учёта и расчёта внутри выбранного склада.
function ledgerBatchResult(results,task){
 const spoil=task==='ledger-ticket-16',globalLots=task==='ledger-ticket-6'
 const issues={
  register:ledgerIssues.register,
  policy:'Проверьте годовой регистр УчетнаяПолитикаПредприятия и ресурс МетодСписанияСебестоимости.',
  setup:spoil?'Не удалось создать товар.':'Не удалось создать товар или склады.',
  receipt:spoil?'Проверьте проводки прихода и состояние Неиспорченный.':'Проверьте приход с разными складами в строках.',
  analytics:'Проверьте ресурсы регистра и виды субконто на счёте Товары.',
  spoil:'Проверьте документ Операция, состояния товара и движение между ними.',
  post:'Не удалось провести продажу 15 единиц. Проверьте остатки и выбор партий.',
  repost:ledgerIssues.repost,
  undo:'Проверьте отмену расходной накладной.',
  restore:'После отмены должно быть возможно снова провести расход.',
  prepare:'Не удалось создать накладную на 12 единиц.',
  shortage:ledgerIssues.shortage,
  allowed:spoil?'Недопустимая продажа 12 единиц. Годных осталось только 11.':'Продано 12 единиц при остатке на складе 11. Проверьте отбор по складу.'
 }
 const labels={first:'первая партия, шт.',second:'вторая партия, шт.',cost1:'сумма первой партии',cost2:'сумма второй партии',revenue:'выручка',available:spoil?'годные, шт.':'на выбранном складе, шт.',other:spoil?'испорченные, шт.':'на другом складе, шт.',balance:'общая стоимость остатка'}
 const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)
 const fail=()=>{throw Error('Неполный отчёт по партиям. Запустите оба метода в обработке ещё раз.')}
 if(!object(results))fail()
 const rows=[]
 for(const mode of ['fifo','lifo']){
  const run=results[mode],prefix=mode.toUpperCase()+' · '
  if(!object(run)||!object(run.values)||typeof run.issue!=='string'||(run.issue&&!Object.hasOwn(issues,run.issue)))fail()
  const first=mode==='lifo'?0:globalLots?10:6,second=15-first
  const sale=[first,second,first*1000,second*1500,30000,11,4,40000-first*1000-second*1500]
  const steps={
   receipt:['Первый приход',10,0,10000,0,0,spoil?30:26,spoil?0:4,40000],
   receipt2:['Второй приход',0,20,0,30000,0,spoil?30:26,spoil?0:4,40000],
   ...(spoil?{spoil:['Остатки после порчи',10,0,10000,0,0,26,4,40000]}:{}),
   post:['Продажа',...sale],repost:['Перепроведение',...sale],
   undo:['Отмена',0,0,0,0,0,26,4,40000],restore:['Повторное проведение после отмены',...sale]
  }
  for(const [key,[title,...expected]] of Object.entries(steps)){
   if(run.issue&&!Object.hasOwn(run.values,key))break
   const v=run.values[key]
   if(!object(v)||typeof v.valid!=='boolean')fail()
   const errors=[]
   if(!v.valid)errors.push('проверьте счета и субконто проводки')
   Object.entries(labels).forEach(([k,label],i)=>{
    if(!Number.isFinite(v[k]))fail()
    if(v[k]!==expected[i])errors.push(label+' — '+v[k]+', ожидается '+expected[i])
   })
   if(key==='post'&&v.first!==first)errors.push(globalLots?'стоимость считают по партиям всей компании':spoil?'исключите испорченные единицы до выбора партий':'выбирайте партии только на складе продажи')
   const ok=!errors.length
   rows.push({ok,label:prefix+title+' · '+(ok?(key==='spoil'?'26 годных, 4 испорченных':(v.first+v.second)+' шт. на '+(v.cost1+v.cost2)+' ₽') :errors.join('. '))})
  }
  rows.push({ok:!run.issue,label:prefix+(run.issue?issues[run.issue]:'Получен отказ при попытке продать 12 единиц из 11 доступных')})
 }
 return rows
}

// Версия 13. Обработка возвращает проводки, игра сравнивает их с этим образцом.
// Строка образца: [дебет, кредит, метки аналитики, сумма, количества и валюта].
const PL='ПрибылиУбытки',GOODS='Товары',BUYERS='Покупатели',WAY='ТоварыВПути'
const ledgerSpecs={
 2:{
  story:['На складе «Основной» 4 единицы на 400 ₽, на другом складе 6 на 800 ₽.','Документ «Затраты» отнесёт 500 ₽ на первый проект и 300 ₽ на второй. Его проведём до первой продажи дня.','Продадим 3 штуки по 300 ₽ с выбранного склада по первому проекту.','Попробуем продать больше остатка склада и продать без проекта. Оба раза нужен отказ.'],
  setup:'Справочники Склады и Проекты. В расходной накладной реквизиты Склад и Проект в шапке. Документ Затраты с табличной частью, в ней Проект и Сумма. На счёте ПрибылиУбытки аналитика по проекту, на счёте Товары — Номенклатура и Склады.',
  steps:{costs:['Затраты по проектам',[PL,'ОбщехозяйственныеЗатраты','project',500],[PL,'ОбщехозяйственныеЗатраты','project2',300]],
   sale:['Продажа по проекту',[PL,GOODS,'item main project',360,{qc:3}],[BUYERS,PL,'project',900]]},
  refusals:{shortage:'Продажа 2 штук при остатке 1 на выбранном складе',project:'Продажа без проекта'},
  hints:{sale:'Себестоимость — средняя по компании: 1 200 / 10 = 120 ₽ за штуку. Остаток проверяйте на складе.'}
 },
 3:{
  story:['У покупателя два договора в разных валютах, курсы 60 и 80 ₽. По каждому отгрузим товар на 100 единиц валюты.','Оплатим 11 000 ₽. Сначала закрывается договор с большим рублёвым долгом.','У второго покупателя долг 10 единиц по курсу 10 ₽. Курс вырастет до 12, затем упадёт до 9 ₽. После каждого изменения запустим корректировку.','Попробуем принять на 1 ₽ больше долга. Нужен отказ.'],
  setup:'Справочник Договоры подчинён Контрагентам, реквизит Валюта. В расходной накладной Контрагент и Договор, суммы в валюте договора. Документ ПриходДенег или ПКО с реквизитами Контрагент и СуммаПоДокументу. На счёте Покупатели субконто Контрагенты и Договоры. Валютный ресурс СуммаВал. Корректировка — документ КорректировкаЗадолженности или обработка с тем же именем. У обработки в модуле объекта нужна экспортная функция СформироватьОперацию(Дата), которая возвращает ссылку на документ «Операция».',
  steps:{saleUsd:['Отгрузка по первому договору',[BUYERS,PL,'client usd',6000,{cd:100}]],
   saleEur:['Отгрузка по второму договору',[BUYERS,PL,'client eur',8000,{cd:100}]],
   pay:['Оплата 11 000 ₽',['Касса',BUYERS,'client eur',8000,{cc:100}],['Касса',BUYERS,'client usd',3000,{cc:50}]],
   rise:['Рост курса с 10 до 12 ₽',[BUYERS,PL,'debtor contract',20,{cd:0}]],
   fall:['Падение курса с 12 до 9 ₽',[PL,BUYERS,'debtor contract',30,{cc:0}]]},
  refusals:{over:'Оплата 3 001 ₽ при долге 3 000 ₽'},
  hints:{pay:'Сортируйте договоры по рублёвому долгу по убыванию.',rise:'Меняется только рублёвая сумма, валютная остаётся прежней.',fall:'При падении курса меняются местами дебет и кредит, сумма положительная.'}
 },
 4:{
  story:['Продавец получит на склад 2 плаща по 100 ₽, позже 3 по 120 ₽.','Раньше на этот же склад придёт партия покупателя, а продавец получит ещё одну партию на другом складе. Обе брать нельзя.','«КупляПродажа» передаст 4 плаща по 150 ₽ со сменой склада, партии по FIFO.','Попробуем передать ещё 2 штуки, когда у продавца на складе осталась 1. Нужен отказ.'],
  setup:'Справочники Организации и Склады. В регистре измерение Организация. На счёте Товары субконто Номенклатура, Склады и Партии. Партия — приходная накладная или КупляПродажа. В приходной накладной реквизиты Организация и Склад. В документе КупляПродажа шапка: ОрганизацияПоставщик, ОрганизацияПокупатель, СкладПоставщик, СкладПокупатель, табличная часть СписокНоменклатуры.',
  steps:{receipt:['Первая партия продавца',[GOODS,'Поставщики','item main lot1 seller',200,{qd:2}]],
   receipt2:['Вторая партия продавца',[GOODS,'Поставщики','item main lot2 seller',360,{qd:3}]],
   deal:['Купля-продажа',[PL,GOODS,'item main lot1 seller',200,{qc:2}],[PL,GOODS,'item main lot2 seller',240,{qc:2}],[BUYERS,PL,'seller',600],[GOODS,'Поставщики','item other deal buyer',600,{qd:4}]]},
  refusals:{shortage:'Передача 2 штук при остатке продавца 1'},
  hints:{deal:'Партии отбирайте сразу по организации и складу продавца. Покупатель приходует товар по цене сделки, партией становится сам документ.'}
 },
 7:{
  story:['Накладная № 1 на 5 000 ₽ по договору с поздним сроком, курс 40.','Накладные № 2 на 10 000 ₽ и № 3 на 4 000 ₽ по договору с ранним сроком, курсы 50 и 40.','Оплатим 12 000 ₽, потом 4 000 ₽ по курсу 50.','Попробуем принять 3 001 ₽ при долге 3 000 ₽. Нужен отказ.'],
  setup:'Справочник Договоры подчинён Контрагентам, реквизит ДатаОкончания или СрокДействия. В расходной накладной Контрагент, Договор и КурсЕвро. Документ ПриходДенег или ПКО с реквизитами Контрагент, СуммаПоДокументу и КурсЕвро. На счёте Покупатели субконто Контрагенты, Договоры и ДокументыОтгрузки. Ресурс Сумма в рублях, СуммаВЕвро или СуммаВал в евро.',
  steps:{bill1:['Накладная № 1',[BUYERS,PL,'client late bill1',5000,{cd:125}]],bill2:['Накладная № 2',[BUYERS,PL,'client early bill2',10000,{cd:200}]],bill3:['Накладная № 3',[BUYERS,PL,'client early bill3',4000,{cd:100}]],
   pay:['Оплата 12 000 ₽',['Касса',BUYERS,'client early bill2',10000,{cc:200}],['Касса',BUYERS,'client early bill3',2000,{cc:40}]],
   pay2:['Оплата 4 000 ₽',['Касса',BUYERS,'client early bill3',2000,{cc:40}],['Касса',BUYERS,'client late bill1',2000,{cc:40}]]},
  refusals:{over:'Оплата 3 001 ₽ при долге 3 000 ₽'},
  hints:{pay:'Сначала срок договора, внутри договора дата накладной. Накладная № 1 самая старая, но её договор заканчивается позже.',pay2:'Евро считайте по курсу документа оплаты. Хвост в евро закрывают вручную.'}
 },
 9:{
  story:['На выбранном складе 5 плащей на 17 500 ₽, на другом 5 на 25 000 ₽.','Продадим через агента 2 плаща по 5 000 ₽. Курс валюты агента менялся: 50, затем 60, позже 75 ₽.','Продадим ещё 1 плащ без агента.','Попробуем продать 3 при остатке 2. Нужен отказ.'],
  setup:'В расходной накладной реквизиты Склад и Агент. Агент — ссылка на справочник, где есть реквизит Валюта. Курсы в регистре КурсыВалют. На счёте Агенты одно субконто с агентом и валютный учёт, ресурс СуммаВал. На счёте Товары субконто Номенклатура и Склады.',
  steps:{agent:['Продажа через агента',[PL,GOODS,'item main',7000,{qc:2}],[BUYERS,PL,'',10000],[PL,'Агенты','agent',600,{cc:10}]],
   direct:['Продажа без агента',[PL,GOODS,'item main',3500,{qc:1}],[BUYERS,PL,'',5000]]},
  refusals:{shortage:'Продажа 3 штук при остатке 2 на складе'},
  hints:{agent:'20% берут с разницы между продажей и себестоимостью: (10 000 − 7 000) × 0,2. Курс — на дату документа, 60 ₽.',direct:'Без агента третьей проводки быть не должно.'}
 },
 10:{
  story:['На складе 12 единиц на 1 800 ₽. Отправим 6. Одновременно с другого склада уедет такой же товар по другой цене.','Примем 4 единицы по первой отправке. Потерю одной запишем «Операцией».','Попробуем отправить 7 при остатке 6, принять 2 при оставшейся в пути 1 и принять товар, который не отправляли. Нужны три отказа.'],
  setup:'Документ Отправление с реквизитом СкладОтправитель или Склад. Документ Прибытие с реквизитами СкладПолучатель и ДокументОтправления. В обоих табличная часть с полями Номенклатура и Количество. На счёте Товары субконто Номенклатура и Склады, на счёте ТоварыВПути — Номенклатура и документ отправления.',
  steps:{send:['Отправление',[WAY,GOODS,'item main trip',900,{qd:6,qc:6}]],arrive:['Прибытие',[GOODS,WAY,'item target trip',600,{qd:4,qc:4}]]},
  refusals:{shortage:'Отправка 7 штук при остатке 6',excess:'Прибытие 2 штук, когда в пути 1',alien:'Прибытие неотправленного товара'},
  hints:{arrive:'Цена берётся из той отправки, что указана в документе: 900 / 6 = 150 ₽.'}
 },
 11:{
  story:['Отправим 10 единиц на 2 000 ₽ с плановой датой прибытия.','До прибытия запишем «Операцией» потерю одной единицы.','Введём «Прибытие» на основании отправления, на 2 дня позже плана.','Попробуем отправить 3 при остатке 2. Нужен отказ.'],
  setup:'Документ Отправление с реквизитами СкладОтправитель и ОжидаемаяДатаПрибытия, при необходимости СкладПолучатель. Табличная часть с полями Номенклатура и Количество. У документа Прибытие ввод на основании Отправления, реквизит со ссылкой на отправление. На счёте Товары субконто Номенклатура и Склады, на счёте ТоварыВПути — Номенклатура и документ отправления.',
  steps:{send:['Отправление',[WAY,GOODS,'item main trip',2000,{qd:10,qc:10}]],arrive:['Прибытие на основании',[GOODS,WAY,'item target trip',1800,{qd:9,qc:9}]]},
  refusals:{shortage:'Отправка 3 штук при остатке 2'},
  hints:{arrive:'Приходуйте остаток счёта «Товары в пути» по отправлению. Потерянная единица из него уже вычтена.'}
 },
 12:{
  story:['На складе 2 компьютера на 40 000 ₽, на другом складе 3 на 75 000 ₽. На счёте «Материалы» 10 мониторов на 50 000 ₽.','Одной накладной продадим компьютер за 30 000 ₽ и 3 монитора по 7 000 ₽.','Попробуем продать 2 компьютера при остатке 1 и 8 мониторов при остатке 7. Нужны два отказа.'],
  setup:'В перечислении ВидыНоменклатуры значения Компьютер и Комплектующая, у номенклатуры реквизит ВидНоменклатуры. В расходной накладной Склад в шапке. На счёте Товары субконто Номенклатура и Склады, на счёте Материалы — Номенклатура.',
  steps:{sale:['Продажа компьютера и мониторов',[PL,GOODS,'computer main',20000,{qc:1}],[PL,'Материалы','part',15000,{qc:3}],[BUYERS,PL,'',51000]]},
  refusals:{computer:'Продажа 2 компьютеров при остатке 1 на складе',part:'Продажа 8 мониторов при остатке 7'},
  hints:{sale:'Компьютер оценивают по складу, монитор — по всей компании.'}
 },
 13:{
  story:['Комплект состоит из двух деталей А и одной детали Б. На складе 10 А по 100 ₽ и 5 Б по 500 ₽, на другом складе А дороже.','Продадим 3 комплекта по 1 000 ₽ двумя строками, 1 и 2.','Попробуем продать ещё 3, деталей не хватит. Нужен отказ.','Попробуем добавить деталь А во второй комплект. В регистре она должна остаться только в одном.'],
  setup:'В перечислении ВидыНоменклатуры значения Комплект и Комплектующая. Независимый регистр сведений СоставКомплектов с полями Комплект, Деталь или Комплектующая и Количество. В расходной накладной Склад в шапке. На счёте Товары субконто Номенклатура и Склады, на счёте ПрибылиУбытки — Номенклатура для комплекта.',
  steps:{sale:['Продажа комплектов',[PL,GOODS,'a main kit',600,{qc:6}],[PL,GOODS,'b main kit',1500,{qc:3}],[BUYERS,PL,'kit',3000]]},
  refusals:{shortage:'Продажа комплектов при нехватке деталей',unique:'Одна деталь в двух комплектах'},
  hints:{sale:'Списывайте детали, а комплект записывайте аналитикой счёта «Прибыли и убытки». Иначе отчёт по комплектам не собрать.'}
 },
 14:{
  story:['Эталон: 2 детали А и 1 деталь Б на комплект. На складе списания А по 100 ₽, Б по 300 ₽. На другом складе А дороже.','Соберём 2 комплекта по эталону, 4 А и 2 Б.','Соберём ещё 2 с лишней деталью Б.','Запросим 13 А при остатке 12. Нужен отказ.'],
  setup:'В перечислении ВидыНоменклатуры значения Комплект и Товар. Независимый регистр сведений СоставКомплектов с полями Комплект, Деталь и Количество. Документ Сборка: Комплект, Количество, СкладОтправитель, СкладПолучатель, табличная часть с полями Номенклатура и Количество. На счёте Материалы субконто Номенклатура и Склады.',
  steps:{standard:['Сборка по эталону',['ОсновноеПроизводство','Материалы','a main',400,{qc:4}],['ОсновноеПроизводство','Материалы','b main',600,{qc:2}],[GOODS,'ОсновноеПроизводство','kit other',1000,{qd:2}]],
   changed:['Сборка с изменённым составом',['ОсновноеПроизводство','Материалы','a main',400,{qc:4}],['ОсновноеПроизводство','Материалы','b main',900,{qc:3}],[GOODS,'ОсновноеПроизводство','kit other',1300,{qd:2}]]},
  refusals:{shortage:'Сборка из 13 деталей А при остатке 12 на складе'},
  hints:{changed:'На комплект ушло 1,5 детали Б вместо одной. Это нестандартная сборка.'},
  kinds:{standard:/^стандарт/i,changed:/^нестандарт/i}
 }
}
for(const n of Object.keys(ledgerSpecs))ledgerProfiles['ledger-ticket-'+n]={version:13,spec:ledgerSpecs[n]}

const ledgerLabels={item:'товар',main:'склад операции',other:'склад получателя',project:'первый проект',project2:'второй проект',client:'покупатель',debtor:'покупатель',usd:'первый договор',eur:'второй договор',contract:'договор',
 lot1:'первая партия',lot2:'вторая партия',deal:'документ сделки как партия',seller:'организация-продавец',buyer:'организация-покупатель',early:'договор с ранним сроком',late:'договор с поздним сроком',bill1:'накладная № 1',bill2:'накладная № 2',bill3:'накладная № 3',
 agent:'агент',trip:'документ отправления',target:'склад получателя',computer:'компьютер',part:'монитор',kit:'комплект',a:'деталь А',b:'деталь Б'}
const accountNames={[PL]:'Прибыли и убытки',[WAY]:'Товары в пути',ОсновноеПроизводство:'Основное производство',ОбщехозяйственныеЗатраты:'Общехозяйственные затраты'}
const ledgerQuantities={qd:'количество по дебету',qc:'количество по кредиту',cd:'валюта по дебету',cc:'валюта по кредиту'}
const rounded=x=>Math.round(x*100)/100
const entryName=(dt,ct)=>'Дт «'+(accountNames[dt]||dt)+'» Кт «'+(accountNames[ct]||ct)+'»'

// Возвращает список расхождений между проводками документа и образцом.
function compareEntries(rows,expected){
 const errors=[],pairs=new Map(),pair=(dt,ct)=>dt+'|'+ct
 for(const [dt,ct,need,sum,amounts={}] of expected){
  const labels=need?need.split(' '):[]
  const all=rows.filter(r=>r.dt===dt&&r.ct===ct)
  const found=all.filter(r=>{const own=r.k.split(' ').map(x=>x.slice(2));return labels.every(x=>own.includes(x))})
  const name=entryName(dt,ct)+(labels.length?' ('+labels.map(x=>ledgerLabels[x]).join(', ')+')':'')
  pairs.set(pair(dt,ct),(pairs.get(pair(dt,ct))||0)+sum)
  if(!found.length){errors.push(all.length?name+' — нет строки с такой аналитикой':'нет проводки '+name);continue}
  const total=k=>rounded(found.reduce((n,r)=>n+r[k],0))
  if(total('sum')!==sum)errors.push(name+' — сумма '+total('sum')+', ожидается '+sum)
  for(const [k,v] of Object.entries(amounts))if(total(k)!==v)errors.push(name+' — '+ledgerQuantities[k]+' '+total(k)+', ожидается '+v)
 }
 const seen=new Map()
 for(const r of rows)seen.set(pair(r.dt,r.ct),(seen.get(pair(r.dt,r.ct))||0)+r.sum)
 for(const [key,sum] of seen){
  if(!pairs.has(key))errors.push('лишняя проводка '+entryName(...key.split('|'))+' на '+rounded(sum))
  else if(!errors.length&&rounded(sum)!==rounded(pairs.get(key)))errors.push('лишние строки '+entryName(...key.split('|')))
 }
 return errors
}
function ledgerSpecResult(results,spec){
 const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)
 const fail=()=>{throw Error('Неполный отчёт по билету. Запустите задание в обработке ещё раз.')}
 const run=x=>{if(!object(x)||![x.issue,x.step,x.detail].every(v=>typeof v==='string'&&v.length<=300))fail();return x}
 if(!object(results))fail()
 const main=run(results.main),rows=[]
 if(!object(main.values))fail()
 const actions={register:ledgerIssues.register,setup:'Не удалось подготовить пример',post:'Документ не проведён',repost:'Не удалось перепровести документ',undo:'Не удалось отменить проведение',restore:'Документ не проводится после отмены',revalue:'Корректировка задолженности не выполнена',manual:'Не удалось записать «Операцию»',basis:'Не работает ввод на основании'}
 if(main.issue&&!Object.hasOwn(actions,main.issue))fail()
 for(const [key,[title,...expected]] of Object.entries(spec.steps)){
  if(main.issue&&(!Object.hasOwn(main.values,key)||key===main.step))break
  const v=main.values[key]
  if(!object(v)||!Array.isArray(v.rows)||v.rows.length>200||!v.rows.every(r=>object(r)&&[r.dt,r.ct,r.k].every(x=>typeof x==='string'&&x.length<=500)&&['sum','qd','qc','cd','cc'].every(k=>Number.isFinite(r[k]))))fail()
  const errors=compareEntries(v.rows,expected)
  const kind=spec.kinds?.[key],marks=v.rows.flatMap(r=>r.k.split(' ')).map(x=>x.slice(3)).filter(x=>/стандарт/i.test(x))
  if(kind&&marks.length&&!marks.every(x=>kind.test(x)))errors.push('тип сборки определён неверно — '+marks[0])
  if(errors.length&&spec.hints?.[key])errors.push(spec.hints[key])
  if(!['rise','fall'].includes(key)){
   if(['repost','undo','restore'].some(k=>typeof v[k]!=='boolean'))fail()
   if(!v.repost)errors.push('после перепроведения проводки другие, проверьте удаление старых движений')
   if(!v.undo)errors.push('после отмены проведения остались проводки')
   if(!v.restore)errors.push('после отмены и нового проведения проводки другие')
  }
  rows.push({ok:!errors.length,label:title+' · '+(errors.length?errors.join('. '):'проводки верны')})
 }
 if(main.issue){
  const title=spec.steps[main.step]?.[0]
  rows.push({ok:false,label:(title?title+' · ':'')+actions[main.issue]+(main.detail?'. '+main.detail:'')})
  return rows
 }
 for(const [key,title] of Object.entries(spec.refusals)){
  const r=run(results[key])
  const issue=r.issue==='allowed'?(key==='unique'?'деталь записана в оба комплекта, сделайте её измерением регистра':'документ проведён, а должен быть отказ')
   :r.issue==='message'?'документ не проведён, но нет понятного сообщения'+(['over','project'].includes(key)?'':' с названием товара')+(r.detail?'. '+r.detail:'')
   :r.issue?'проверка прервана. '+(r.detail||actions[r.issue]||r.issue):''
  rows.push({ok:!issue,label:title+' · '+(issue||(key==='unique'?'не допускается':'получен отказ'))})
 }
 return rows
}

// Версия 14. Расчётные задачи. Строка образца: [сотрудник, вид расчёта, результат, особенности].
// eur — сумма в евро, s — сторно, any — сумма не сверяется, abs — знак не важен, zero — строки может не быть.
const payTypes={salary:'Оклад',tariff:'Оплата по тарифу',bonus:'Премия',trip:'Командировка',sick:'Больничный',leave:'Отпуск',absence:'Невыход',extra:'Надбавка',fixed:'Фиксированная сумма',lunch:'Компенсация за обеды',repair:'Компенсация на ремонт',phone:'Компенсация связи',reward:'Поощрение',overtime:'Сверхурочные',custom:'Вид расчёта, созданный пользователем',debt:'Долг перед сотрудником',recalc:'Запись о перерасчёте'}
const payPeople={a:'первый сотрудник',b:'второй сотрудник',c:'третий сотрудник',d:'сотрудник другого подразделения',m:'начальник'}
const payrollSpecs={
 1:{title:'Оклад и премия за стаж',
  story:['Оклад обоих сотрудников 44 000 ₽. С 15 апреля первому поднимут до 66 000 ₽.','Первый работает с 16 по 30 апреля, второй весь месяц.','Первый принят 1 ноября 2018 года, до этого у него 10 месяцев стажа. Второй принят в 2010 году.','Шкала премии по годам стажа: до 1 — 5%, от 1 до 3 — 10%, от 3 — 15%.'],
  setup:'Виды расчёта Оклад и Премия. СведенияОСотрудниках с ресурсом Оклад. ШкалаПремий с полями СтажОт и СтажДо в годах и ресурсом Процент. У физлица реквизиты ДатаПриема и НачальныйСтаж. Начальный стаж задаётся в днях. Если в имени реквизита есть «Месяцев» или «Лет», обработка запишет его в этих единицах.',
  steps:{april:['Апрель',['a','salary',22000],['b','salary',44000],['a','bonus',2200],['b','bonus',6600]]},
  hints:{april:'Оклад берут на начало расчётного месяца: 44 000 × 11 / 22. К дням с даты приёма прибавьте начальный стаж.'},skip:'кнопку «Рассчитать»'},
 2:{title:'Оклад меняется внутри месяца',
  story:['Оклад 44 000 ₽, с 15 апреля 66 000 ₽. График задан подразделению.','Начислим оклад за апрель и премию 10%.','Проверим долг перед сотрудником, затем выплатим 10 000 ₽ и проверим его снова.'],
  setup:'Виды расчёта Оклад и Премия. СведенияОСотрудниках с ресурсом Оклад. Процент премии в поле Размер. Регистр накопления ВзаиморасчетыССотрудниками вида «Остатки» с измерением Сотрудник и ресурсом Сумма. Документ ЗарплатаКВыплате с табличной частью: Сотрудник и Сумма.',
  steps:{april:['Апрель',['a','salary',56000],['a','bonus',5600]],debt:['Долг после начисления',['a','debt',61600]],paid:['Долг после выплаты',['a','debt',51600]]},
  hints:{april:'44 000 × 10 / 22 + 66 000 × 12 / 22. Каждому окладу нужна своя запись с периодом действия.',debt:'В долг входят и оклад, и премия.'},skip:'автозаполнение документа выплаты'},
 3:{title:'Командировка и сторно',
  story:['Сотрудник работает в двух подразделениях. В основном оклад 40 000 ₽ в феврале, 42 000 ₽ в марте и 44 000 ₽ с апреля.','С 8 по 13 апреля командировка по шестидневке.','В мае введём ещё одну командировку, за 15 и 16 апреля.'],
  setup:'Виды расчёта Оклад и Командировка, командировка вытесняет оклад. Измерения регистра расчёта — Сотрудник и Подразделение, оба базовые. Справочник ГрафикиРаботы. Обработка создаст «Пятидневка» и «Шестидневка» или возьмёт предопределённые элементы с этими именами.',
  steps:{april:['Апрель',['a','salary',34000],['a','trip',12000]],may:['Май и командировка задним числом',['a','salary',44000],['a','salary',-4000,{s:true}],['a','trip',null,{any:true}]]},
  hints:{april:'База только по основному месту: 82 000 / 328 часов = 250 ₽, умножить на 48 часов. Оклад за 17 дней из 22.',may:'Оклад за два дня апреля отменяет сторно-запись из ПолучитьДополнение(), результат с минусом.'},skip:'вечерние часы'},
 4:{title:'Смены и премия руководителя',
  story:['Две смены «сутки через двое», тариф 100 и 150 ₽ за час. В марте начислим тариф начальнику, двум его сотрудникам и сотруднику чужого подразделения.','В апреле начислим начальнику премию 10%.','Создадим новый вид расчёта, скопировав настройки «Оплаты по тарифу», и начислим его.','Перепроведём март. Премия должна попасть в перерасчёт.'],
  setup:'Виды расчёта ОплатаПоТарифу и ПремияРуководителю или Премия. Справочник ГрафикиРаботы, обработка создаст «Смена1» и «Смена2». Регистр сведений ТарифныеСтавки с измерением-графиком и ресурсом Ставка. В строке начисления есть поле графика. Реквизит плана видов расчёта СпособРасчета. У премии ведущий вид — тариф, в регистре дополнительных начислений добавлен перерасчёт.',
  steps:{march:['Март',['m','tariff',26400],['a','tariff',26400],['b','tariff',36000],['c','tariff',26400]],bonus:['Премия начальника',['m','bonus',6240]],custom:['Новый вид расчёта',['a','custom',24000]],recalc:['Перерасчёт',['a','recalc',1]]},
  hints:{march:'Тариф зависит от смены: 11 суток по 24 часа × 100 и 10 суток × 150.',bonus:'10% от 26 400 + 36 000. Оплата самого начальника и чужого подразделения в базу не входит.',custom:'Выбирайте алгоритм по реквизиту СпособРасчета, а не по предопределённому имени.'},skip:'изменение тарифа внутри месяца'},
 5:{title:'Шкала окладов и продажи',
  story:['Для каждого подразделения своя шкала. Первый сотрудник работает с 1 по 15 апреля, второй весь месяц.','Продажи подразделения за март — 60 000 и 30 000 ₽. Есть продажи другого подразделения и других месяцев.','Начислим первому надбавку 2%.'],
  setup:'Виды расчёта Оклад и Надбавка. Регистр сведений ШкалаОкладов: Подразделение, ЧасовОт, ЧасовДо и ресурс Оклад или Ставка. Процент надбавки в поле Размер. Продажи берутся из регистра бухгалтерии: Дт Покупатели Кт ПрибылиУбытки с субконто-подразделением. Нужен документ Операция.',
  steps:{april:['Апрель',['a','salary',1250],['b','salary',3000],['a','extra',1800]]},
  hints:{april:'Ступень шкалы ищут по отработанным часам: 88 часов — 2 500 ₽, затем 2 500 × 88 / 176. Надбавка — 2% от 90 000 за март.'},skip:'штраф за опоздание'},
 6:{title:'Отпуск водителя',
  story:['Три месяца начисляем 10 000 ₽ и надбавку 5% от оплат пассажиров за прошлый месяц.','Апрель целиком в отпуске.','Перепроведём март. Отпуск должен попасть в перерасчёт.'],
  setup:'Виды расчёта ФиксированнаяСумма, Надбавка и Отпуск. Справочник Автомобили. Константы или регистр без измерений: ФиксированнаяСумма и ПроцентНадбавки. Оборотный регистр накопления ОплатыПассажиров: измерение Сотрудник, ресурс Сумма. В регистре ГрафикиРаботы ресурс Дни. У отпуска базовые и ведущие виды — все остальные, в регистре добавлен перерасчёт.',
  steps:{march:['Март',['a','fixed',10000],['a','extra',16000]],leave:['Отпуск',['a','leave',22000]],recalc:['Перерасчёт отпуска',['a','recalc',1]]},
  hints:{march:'5% от оплат февраля, 320 000 ₽.',leave:'16 000 + 22 000 + 26 000 = 64 000 за 64 рабочих дня, 1 000 ₽ в день. В апреле 22 рабочих дня.'},skip:'перерасчёт надбавки после исправления оплат'},
 7:{title:'Табель и командировка',
  story:['Табели за февраль, март и апрель заполнит обработка. С 8 по 12 апреля в табеле «8К», 22 апреля пусто.','Оклад 40 000 ₽, с марта 42 000, с 1 апреля 44 000. С 15 апреля 66 000 ₽.','Начислим оклад и командировку.'],
  setup:'Виды расчёта Оклад и Командировка. Документ Табель с подразделением в шапке и строками: Сотрудник и поля от День1 до День31. В строковое поле пишется «8» или «8К». Если поля числовые, добавьте в строку ВидРасчета, как в уроке R21. Месяц табеля в реквизите ПериодРегистрации.',
  steps:{april:['Апрель',['a','salary',32000],['a','trip',10000]]},
  hints:{april:'Часы берите из табеля: явка 128, командировка 40. Ставка командировки 82 000 / 328 рабочих часов = 250 ₽.'}},
 8:{title:'Две валюты и сверхурочные',
  story:['Март отработан полностью, апрель с 1 по 15. Ставка по шкале: до 60 часов 12,5 $, до 130 — 25 $, выше — 35 $.','В плане на апрель 6 сверхурочных часов.','Курсы 60 ₽ за доллар и 75 ₽ за евро действуют с 25 апреля. Документ от 30 апреля.'],
  setup:'Виды расчёта ОплатаПоТарифу и Сверхурочные. Регистр сведений ШкалаСтавок: Подразделение, ЧасовОт, ЧасовДо, Ставка. Регистр сведений ПланСверхурочных: Сотрудник, месяц типа Дата, ресурс Часов. В справочнике Валюты предопределённые USD и EUR или Доллар и Евро. В регистрах расчёта ресурс Результат в долларах и ещё один с «EUR» или «Евро» в имени.',
  steps:{april:['Апрель',['a','tariff',2200,{eur:1760}],['a','overtime',315,{eur:252}]]},
  hints:{april:'88 × 25 = 2 200 $. Средняя ставка марта 5 880 / 168 = 35 $, за сверхурочные 6 × 35 × 1,5. В евро умножьте на 60 / 75.'}},
 9:{title:'Больничный через два месяца',
  story:['Оклад за декабрь 63 000 ₽, за январь 69 000, за февраль 60 000 ₽.','В феврале одной строкой введём больничный с 25 января по 10 февраля.'],
  setup:'Виды расчёта Оклад и Больничный, больничный вытесняет оклад. СведенияОСотрудниках с ресурсом Оклад. В регистре ГрафикиРаботы ресурс Дни.',
  steps:{february:['Февраль',['a','salary',42000],['a','salary',-15000,{s:true}],['a','sick',33000]]},
  hints:{february:'Больничный разбейте на январь и февраль: 5 + 6 дней по 63 000 / 21 = 3 000 ₽. Пять дней январского оклада отмените сторно-записью.'}},
 10:{title:'Обеды и невыход',
  story:['Тариф 220 ₽ за час. 9 и 10 апреля сотрудник не вышел.','Начислим тариф, невыход и компенсацию за обеды.','В мае введём невыход за 16 апреля.'],
  setup:'Виды расчёта ОплатаПоТарифу, Невыход и КомпенсацияЗаОбеды. Невыход вытесняет тариф. Ставка в поле Размер строки начисления. В регистре ГрафикиРаботы ресурсы Часы и Дни.',
  steps:{april:['Апрель',['a','tariff',35200],['a','absence',0],['a','lunch',1600]],may:['Май и невыход задним числом',['a','tariff',40480],['a','tariff',-1760,{s:true}],['a','absence',0]]},
  hints:{april:'160 × 220 = 35 200. Обед: 5% — 1 760, делим на 22 рабочих дня и умножаем на 20 отработанных.',may:'Восемь часов апрельского тарифа отменяет сторно-запись.'}},
 11:{title:'Табель и невыход',
  story:['В табеле за апрель 20 дней явки, 9 и 10 апреля стоит «Н».','Ставка 250 ₽, с 12 апреля 280 ₽.','Начислим тариф, невыход и премию 10%.'],
  setup:'Виды расчёта ОплатаПоТарифу, Невыход и Премия. СведенияОСотрудниках с ресурсом Оклад или ТарифнаяСтавка. Документ Табель: подразделение в шапке, в строках Сотрудник и поля от День1 до День31. В строковое поле пишется «8» или «Н». Если поля числовые, добавьте в строку ВидРасчета. Процент премии в поле Размер.',
  steps:{april:['Апрель',['a','tariff',40000],['a','absence',0],['a','bonus',4000]]},
  hints:{april:'160 часов из табеля × 250 ₽. Ставка берётся на начало месяца, премия — 10% от 40 000.'}},
 12:{title:'Тысяча часов и прогул',
  story:['Первый водитель работает с января по июль по 200 ₽ за час. С 15 июня ставка 300 ₽.','Компенсацию 10% запросим в мае, июне и июле. Порог в 1 000 часов он пройдёт в июне.','Второй водитель прогуляет 10 и 11 июня.'],
  setup:'Виды расчёта ОплатаПоТарифу, Прогул или Невыход и Компенсация или КомпенсацияНаРемонт. Прогул вытесняет тариф. СведенияОСотрудниках с тарифной ставкой. Процент компенсации в поле Размер. Накопленные часы в регистре остатков, его имя любое.',
  steps:{may:['Май',['a','tariff',36800],['a','repair',0,{zero:true}]],june:['Июнь',['a','tariff',32000],['a','repair',3200],['b','tariff',28800],['b','absence',10000,{abs:true}]],july:['Июль',['a','tariff',55200],['a','repair',0,{zero:true}]]},
  hints:{may:'К концу мая накоплено 872 часа, компенсации ещё нет.',june:'872 + 160 = 1 032 часа, порог пройден. Прогул оставляет 18 дней тарифа и штраф 5 000 ₽ за день.',july:'После выплаты 1 000 часов списаны. Осталось 32, вместе с июлем 216.'}},
 13:{title:'Продажи бригады',
  story:['Бригада продала за первый квартал на 300 000 ₽. Есть продажи декабря, апреля и другой бригады.','Начислим тариф 250 ₽ за час, надбавки 2% и 3%, а сотруднику другой бригады 10%.','Начальнику начислим премию 20%.'],
  setup:'Виды расчёта ОплатаПоТарифу, Надбавка и ПремияРуководителю или Премия. Справочник Бригады или Подразделения. Оборотный регистр накопления Продажи: измерение-бригада и ресурс Сумма. Ставка и проценты в поле Размер.',
  steps:{april:['Апрель',['a','tariff',44000],['a','extra',6000],['b','extra',9000],['c','extra',50000],['m','bonus',1800]]},
  hints:{april:'База надбавки — весь прошлый квартал. Премия — 20% от наибольшей надбавки в своей бригаде, 9 000 ₽.'}},
 14:{title:'Недельный табель',
  story:['Обработка проведёт табели на каждую неделю апреля. Первый сотрудник пропустит 4 дня.','Оклады в подразделении 44 000, 24 000 и 40 000 ₽. С 15 апреля первому поднимут до 66 000 ₽.','Начислим оклады, а первому премию 5% от окладов подразделения.'],
  setup:'Виды расчёта Оклад и Премия. СведенияОСотрудниках с ресурсом Оклад. Документ Табель или НедельныйТабель: ПериодС и ПериодПо, в строках Сотрудник и флажки от Д1 до Д7. Процент премии в поле Размер. Подразделение — базовое измерение.',
  steps:{april:['Апрель',['a','salary',36000],['b','salary',24000],['c','salary',40000],['d','salary',50000],['a','bonus',5000]]},
  hints:{april:'44 000 × 18 / 22 = 36 000. База премии — 100 000 ₽ по всему подразделению, без чужого сотрудника.'}},
 15:{title:'Больничный при сменах',
  story:['Сотрудник работает сутки через двое. За март начислим оклад 42 000 и поощрение 4 200 ₽.','Оклад апреля 30 000 ₽. С 8 по 12 апреля больничный.'],
  setup:'Виды расчёта Оклад, Больничный и Поощрение. Больничный вытесняет оклад, его базовые виды — оклад, больничный и поощрение. Справочник ГрафикиРаботы, обработка создаст «Смена1» и «Пятидневка». Ресурсы графика Часы и Дни. Сумма поощрения в поле Размер.',
  steps:{march:['Март',['a','salary',42000],['a','reward',4200]],april:['Апрель',['a','salary',24000],['a','sick',11000]]},
  hints:{april:'База 46 200 ₽ на 21 рабочий день марта по пятидневке, 2 200 ₽ в день, пять дней. Из десяти смен апреля две выпали.'},skip:'диаграмму Ганта'},
 16:{title:'Компенсация связи и перерасчёт',
  story:['Первым документом начислим оклад 44 000 ₽ за 16–30 апреля.','Вторым — компенсацию связи, 50 ₽ за отработанный день.','Перепроведём первый документ. Компенсация должна попасть в перерасчёт.'],
  setup:'Виды расчёта Оклад и КомпенсацияСвязи или Компенсация. Первоначальный оклад в поле Размер. Константа или ресурс регистра без измерений КомпенсацияСвязи. Ресурсы графика Часы и Дни. У компенсации базовый и ведущий вид — оклад, в регистре дополнительных начислений добавлен перерасчёт.',
  steps:{salary:['Оклад',['a','salary',22000]],phone:['Компенсация',['a','phone',550]],recalc:['Перерасчёт',['a','recalc',1]]},
  hints:{salary:'44 000 × 88 / 176 часов.',phone:'11 отработанных дней по 50 ₽. Дни берите из базы.'},skip:'кнопку перерасчёта в отчёте'}
}
const payrollProfiles={}
for(const n of Object.keys(payrollSpecs))payrollProfiles['payroll-ticket-'+n]={version:14,spec:payrollSpecs[n]}

const payName=(e,t)=>t==='recalc'||t==='debt'?payTypes[t]:(payTypes[t]||'«'+t.replace(/^=/,'').replaceAll('_',' ')+'»')+' ('+(payPeople[e]||'посторонний сотрудник')+')'
function comparePay(rows,expected){
 const errors=[],used=new Set()
 for(const [e,t,sum,o={}] of expected){
  const row=rows.find(r=>r.e===e&&r.t===t&&r.s===Boolean(o.s)),name=payName(e,t)+(o.s?', сторно':'')
  if(!row){if(!o.zero)errors.push('нет начисления '+name);continue}
  used.add(row)
  if(o.any)continue
  const got=rounded(o.abs?Math.abs(row.sum):row.sum)
  if(t==='recalc'){if(got!==sum)errors.push('после изменения ведущего документа запись о перерасчёте не появилась');continue}
  if(Math.abs(got-sum)>.02)errors.push(name+' — '+got+', ожидается '+sum)
  if(o.eur!==undefined&&Math.abs(row.eur-o.eur)>.02)errors.push(name+' — '+rounded(row.eur)+' €, ожидается '+o.eur)
 }
 for(const r of rows)if(!used.has(r)&&rounded(r.sum)!==0)errors.push('лишнее начисление '+payName(r.e,r.t)+(r.s?', сторно':'')+' на '+rounded(r.sum))
 return errors
}
const payrollIssues={register:'В конфигурации нет регистров расчёта',setup:'Не удалось подготовить пример',post:'Документ не проведён',repost:'Не удалось перепровести документ',undo:'Не удалось отменить проведение',restore:'Документ не проводится после отмены'}
function payrollResult(raw,token,task){
 const {results}=readResult(raw,token,task,'payroll'),spec=payrollProfiles[task]?.spec
 const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)
 const fail=()=>{throw Error('Неполный отчёт по расчётам. Запустите задание в обработке ещё раз.')}
 const main=results?.main,rows=[]
 if(!spec||!object(main)||![main.issue,main.step,main.detail].every(v=>typeof v==='string'&&v.length<=300)||!object(main.values)||main.issue&&!Object.hasOwn(payrollIssues,main.issue))fail()
 for(const [key,[title,...expected]] of Object.entries(spec.steps)){
  if(main.issue&&(!Object.hasOwn(main.values,key)||key===main.step))break
  const v=main.values[key]
  if(!object(v)||!Array.isArray(v.rows)||v.rows.length>200||!v.rows.every(r=>object(r)&&[r.e,r.t].every(x=>typeof x==='string'&&x.length<=200)&&typeof r.s==='boolean'&&['n','sum','eur'].every(k=>Number.isFinite(r[k]))))fail()
  const errors=comparePay(v.rows,expected)
  if(errors.length&&spec.hints[key])errors.push(spec.hints[key])
  if(!['debt','paid','recalc'].includes(key)){
   if(['repost','undo','restore'].some(k=>typeof v[k]!=='boolean'))fail()
   if(!v.repost)errors.push('после перепроведения начисления другие')
   if(!v.undo)errors.push('после отмены проведения остались начисления')
   if(!v.restore)errors.push('после отмены и нового проведения начисления другие')
  }
  rows.push({ok:!errors.length,label:title+' · '+(errors.length?errors.join('. '):'верно')})
 }
 if(main.issue){
  const title=main.step==='sheet'?'Табель':spec.steps[main.step]?.[0]
  rows.push({ok:false,label:(title?title+' · ':'')+payrollIssues[main.issue]+(main.detail?'. '+main.detail:'')})
 }
 return rows
}

// Версия 15. Бизнес-процессы. Точка: [название, отдел, должность, особенности].
// who — персональная задача, all — групповая точка. route — этапы, массив внутри — параллельные ветки.
const processDepts={Б:'Бухгалтерия',П:'Отдел продаж',З:'Отдел закупок',В:'Отдел внедрения'}
const processStaff=text=>text.split(', ').flatMap(row=>{
 const [post,dept,...names]=row.split(' ')
 return names.map(n=>processDepts[dept]?[n,processDepts[dept],post.replaceAll('_',' ')]:[n,'',''])
})
const bookkeeping='Кассир Б Васина Мишина, Бухгалтер Б Мишина Кротов, Гл._бухгалтер Б Иванов'
const processSpecs={
 1:{title:'Заявка, оплата и отгрузка',staff:bookkeeping+', Начальник_отдела П Хабибулин, Менеджер П Галкин Палкин Малкин, Кладовщик П Залкинд Лоханкина, Менеджер З Рахимов Мансуров, Кладовщик З Жупиков, - - Петров',
  points:{order:['Заявка покупателя',{dept:'П',post:'Менеджер'}],pay:['Получение оплаты',{who:'Петров'}],ship:['Отгрузка',{post:'Кладовщик',all:true}],check:['Сверка взаиморасчётов',{post:'Бухгалтер'}]},
  route:['order',['pay','ship'],'check'],
  runs:[['direct','Сначала оплата','order pay ship ship ship check'],['reverse','Сначала отгрузка','order ship ship ship pay check']],
  hint:'Ветки начинает точка разделения, а закрывает слияние. «Отгрузка» групповая, у неё заполнена только должность.'},
 5:{title:'Оплата и документы',staff:bookkeeping+', Начальник_отдела П Хабибулин, Менеджер П Галкин Палкин Малкин, Кладовщик П Залкинд Лоханкина, Менеджер З Рахимов, Кладовщик З Жупиков',
  points:{order:['Заявка покупателя',{dept:'П',post:'Менеджер'}],pay:['Получение оплаты',{post:'Бухгалтер'}],docs:['Оформление документов',{dept:'Б'}],give:['Выдача товаров',{post:'Кладовщик'}]},
  route:['order',['pay','docs'],'give'],
  runs:[['direct','Сначала оплата','order pay docs give'],['reverse','Сначала документы','order docs pay give']],
  hint:'«Любой сотрудник бухгалтерии» — это отдел без должности. Выдачу открывает слияние двух веток.'},
 10:{title:'Аванс',staff:bookkeeping+', Начальник_отдела З Онопко, Менеджер З Бельдыев Рахимов Мансуров Васина, Кладовщик З Мансуров Халиков Петров, Кладовщик П Петров',
  points:{ask:['Заявка на аванс',{dept:'З'}],approve:['Утверждение аванса',{who:'Иванов'}],give:['Выдача аванса',{dept:'Б'}]},
  route:['ask','approve','give'],runs:[['direct','Весь маршрут','ask approve give']],
  hint:'«Любой сотрудник» отдела — заполнено только подразделение. Иванов указан исполнителем.'},
 11:{title:'Заказ товара',staff:'Бухгалтер Б Мишина Кротов, Гл._бухгалтер Б Иванов, Начальник_отдела З Онопко, Зам._начальника_отдела З Петренко Коваленко, Менеджер З Бельдыев Рахимов Мансуров, Кладовщик З Жупиков Халиков, Менеджер П Галкин Бельдыев, Кладовщик П Халиков Лоханкина',
  points:{order:['Заказ товара',{dept:'З',post:'Менеджер'}],pay:['Оплата поставщику',{who:'Иванов'}],accept:['Приём товара',{post:'Кладовщик'}]},
  route:['order','pay','accept'],runs:[['direct','Весь маршрут','order pay accept']],
  hint:'Заказ — отдел и должность сразу. В приёме отдел не указан, его видят кладовщики обоих отделов.'},
 12:{title:'Отчёты отдела внедрения',staff:bookkeeping+', Начальник_отдела В Степанов, Руководитель_проекта В Петров Федорова, Ведущий_специалист В Федорова Васин, Специалист В Головлев Кротова Мишин',
  points:{report:['Отчёт о проделанной работе',{dept:'В',all:true}],count:['Начисление зарплаты',{dept:'Б'}],give:['Выплата зарплаты',{who:'Иванов'}]},
  route:['report','count','give'],runs:[['direct','Весь маршрут','report report report report report report report count give']],
  hint:'«Отчёт» — групповая точка с одним подразделением. Семь сотрудников, семь задач.'},
 13:{title:'Отчёты менеджеров',staff:bookkeeping+', Начальник_отдела З Онопко, Менеджер З Бельдыев Рахимов Мансуров, Кладовщик З Жупиков, Начальник_отдела П Хабибулин, Менеджер П Галкин Палкин Малкин, - - Петров',
  points:{report:['Отчёт о проделанной работе',{post:'Менеджер',all:true}],count:['Начисление зарплаты',{who:'Петров'}],give:['Выплата зарплаты',{post:'Кассир'}]},
  route:['report','count','give'],runs:[['direct','Весь маршрут','report report report report report report count give']],
  hint:'«Отчёт» — групповая точка с одной должностью. Менеджеры есть в двух отделах, задач шесть. Кассирам нужна одна общая.'},
 15:{title:'Наличные или банк',staff:bookkeeping+', Начальник_отдела З Онопко, Зам._начальника_отдела З Петренко, Менеджер З Бельдыев Рахимов Мансуров, Кладовщик З Жупиков Сидоров, Менеджер П Галкин Палкин',
  points:{order:['Заказ товара',{dept:'З'}],cash:['Оплата из кассы',{dept:'Б',post:'Кассир'}],bank:['Оплата через банк',{dept:'Б',post:'Бухгалтер'}],accept:['Оприходование товара',{who:'Сидоров'}]},
  route:['order','?','accept'],
  runs:[['cash','Оплата наличными','order cash accept',true],['bank','Оплата через банк','order bank accept',false]],
  hint:'Точка условия берёт ответ из реквизита процесса. «Да» ведёт к кассиру, «Нет» — к бухгалтеру.'}
}
const processViewers=(staff,p)=>p.who?[p.who]:[...new Set(staff.filter(([,dept,post])=>dept&&(!p.dept||dept===processDepts[p.dept])&&(!p.post||post===p.post)).map(x=>x[0]))]
// Записи регистра адресации. Обычно каждому сотруднику нужны все варианты: отдел с должностью, только отдел, только должность.
// Групповая точка отбирает по заполненным полям, поэтому её сотрудникам достаётся одна запись нужного вида.
function processRecords(spec,staff){
 const groups=Object.values(spec.points).map(p=>p[1]).filter(p=>p.all),rows=staff.filter(x=>x[1]).flatMap(([name,dept,post])=>{
  const g=groups.find(g=>(!g.dept||processDepts[g.dept]===dept)&&(!g.post||g.post===post))
  return g?[[name,g.dept?dept:'',g.post?post:'']]:[[name,dept,post],[name,dept,''],[name,'',post]]
 })
 return [...new Map(rows.map(r=>[r.join('|'),r])).values()]
}
// Проходит маршрут по порядку завершения точек и строит ожидаемые состояния.
function processRun(spec,staff,[key,title,order,cash=null]){
 const route=spec.route.map(x=>x==='?'?[cash?'cash':'bank']:[].concat(x)),states=[],who=[]
 let stage=0,open=[]
 const enter=()=>{open=(route[stage]||[]).flatMap(k=>{
  const p=spec.points[k][1],viewers=processViewers(staff,p)
  return p.all?viewers.map(v=>({k,viewers:[v],named:true})):[{k,viewers,named:Boolean(p.who)}]
 })}
 const snap=by=>{
  const seen={}
  for(const t of open)for(const v of t.viewers)seen[v]=(seen[v]||0)+1
  states.push({by,open:open.length,named:open.filter(t=>t.named).length,done:stage>=route.length,seen,points:[...new Set(open.map(t=>spec.points[t.k][0]))]})
 }
 enter();snap('')
 for(const k of order.split(' ')){
  const task=open.find(t=>t.k===k),others=open.filter(t=>t.k!==k)
  let name=task.viewers.find(v=>!others.some(t=>t.viewers.includes(v))),not=''
  if(!name){
   name=task.viewers[0]
   not=others.flatMap(t=>t.viewers).find(v=>!task.viewers.includes(v))
  }
  who.push([name,not]);open.splice(open.indexOf(task),1)
  if(!open.length){stage++;enter()}
  snap(name)
 }
 return {key,title,cash,who,states}
}
const processProfiles={}
for(const [n,spec] of Object.entries(processSpecs)){
 const staff=processStaff(spec.staff)
 processProfiles['process-ticket-'+n]={version:15,spec,staff,people:[...new Set(staff.map(x=>x[0]))],records:processRecords(spec,staff),runs:spec.runs.map(r=>processRun(spec,staff,r))}
}

const processIssues={setup:'Не удалось подготовить пример',start:'Процесс не стартовал',execute:'Задача не выполняется'}
function compareState(got,want){
 const errors=[],seen=Object.fromEntries(got.seen.map(x=>[x.name,x.n])),names=Object.keys(want.seen)
 const list=a=>a.length?a.join(', '):'никто'
 if(want.done&&!got.done)errors.push('процесс не завершён')
 if(!want.done&&got.done)errors.push('процесс уже завершён')
 if(got.open!==want.open)errors.push('открыто задач '+got.open+', ожидается '+want.open)
 const missing=names.filter(n=>!seen[n]),extra=Object.keys(seen).filter(n=>!want.seen[n])
 if(missing.length)errors.push('не видят задачу: '+list(missing))
 if(extra.length)errors.push('лишняя задача у: '+list(extra))
 const other=names.filter(n=>seen[n]&&seen[n]!==want.seen[n])
 if(other.length&&got.open===want.open)errors.push('другое число задач у: '+list(other))
 if(!errors.length&&got.named<want.named)errors.push('в персональной задаче не заполнен исполнитель')
 return errors
}
function processResult(raw,token,task){
 const {results}=readResult(raw,token,task,'process'),profile=processProfiles[task]
 const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),count=x=>Number.isSafeInteger(x)&&x>=0
 const fail=()=>{throw Error('Неполный отчёт по бизнес-процессу. Запустите задание в обработке ещё раз.')}
 const main=results?.main,rows=[]
 if(!profile||!object(main)||![main.issue,main.step,main.detail].every(v=>typeof v==='string'&&v.length<=300)||!object(main.values)||main.issue&&!Object.hasOwn(processIssues,main.issue))fail()
 for(const run of profile.runs){
  if(main.issue&&!Object.hasOwn(main.values,run.key))break
  const v=main.values[run.key]
  if(!object(v)||typeof v.stuck!=='string'||!Array.isArray(v.states)||v.states.length>run.states.length||
   !v.states.every(x=>object(x)&&typeof x.by==='string'&&count(x.open)&&count(x.named)&&typeof x.done==='boolean'&&Array.isArray(x.seen)&&x.seen.length<=100&&x.seen.every(y=>object(y)&&typeof y.name==='string'&&count(y.n))))fail()
  const at=run.states.findIndex((want,i)=>!v.states[i]||compareState(v.states[i],want).length)
  const broken=main.issue&&main.step===run.key
  if(at<0){rows.push({ok:!broken,label:run.title+' · '+(broken?'':'верно, шагов '+(run.states.length-1))});continue}
  const want=run.states[at],got=v.states[at]
  if(!got&&broken)break
  if(!got&&!v.stuck)fail()
  const when=at?'шаг '+at+', после задачи сотрудника '+want.by:'после старта'
  const expected=want.done?'Процесс должен завершиться':'Должно быть открыто: '+want.points.map(x=>'«'+x+'»').join(' и ')
  rows.push({ok:false,label:run.title+' · '+(got?when+' · '+compareState(got,want).join('; ')+'. '+expected:'задача для '+v.stuck+' не найдена')+'. '+profile.spec.hint})
 }
 if(main.issue){
  const run=profile.runs.find(r=>r.key===main.step)
  rows.push({ok:false,label:(run?run.title+' · ':'')+processIssues[main.issue]+(main.detail?'. '+main.detail:'')})
 }
 return rows
}

// Управляемые формы. look — что описать в базе: [вид объектов, имена, нужны ли формы].
// facts судит метаданные и устройство форм, run — пример, выполненный на сервере.
// Каждая оценка: [верно, что проверено, что исправить].
const plain=x=>String(x).toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9.]/g,'')
const called=(x,re)=>re.test(plain(x.name))||re.test(plain(x.title??''))
const typed=(f,re)=>f.types.some(t=>re.test(plain(t)))
const objectsOf=(v,kind,re=/./)=>v.objects.filter(o=>o.kind===kind&&re.test(plain(o.name)))
const formsOf=(v,re)=>v.forms.filter(f=>re.test(plain(f.name)))
function formVerdict(forms,test,good,bad){
 const broken=forms.filter(f=>f.error)
 return [forms.some(f=>!f.error&&test(f.items)),good,bad+(!forms.length?' Подходящая форма не найдена.':broken.length?' Форму '+broken[0].name+' проверить не удалось: '+broken[0].error:'')]
}
const staffName=/^(сотрудники|физическиелица)$/,staffCatalogs='ФизическиеЛица,Сотрудники'
function photoFacts(v){
 const staff=objectsOf(v,'Справочники',staffName),own=x=>typed(x,/^справочник\.(сотрудники|физическиелица)$/)
 const fields=[...staff.flatMap(o=>o.fields),...objectsOf(v,'РегистрыСведений').filter(o=>o.dims.some(own)).flatMap(o=>[...o.res,...o.fields])]
 return {fields,rows:[
  [fields.some(f=>typed(f,/^хранилищезначения$/)),'Фотографию можно хранить в базе','Нет реквизита с типом ХранилищеЗначения у сотрудника или в регистре сведений с измерением «Сотрудник».'],
  formVerdict(formsOf(v,/^справочник\.(сотрудники|физическиелица)\./),i=>i.some(x=>/картинк/.test(plain(x.kind))&&!x.table),'На форме сотрудника есть поле картинки','На форме сотрудника нет поля с видом «Поле картинки».')]}
}
const formSpecs={
 2:{title:'Ежедневный отчёт сотрудников',look:[['Задачи','*',1]],
  story:['В регистр «Сведения о сотрудниках» добавим двух сотрудников с прошлой датой и одного с датой через 40 дней. Четвёртого в регистре не будет.','Вызовем процедуру регламентного задания.','Задачи должны получить только первые двое, по одной. Каждый увидит только свою.'],
  setup:'Нужны регламентное задание, регистр СведенияОСотрудниках и объект «Задача» с адресацией и параметром сеанса текущего исполнителя. В имени задания оставьте слово «Задач» или «Отчет», если заданий несколько.',
  eyes:['Задание включено.','Форма каждой невыполненной задачи открывается у исполнителя сама.','На начальной странице видны только невыполненные задачи текущего пользователя.','Полный список задач тоже доступен.'],
  facts:v=>[formVerdict(formsOf(v,/^задача\./),i=>i.some(x=>called(x,/исполнител/))&&i.some(x=>called(x,/переченьработ|работы|отчет/)&&(x.lines||/текстов/.test(plain(x.kind)))),'На форме задачи есть исполнитель и многострочный перечень работ','На форме задачи нужны поле «Исполнитель» и поле «Перечень работ» с включённым многострочным режимом.')],
  run:({run:r})=>{
   if(!r.job)return [[false,'','Регламентное задание не найдено.']]
   const by=Object.fromEntries(r.people.map(p=>[p.name,p])),names={a:'первый',b:'второй',later:'будущий',none:'не из регистра'}
   const want=n=>['a','b'].includes(n)?1:0,wrong=Object.keys(names).filter(n=>by[n]?.named!==want(n)),blind=Object.keys(names).filter(n=>by[n]?.seen!==want(n))
   return [
    r.days<0?[true,'Расписание прочитать не удалось, сверьте повтор каждый день сами','']:[r.days===1,'Задание повторяется каждый день','В расписании задания укажите повтор каждый день.'],
    [r.total===2&&!wrong.length,'Задачи получили только работающие сотрудники','Создано задач '+r.total+', ожидается 2.'+(r.total&&r.people.every(p=>!p.named)?' В задачах не заполнен исполнитель.':wrong.length?' Проверьте сотрудников: '+wrong.map(n=>names[n]+' — задач '+(by[n]?.named??0)+' вместо '+want(n)).join(', ')+'.':'')+(by.later?.named||by.none?.named||!r.total?' Берите срез последних регистра на текущую дату.':'')],
    [r.visible&&!blind.length,'Каждый видит только свою задачу',r.visible?'ЗадачиПоИсполнителю показывает не те задачи. Проверьте адресацию и исполнителя.':'У задачи не настроены адресация или текущий исполнитель.']]
  }},
 3:{title:'Сообщение о нехватке и комментарий',look:[['Документы','ПриходнаяНакладная,РасходнаяНакладная',1],['Справочники','Контрагенты',1]],
  story:['Примем 18 штук первого товара и 40 второго.','Продадим 8 и 9 штук второго товара, 4 и 14 первого. Такая накладная должна провестись.','В другой попытке первый товар стоит в строках 2 и 4: 4 и 21 штука. Нужны отказ и сообщение у поля «Количество» строки 2.'],
  setup:'Документы ПриходнаяНакладная и РасходнаяНакладная с табличной частью СписокНоменклатуры. У приходной накладной нужны реквизит и поле «Комментарий».',
  eyes:['Из панели навигации контрагента открываются все его проводки: по дебету и по кредиту.','Обработчик события «Открытие» у комментария переходит по ссылке на документ оплаты.','Щелчок по сообщению ставит курсор в поле «Количество».'],
  facts:v=>[
   [objectsOf(v,'Справочники',/^контрагенты$/).some(o=>o.main),'У контрагента есть своя основная форма элемента','Создайте основную форму элемента справочника «Контрагенты».'],
   formVerdict(formsOf(v,/^документ\.приходнаянакладная\./),i=>i.some(x=>called(x,/комментар/)&&x.open),'У комментария есть кнопка открытия','У поля «Комментарий» приходной накладной включите кнопку открытия.')],
  run:({run:r})=>{
   const m=r.messages,hit=m.find(x=>/количество$/i.test(x.field)),row=hit&&/\[(\d+)\]\.количество$/i.exec(hit.field)?.[1]
   const said=(hit??m[0])?.text??''
   return [
    [r.refused,'При нехватке товара накладная не проводится','Накладная с нехваткой товара провелась. Сложите количество по всем строкам товара.'],
    [row==='1','Сообщение привязано к строке 2',hit?'Сообщение привязано к строке '+(Number(row)+1)+', а первая строка с товаром — вторая. Индекс считают с нуля.':'Сообщение не привязано к полю. Нужно «СписокНоменклатуры[1].Количество».'],
    [/(^|\D)(18|7)(\D|$)/.test(said),'В сообщении есть реальное количество','В сообщении нет количества: в наличии 18, не хватает 7.']]
  }},
 4:{title:'Движения документа и фото сотрудника',look:[['Документы','РасходнаяНакладная',1],['Справочники',staffCatalogs,1],['РегистрыСведений','*',0]],
  story:['Опишем формы расходной накладной и сотрудника, реквизиты сотрудника и регистры сведений о нём.','Проверим, что фото можно сохранить и в базе, и отдельным файлом.'],
  setup:'Нужны основные форма документа и форма списка расходной накладной. У сотрудника — реквизит для картинки в базе, реквизит с путём к файлу и поле картинки на форме.',
  eyes:['В форме документа движения по каждому регистру открываются из панели навигации, в форме списка — из командной панели.','Место хранения фото выбирает пользователь.','Фото видно сразу после выбора, а в базу попадает только при записи.'],
  facts:v=>{
   const doc=objectsOf(v,'Документы')[0],photo=photoFacts(v)
   return [
    [doc?.main,'У накладной есть основная форма документа','Создайте основную форму документа «Расходная накладная».'],
    [doc?.list,'У накладной есть основная форма списка','Создайте основную форму списка документа «Расходная накладная».'],
    ...photo.rows,
    [photo.fields.some(f=>typed(f,/^строка$/)&&called(f,/путь|файл|фото|картин|изображен/)),'Есть реквизит для пути к файлу','Нет строкового реквизита с путём к файлу фотографии.']]
  }},
 6:{title:'Выбор детали с ценой и остатком',look:[['Документы','РасходнаяНакладная',0],['Справочники','Номенклатура',1],['РегистрыСведений','*',0],['Обработки','*',1],['ОбщиеФормы','*',1]],
  story:['Найдём регистр цен с измерениями «Номенклатура» и «Тип цен».','Проверим шапку расходной накладной.','Опишем форму выбора: цена и остаток должны стоять в одной таблице.'],
  setup:'Нужны регистр сведений с ценами, реквизиты «Склад» и «Тип цен» в шапке накладной и форма выбора номенклатуры.',
  eyes:['Цена в форме выбора меняется вместе с типом цен в документе.','Остаток относится к складу из шапки.','После выбора в строку документа попадает и деталь, и цена.'],
  facts:v=>{
   const prices=objectsOf(v,'РегистрыСведений').map(o=>({o,kind:o.dims.find(d=>!typed(d,/^справочник\.номенклатура$/)&&called(d,/цен/))})).filter(({o,kind})=>kind&&o.dims.some(d=>typed(d,/^справочник\.номенклатура$/))&&o.res.some(r=>called(r,/цен/)&&typed(r,/^число$/)))
   const head=objectsOf(v,'Документы')[0]?.fields??[]
   return [
    [prices.length>0,'Цены хранятся по типам цен','Нет регистра сведений с измерениями «Номенклатура» и «Тип цен» и числовым ресурсом «Цена».'],
    [head.some(f=>typed(f,/склад/)),'В шапке накладной есть склад','Добавьте в шапку расходной накладной реквизит «Склад».'],
    [head.some(f=>prices.some(p=>p.kind.types.some(t=>f.types.includes(t)))),'Тип цен в накладной совпадает с измерением регистра','В шапке расходной накладной нужен реквизит «Тип цен» того же типа, что измерение регистра цен.'],
    formVerdict(formsOf(v,/^(справочник\.номенклатура|обработка|общаяформа)\./),i=>i.some(x=>x.table&&called(x,/цен/)&&i.some(y=>y.table===x.table&&called(y,/остат|колич|наличи/))),'Форма выбора показывает цену и остаток','В форме выбора номенклатуры нужны колонки «Цена» и «Остаток» в одной таблице.')]
  }},
 7:{title:'Подбор с перетаскиванием',look:[['Документы','РасходнаяНакладная',1],['Справочники','Номенклатура',1],['Обработки','*',1],['ОбщиеФормы','*',1]],
  story:['Найдём форму подбора с двумя таблицами.','Проверим, что из первой таблицы разрешено тянуть строки, а вторая их принимает.','Во второй таблице нужны номенклатура и количество, под ней кнопка «Ок».'],
  setup:'Форма подбора может принадлежать накладной, номенклатуре, обработке или быть общей.',
  eyes:['Форма подбора открывается из расходной накладной.','При перетаскивании того же товара растёт количество, новая строка не появляется.','После «Ок» отобранные строки попадают в документ.'],
  facts:v=>{
   const forms=formsOf(v,/^(документ|справочник|обработка|общаяформа)\./)
   // Подбор — форма, где есть таблица товаров и отдельная таблица с количеством.
   const cols=(i,t,re)=>i.some(x=>x.table===t.name&&called(x,re)),tables=i=>i.filter(x=>x.kind==='table')
   const pairs=i=>tables(i).flatMap(a=>tables(i).filter(z=>z!==a&&cols(i,z,/номенклатур|товар|ссылка/)).map(z=>[a,z]))
   const pick=forms.filter(f=>f.error||pairs(f.items).length)
   return [
    formVerdict(pick,i=>pairs(i).length,'Есть форма с двумя таблицами','Нет формы подбора, где кроме списка товаров есть таблица «Отобранные товары» с номенклатурой.'),
    formVerdict(pick,i=>pairs(i).some(([,z])=>cols(i,z,/колич/)),'У отобранных товаров есть количество','В таблице «Отобранные товары» нет колонки «Количество».'),
    formVerdict(pick,i=>pairs(i).some(([a,z])=>a.start&&z.drop),'Перетаскивание разрешено','Включите у списка товаров «Разрешить начало перетаскивания», а у отобранных товаров «Разрешить перетаскивание».'),
    formVerdict(pick,i=>i.some(x=>x.kind==='button'&&[x.name,x.title].some(t=>/^(о[кk]|ok|кнопкаок|перенести.*|готово)$/.test(plain(t)))),'Есть кнопка «Ок»','На форме подбора нет кнопки «Ок».')]
  }},
 8:{title:'Старший менеджер по праву',look:[['Документы','*',0]],
  story:['Найдём функциональную опцию, которая хранится в регистре сведений и управляет реквизитом «Старший менеджер».','Дадим пользователю право с 12 февраля и снимем его 20 февраля.','Прочитаем опцию на 10, 12, 14 и 21 февраля, а ещё для другого пользователя.'],
  setup:'Регистр прав с периодичностью «День», одним измерением «Пользователь» и ресурсом типа Булево. Измерение укажите в составе параметра функциональных опций, реквизиты обоих документов — в составе опции.',
  eyes:['Форма документа передаёт в опцию дату документа и текущего пользователя, в том числе после смены даты.','Поле скрывает сама опция, без кода с «Видимость».'],
  facts:v=>{
   const o=v.options.find(x=>x.name===v.chosen)
   if(!o)return [[false,'','Нет функциональной опции, которая хранится в ресурсе регистра сведений.']]
   const docs=new Set(o.content.map(plain).filter(x=>/^документ\..*\.реквизит\..*(менеджер|ответствен)/.test(x)).map(x=>x.split('.')[1]))
   return [
    [docs.has('расходнаянакладная')&&docs.size>1,'Опция управляет полем в обоих документах','В состав опции «'+o.name+'» включите реквизит «Старший менеджер» расходной накладной и прихода денег.'],
    [v.day,'Право меняется не чаще раза в день','У регистра прав нужна периодичность «День».'],
    [o.params.length>0,'Пользователь передаётся параметром','Создайте параметр функциональных опций и включите в него измерение регистра прав.']]
  },
  run:({run:r})=>r?[
   [!r.d10,'10 февраля права ещё нет','На 10 февраля поле видно, хотя право выдано 12 февраля. Проверьте период и параметры опции.'],
   [r.d12&&r.d14,'С 12 февраля поле видно','На '+(r.d12?14:12)+' февраля поле скрыто, хотя право есть. Проверьте измерение в параметре опции.'],
   [!r.d21,'После 20 февраля поле снова скрыто','На 21 февраля поле видно, хотя право снято.'],
   [!r.other,'Другой пользователь поле не видит','Поле видно пользователю без права. Опция не зависит от пользователя.']]:[]},
 9:{title:'Фото сотрудника в базе',look:[['Справочники',staffCatalogs,1],['РегистрыСведений','*',0]],
  story:['Найдём у сотрудника реквизит для хранения картинки.','Опишем форму сотрудника и найдём поле картинки.'],
  setup:'Нужны реквизит с типом ХранилищеЗначения и поле картинки на форме сотрудника.',
  eyes:['Фото выбирают из файла, и оно сразу видно на форме.','До записи элемента база не меняется.','После повторного открытия карточки фото на месте.'],
  facts:v=>photoFacts(v).rows},
 14:{title:'Дополнительные сведения о контрагенте',look:[['ПланыВидовХарактеристик','*',0],['РегистрыСведений','*',0],['Справочники','Контрагенты',1],['Справочники','*',0]],
  story:['Найдём план видов характеристик для дополнительных сведений.','Проверим, где хранятся перечень менеджера и значения контрагента.','Опишем форму контрагента.'],
  setup:'Нужны план видов характеристик, перечень сведений менеджера (регистр или табличная часть), регистр значений по контрагенту и реквизит «Менеджер» у контрагента.',
  eyes:['Перечень настраивают в форме менеджера.','После выбора менеджера на форме контрагента сразу появляются его поля.','При смене менеджера лишние поля исчезают, введённые значения сохраняются в базе.'],
  facts:v=>{
   const kinds=objectsOf(v,'ПланыВидовХарактеристик').map(o=>({o,re:new RegExp('^планвидовхарактеристик\\.'+plain(o.name)+'$')}))
   const regs=objectsOf(v,'РегистрыСведений'),client=objectsOf(v,'Справочники',/^контрагенты$/)[0]
   const managers=(client?.fields??[]).filter(f=>called(f,/менеджер/)).flatMap(f=>f.types)
   const values=kinds.flatMap(k=>regs.filter(r=>r.dims.some(d=>typed(d,k.re))&&r.dims.some(d=>typed(d,/^справочник\.контрагенты$/))).map(r=>({k,r})))
   const lists=kinds.filter(k=>regs.some(r=>r.dims.some(d=>typed(d,k.re))&&r.dims.some(d=>d.types.some(t=>managers.includes(t))))||objectsOf(v,'Справочники').some(c=>managers.some(t=>plain(t)==='справочник.'+plain(c.name))&&c.tabs.some(t=>t.fields.some(f=>typed(f,k.re)))))
   return [
    [managers.length>0,'У контрагента есть менеджер','Добавьте контрагенту реквизит «Менеджер».'],
    [lists.length>0,'У менеджера есть свой перечень сведений','Нет регистра или табличной части, где для менеджера перечислены виды из плана видов характеристик.'],
    [values.length>0,'Значения хранятся по контрагенту и виду сведений','Нет регистра сведений с измерениями «Контрагент» и «Вид сведений».'],
    [values.some(({k,r})=>r.res.some(f=>k.o.types.every(t=>f.types.includes(t)))),'Значение подходит для любого вида сведений','Тип ресурса в регистре значений должен быть «Характеристика» этого плана.'],
    formVerdict(formsOf(v,/^справочник\.контрагенты\./),i=>i.some(x=>called(x,/менеджер/)),'Менеджера выбирают на форме контрагента','На форме контрагента нет поля «Менеджер».')]
  }},
 16:{title:'Доступ по должности',look:[['РегистрыСведений','*',0]],
  story:['Найдём функциональные опции для ОУ, БУ и расчётов.','Проверим, что в состав каждой входят подсистема и её регистры.','Прочитаем опции для бухгалтера, менеджера и директора. Если доступ в базе уже настроен, проверим ваши записи, иначе добавим свои на время теста.'],
  setup:'Регистр сведений с одним измерением «Должность» и ресурсами типа Булево, опции по этим ресурсам и параметр функциональных опций с измерением «Должность». Должности: Бухгалтер, Менеджер, Директор.',
  eyes:['При запуске программа передаёт в параметр должность текущего пользователя и обновляет интерфейс.','Закрытая подсистема не видна в панели разделов.','Отчёты и списки не показывают регистры закрытой подсистемы.'],
  facts:v=>['O','B','R'].map(k=>{
   const o=v.options.find(x=>x.name===v.sections[k]),c=(o?.content??[]).map(plain),name=branches[k][0]
   const reg={O:/^регистрнакопления\./,B:/^регистрбухгалтерии\./,R:/^регистррасчета\./}[k]
   return [c.some(x=>x.startsWith('подсистема.'))&&c.some(x=>reg.test(x)),name+' · опция закрывает подсистему и регистры',!o?name+' · не найдена опция, которая хранится в регистре с измерением «Должность».':name+' · в состав опции «'+o.name+'» включите '+(c.some(x=>reg.test(x))?'подсистему.':'регистры подсистемы.')]
  }),
  run:({run:t})=>Object.entries({Бухгалтер:'BR',Менеджер:'O',Директор:'OBR'}).map(([post,open])=>{
   const bad=t.filter(x=>x.post===post&&x.on!==open.includes(x.section)),list=t.filter(x=>x.post===post)
   return [list.length===3&&!bad.length,post+' · доступ верный',post+' · '+(bad.length?bad.map(x=>branches[x.section][0]+(x.on?' открыт, а должен быть закрыт':' закрыт, а должен быть открыт')+(x.own?' (запись вашей базы)':'')).join('; '):'проверены не все разделы')+'.']
  })}
}
const formProfiles={}
for(const [n,spec] of Object.entries(formSpecs))formProfiles['forms-ticket-'+n]={version:16,spec}
const formIssues={setup:'Не удалось подготовить пример',job:'Процедура регламентного задания завершилась ошибкой',sale:'Обычная продажа без нехватки не проводится',option:'Не удалось прочитать функциональную опцию'}
function formsResult(raw,token,task){
 const {results}=readResult(raw,token,task,'forms'),{spec}=formProfiles[task],main=results?.main,v=main?.values
 const fail=()=>{throw Error('Неполный отчёт по формам. Запустите задание в обработке ещё раз.')}
 if(!v||typeof v!=='object'||!Array.isArray(v.objects)||!Array.isArray(v.forms)||![main.issue,main.detail].every(x=>typeof x==='string'&&x.length<=300)||main.issue&&!Object.hasOwn(formIssues,main.issue))fail()
 if(v.forms.some(f=>typeof f?.name!=='string'||!Array.isArray(f.items)))fail()
 const rows=[]
 try{
  if(spec.facts&&!(main.issue&&['8','16'].some(n=>task.endsWith('-'+n))))rows.push(...spec.facts(v))
  if(spec.run&&!main.issue)rows.push(...spec.run(v))
 }catch{fail()}
 if(main.issue)rows.push([false,'',formIssues[main.issue]+(main.detail?'. '+main.detail:'')])
 if(!rows.length)fail()
 return rows.map(([ok,good,bad])=>({ok:Boolean(ok),label:ok?good:bad}))
}
