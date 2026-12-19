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
const checkerVersion=12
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
 if(!Object.hasOwn(practiceGuide,key)&&!Object.hasOwn(ledgerProfiles,key))return
 ;(c.practiceResults??={})[key]={ok,version,time:Date.now()}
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
 const fail=()=>{throw Error('Неполный отчёт по партиям. Запустите оба метода через задание v12.')}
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
