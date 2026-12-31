'use strict';
/* =====================================================================
   ORION crmp · статический сайт (3 файла). ВСЕ данные меняются здесь.
   ===================================================================== */
const SITE = {
  name:'ORION crmp', short:'ORION', slogan:'Живи. Работай. Влияй.',
  tagline:'Ролевой проект на CRMP 0.3e: три сервера, живая экономика, госслужбы с уставами и город, который меняют сами игроки.',
  demo:true, foundedYear:2024,
  stats:{vehicles:480,fractions:12,servers:3},
  servers:[
    {slug:'orion-1',name:'ORION I', ip:'127.0.0.1',port:7777,slots:1000,mock:{base:640}},
    {slug:'orion-2',name:'ORION II',ip:'127.0.0.1',port:7778,slots:800, mock:{base:310}},
    {slug:'orion-3',name:'ORION III',ip:'127.0.0.1',port:7779,slots:600,mock:{base:0,offline:true}}
  ],
  launcher:{version:'1.4.0',os:'Windows 10/11',sizeMb:84,releasedAt:'2026-12-20',
    url:'',            // ← ссылка на реальный установщик (S3/CDN). Пусто = скачается файл-заглушка.
    mirror:'',         // ← зеркало (необязательно)
    sha256:'',         // ← 64 hex-символа реального файла
    changelog:`<h2>1.4.0 — 20.12.2026</h2><ul><li>Автообновление игровых файлов без переустановки.</li><li>Быстрый вход: ник сохраняется, сервер в один клик.</li><li>Исправлен вылет при альт-табе на Windows 11 24H2.</li></ul><h2>1.3.2 — 28.11.2026</h2><ul><li>Ускорена проверка целостности файлов.</li><li>Починен ввод никнейма с подчёркиванием.</li></ul>`},
  requirements:{
    min:{'ОС':'Windows 10 (64-bit)','Процессор':'2 ядра, 2.4 ГГц','Память':'4 ГБ','Видео':'1 ГБ, DirectX 9','Диск':'8 ГБ'},
    rec:{'ОС':'Windows 11 (64-bit)','Процессор':'4 ядра, 3.2 ГГц','Память':'8 ГБ','Видео':'2 ГБ, DirectX 11','Диск':'12 ГБ SSD'}},
  trailerUrl:'',       // ← ссылка на YouTube-трейлер
  socials:[
    {id:'telegram',label:'Telegram',url:'https://t.me/orion_crmp',subs:12400,desc:'Анонсы, обновления, розыгрыши'},
    {id:'vk',label:'ВКонтакте',url:'https://vk.com/orion_crmp',subs:8700,desc:'Новости и обсуждения игроков'},
    {id:'discord',label:'Discord',url:'https://discord.gg/orion-crmp',subs:5300,desc:'Голосовые каналы фракций, поиск тимы'},
    {id:'youtube',label:'YouTube',url:'https://youtube.com/@orion_crmp',subs:3100,desc:'Трейлеры, обзоры обновлений, стримы'}],
  contacts:{email:'support@orion-rp.example',telegram:'https://t.me/orion_support_bot',hours:'10:00–22:00 МСК'},
  legal:{operator:'ИП [Фамилия Имя Отчество]',inn:'[000000000000]',ogrnip:'[000000000000000]',address:'[Юридический адрес]'},
  donate:{currency:'₽',items:[
    {id:'vip-30',title:'VIP · 30 дней',price:299,desc:'Комфорт без влияния на баланс',perks:['Приоритетный вход при полном сервере','VIP-чат и метка в табе','+2 слота личного транспорта']},
    {id:'coins-1000',title:'ORION-коины · 1000',price:199,desc:'Валюта косметики',perks:['Скины одежды и винилы','Кастомные эмоции','Не влияет на экономику сервера']},
    {id:'custom-plate',title:'Именной госномер',price:149,desc:'Уникальный номер на твой автомобиль',perks:['Проверка на уникальность','Переносится между машинами','Выдача в течение 15 минут']},
    {id:'garage-plus',title:'Гараж +1 слот',price:149,desc:'Ещё одно место в личном гараже',perks:['Действует бессрочно','На всех серверах проекта','Выдача автоматически']}]}
};

/* ---------- контент ---------- */
const FEATURES=[
  {ic:'shield',t:'Госслужбы и право',d:'МВД, ГИБДД, ФСБ, армия, медицина и суд работают по уставам: форма, спецтехника, звания и реальный отбор. Нарушил — отвечаешь по процессу, а не по настроению админа.'},
  {ic:'car',t:'Автопарк и тюнинг',d:'480+ моделей с учётом, госномерами и документами. Кузовной стайлинг, диски, винилы и шиномонтаж — собери машину, которую узнают на дороге.'},
  {ic:'briefcase',t:'Профессии и бизнес',d:'Грузоперевозки, такси, дорожная техника, фермы и заправки. Легальный путь от стажёра до владельца сети бизнесов — без доната в экономике.'},
  {ic:'landmark',t:'Банки и недвижимость',d:'Счета, карты, кредиты и ипотека. Квартиры, дома с гаражом и частный бизнес — имущество оформляется документами и защищено сервером.'},
  {ic:'message',t:'Быт и общение',d:'Голосовой чат, смартфон, смена сезонов и погоды. Рыбалка, готовка и выезды за город — жизнь между сменами на службе тоже играется.'},
  {ic:'calendar',t:'События и ивенты',d:'Конвои, гонки, рейды и городские праздники каждую неделю. Ивенты ведут ивент-команда и сами игроки — афиша в новостях и Telegram.'}];
const FAQ=[
  ['Что такое ORION crmp?','Ролевой сервер GTA San Andreas на платформе CRMP 0.3e. Ты играешь персонажа: работаешь, служишь, водишь машину по ПДД и общаешься голосом. Правила RP обязательны — поэтому мир выглядит живым, а не как арена.'],
  ['Играть бесплатно?','Да. Лаунчер, вход и весь основной геймплей бесплатны. Донат — только комфорт и косметика: VIP-очередь, скины, номера. Экономику и силу персонажа купить нельзя.'],
  ['Нужна лицензионная GTA San Andreas?','Лаунчер ставит готовый комплект сам: чистая сборка игры + файлы CRMP + моды сервера. Отдельно ничего покупать и искать не нужно.'],
  ['Какие системные требования?','Минимум: Windows 10 64-bit, 2 ядра 2.4 ГГц, 4 ГБ памяти, видеокарта с 1 ГБ и DirectX 9, 8 ГБ на диске. Полная таблица — на странице «Как начать».'],
  ['Как начать играть?','Три шага: скачай лаунчер, установи и укажи ник в формате Имя_Фамилия латиницей, выбери сервер. Подробная инструкция со скриншотами — в разделе «Играть».'],
  ['SmartScreen или антивирус ругается. Это вирус?','Нет. SmartScreen реагирует на новые исполняемые файлы без накопленной репутации. Сверь SHA-256 установщика с checksum на странице скачивания и нажми «Подробнее → Выполнить в любом случае». Сомневаешься — напиши в поддержку до запуска.'],
  ['Сколько серверов и какой онлайн?','Три сервера. Живой онлайн показан на главной и в разделе «Статус» — данные обновляются каждые 20 секунд, без приукрашивания.'],
  ['Донат даёт преимущество в игре?','Нет. Никакого оружия, денег игровой экономики или уровней за донат. Только очередь входа, косметика и слоты гаража. Баланс — заслуга игроков, не кошелька.'],
  ['За что могут наказать?','За DM, DB, уход от RP, читы и оскорбления. Каждое наказание привязано к пункту правил — лестница от предупреждения до бана описана в разделе «Правила».'],
  ['Как связаться с поддержкой?','Почта и Telegram-бот указаны в футере и на странице скачивания. Отвечаем ежедневно с 10:00 до 22:00 МСК. По спорным банам прикладывай время и ник — разберём по логам.']];
const STEPS=[
  {n:1,t:'Скачай лаунчер',d:'Один установщик для Windows 10/11. Внутри — игра, CRMP и файлы сервера. Обновления приходят сами, переустанавливать ничего не придётся.',hue:110},
  {n:2,t:'Установи и укажи ник',d:'Запусти установщик, выбери папку без кириллицы в пути и придумай ник в формате Имя_Фамилия латиницей — например, Danil_Orlov. Этот ник — твой персонаж.',hue:130},
  {n:3,t:'Выбери сервер и играй',d:'В лаунчере выбери ORION I, II или III и нажми «Играть». Пройди короткий стартовый квест — он выдаст документы, телефон и первую работу.',hue:150}];
const START_ERRORS=[
  ['Лаунчер не запускается','Установи Microsoft Visual C++ 2015–2022 (x86) и .NET Desktop Runtime, запусти лаунчер от имени администратора. Путь установки не должен содержать кириллицу.'],
  ['SmartScreen блокирует установщик','Это реакция на новый файл без репутации. Сверь SHA-256 с checksum на странице скачивания, затем «Подробнее → Выполнить в любом случае». Добавь папку лаунчера в исключения антивируса.'],
  ['«Сервер не отвечает» при входе','Проверь раздел «Статус»: возможно, идут техработы. Если сервер онлайн — отключи VPN, разреши лаунчеру доступ в брандмауэре и попробуй зеркальный адрес из Telegram.'],
  ['Низкий FPS или фризы','Снизь дальность прорисовки в настройках игры, закрой оверлеи (Discord, GeForce Experience), обнови драйвер видеокарты. На ноутбуках запускай игру на дискретной видеокарте.'],
  ['Вылет при входе на сервер','В лаунчере нажми «Проверить файлы» — он докачает повреждённое. Если не помогло, пришли лог из папки logs в поддержку: разберём по журналу.']];
const GALLERY=[
  ['Вечерний центр города: поток машин и подсветка витрин',100],['Патруль ГИБДД оформляет ДТП на трассе',115],
  ['Тюнинг-мастерская: подбор винилов на автомобиль',130],['Стройка порта: краны и грузовая техника в работе',145],
  ['Ночной конвой дальнобойщиков на объездной',160],['Городской праздник: площадь, сцена и игроки',175]];
const NEWS=[
  {slug:'event-konvoy',cat:'События',daysAgo:1,hue:150,title:'Ивент «Конвой»: суббота, 19:00 МСК',
   excerpt:'Дальнобойщики везут груз через весь штат под охраной. Участие открытое: своя фура или место в охране.',
   html:'<p>В субботу собираем <strong>конвой дальнобойщиков</strong> на ORION I.</p><h2>Формат</h2><ul><li>Старт: промзона Лос-Сантос, 19:00 МСК.</li><li>Маршрут через три округа, остановки на заправках.</li><li>Нужны: фуры (свои или арендованные), охрана, медики и механики.</li></ul><h2>Правила</h2><p>Скорость колонны — 80, обгон запрещён, атака на конвой — только по RP-сценарию, согласованному с ивент-командой.</p><p>Запись — в Discord, канал #events. Участникам — игровые бонусы, победителям номинаций — винилы.</p>'},
  {slug:'otkrytie-orion-iii',cat:'Обновления',daysAgo:3,hue:105,title:'ORION III открыт: новый сервер и чистая экономика',
   excerpt:'Третий сервер запущен с нуля: равные стартовые условия, свежая карта собственности и усиленная защита от читов.',
   html:'<p>Мы открыли <strong>ORION III</strong> — третий сервер проекта.</p><h2>Что внутри</h2><ul><li>Чистая экономика: все стартуют в равных условиях.</li><li>Свободная карта собственности: дома и бизнесы пока никем не заняты.</li><li>Усиленный античит и ускоренная обработка жалоб.</li></ul><h2>Бонус первопроходцам</h2><p>Первые 500 игроков получат метку «Основатель III» — она навсегда останется в профиле.</p><p>Перенос прогресса между серверами не предусмотрен: каждый сервер — отдельная история. Вопросы по старту — в Discord, канал #orion-3.</p>'},
  {slug:'launcher-1-4-0',cat:'Обновления',daysAgo:10,hue:125,title:'Лаунчер 1.4.0: автообновления и быстрый вход',
   excerpt:'Обновили лаунчер: файлы докачиваются сами, ник сохраняется, а вылет при альт-табе на Windows 11 исправлен.',
   html:'<p>Встречайте <strong>лаунчер 1.4.0</strong>.</p><h2>Главное</h2><ul><li>Автообновление игровых файлов — больше никаких переустановок после патчей.</li><li>Быстрый вход: ник и сервер запоминаются.</li><li>Исправлен вылет при альт-табе на Windows 11 24H2.</li></ul><h2>Как обновиться</h2><p>Лаунчер обновится сам при запуске. Если что-то пошло не так — скачай свежий установщик со страницы «Скачать» и сверь SHA-256.</p><p>Спасибо всем, кто присылал логи: половина фиксов — из ваших репортов.</p>'}];
const RULES=[
  {id:'general',kind:'rule',title:'Общие положения',items:[
    ['1-1','Заходя на серверы ORION, ты соглашаешься с этими правилами. Незнание пункта не освобождает от наказания.'],
    ['1-2','Ник — в формате Имя_Фамилия латиницей. Ники с оскорблениями, рекламой и именами реальных политиков запрещены.'],
    ['1-3','Один игрок — один аккаунт. Мультиаккаунты для обхода наказаний удаляются вместе с основным.'],
    ['1-4','Администрация действует по регламенту и логам. Спорные решения обжалуются в поддержке с указанием времени и ника.'],
    ['1-5','Запрещены реклама сторонних проектов, продажа игровых ценностей за реальные деньги и передача аккаунта.'],
    ['1-6','Правила могут обновляться. Актуальная редакция всегда на этой странице, дата — в новостях.']]},
  {id:'terms',kind:'rule',title:'RP-термины',items:[
    ['2-1','IC / OOC — игровое и внеигровое общение. Не смешивай: знания из Discord персонажу недоступны.'],
    ['2-2','DM (DeathMatch) — убийство или урон без IC-причины. Тяжкое нарушение.'],
    ['2-3','DB (DriveBy) — урон автомобилем без RP-основания: «сбил, потому что мешал».'],
    ['2-4','PG (PowerGaming) — преувеличение возможностей персонажа: один против пятерых, игнор ранений.'],
    ['2-5','MG (MetaGaming) — использование OOC-информации в игре: стримы, чаты, скриншоты с никами.'],
    ['2-6','RK (RevengeKill) — месть после смерти и возврат на место гибели в течение 15 минут.'],
    ['2-7','SK (SpawnKill) — атака на точке появления игроков.'],
    ['2-8','TK (TeamKill) — урон своим без IC-причины и согласования с фракцией.'],
    ['2-9','FearRP — страх за жизнь персонажа. Под прицелом выполняй требования, а не «танкуй».'],
    ['2-10','NonRP / уход от RP — выход из игры, альт-Ф4 или молчание посреди активной ситуации.']]},
  {id:'forbidden',kind:'rule',title:'Запрещённые действия',items:[
    ['3-1','Читы, макросы, багоюз и любое стороннее ПО, дающее преимущество, — перманентный бан. Обжалование — не ранее 30 дней.'],
    ['3-2','DM, DB, SK, RK — от суточного бана до перманента при повторе.'],
    ['3-3','Оскорбления родных, разжигание розни, шок-контент — перманентный бан.'],
    ['3-4','Обман администрации и подделка доказательств — бан от 7 суток.'],
    ['3-5','Ловушки на зелёных зонах, стрельба в ЗЗ и уход от погони в ЗЗ — нарушение режима зон.'],
    ['3-6','АФК в людных местах дольше 10 минут и АФК-фарм — кик, при повторе jail.'],
    ['3-7','Выдача себя за администрацию или госслужащего без назначения — бан от 3 суток.'],
    ['3-8','Провокации в /report и флуд жалобами — мут, при повторе бан.'],
    ['3-9','Слив личных данных игроков (доксинг) — перманентный бан и передача материалов по запросу.'],
    ['3-10','Игра в состоянии, мешающем RP (сильные лаги, микрофон-помехи), — предупреждение, затем кик до устранения.']]},
  {id:'punishments',kind:'rule',title:'Наказания',items:[
    ['4-1','Лестница: предупреждение → мут 30–120 мин → jail 30–180 мин → бан 1–7 суток → перманент. Тяжкие нарушения пропускают ступени.'],
    ['4-2','Каждое наказание привязано к пункту правил и видно в личном деле: /history в игре.'],
    ['4-3','Срок бана считается в реальном времени. Повтор того же нарушения в течение 30 дней удваивает срок.'],
    ['4-4','Обжалование — через поддержку: ник, дата, примерное время. Ответ по логам — до 72 часов.'],
    ['4-5','Донат не защищает от наказания и не сокращает срок бана. Возврат средств за забаненный аккаунт не производится.'],
    ['4-6','Администрация вправе выдать превентивный бан до 24 часов для разбора инцидента с последующим решением.']]},
  {id:'wiki-new',kind:'wiki',title:'Вики · Первые шаги',items:[
    ['w1-1','После стартового квеста у тебя есть паспорт, телефон и лицензия на работу. Документы хранятся в /docs, показывать — /showdocs.'],
    ['w1-2','Первая работа: центр занятости у мэрии. Стажёрские смены дают опыт и легальный доход без вложений.'],
    ['w1-3','Телефон: /phone — звонки, СМС, банк, вызов такси и экстренных служб. Номер выдаётся автоматически.'],
    ['w1-4','Голосовой чат включается клавишей V, радиус — 15 метров. Рация фракции — /r, общий OOC — /b.'],
    ['w1-5','Зелёные зоны (больницы, мэрия, автосалон) — места без оружия. Список — на карте /map.']]},
  {id:'wiki-gov',kind:'wiki',title:'Вики · Госслужбы',items:[
    ['w2-1','Приём в госслужбы — через собеседование в Discord фракции и стажировку 3–7 дней. Требования: 2+ уровень, чистая история.'],
    ['w2-2','МВД и ГИБДД: патрули, оформление ДТП, розыск. Устав и коды ten-codes — в базе знаний фракции.'],
    ['w2-3','Медицина: выезд на вызовы по /911, стабилизация раненых, выписка рецептов. Стрельба медикам запрещена уставом.'],
    ['w2-4','Армия: охрана объектов, конвои, учения. Боевые выходы — только по приказу командования и правилам сервера.'],
    ['w2-5','Суд и прокуратура: разбор жалоб, ордера, процессы над задержанными. Игровой суд реально освобождает и назначает сроки.']]},
  {id:'wiki-econ',kind:'wiki',title:'Вики · Экономика и имущество',items:[
    ['w3-1','Банковский счёт открывается в любом отделении. Переводы — /pay, карта позволяет платить без наличных.'],
    ['w3-2','Транспорт ставится на учёт в ГИБДД: номер, СТС и страховка. Без документов машина эвакуируется на штрафстоянку.'],
    ['w3-3','Недвижимость покупается у государства или игроков через договор. Ипотека — от 20% первого взноса.'],
    ['w3-4','Налоги на имущество списываются раз в игровую неделю. Долг 14 дней — изъятие с компенсацией 70% стоимости.'],
    ['w3-5','Бизнес приносит доход при активном управлении: закупки, персонал, цены. Заброшенный бизнес уходит на аукцион.']]}];
const INCIDENTS=[
  {srv:2,title:'Плановые техработы: перенос на новое железо',status:'MONITORING',hAgo:6,note:'Ориентировочно до конца недели'},
  {srv:0,title:'Кратковременная недоступность после DDoS-атаки',status:'RESOLVED',hAgo:120,durH:0.7,note:'Фильтрация усилена на стороне CDN'},
  {srv:1,title:'Деградация сети у провайдера',status:'RESOLVED',hAgo:288,durH:2}];
const SMART=[
  ['Windows SmartScreen блокирует файл','SmartScreen реагирует на новые exe без накопленной репутации. Нажми «Подробнее», затем «Выполнить в любом случае». Предварительно сверь SHA-256 файла с суммой на этой странице.'],
  ['Антивирус удаляет файлы лаунчера','Добавь папку установки в исключения до запуска. Лаунчер модифицирует файлы игры — это штатное поведение, из-за которого эвристики срабатывают ложно. Файлы с этой страницы — единственные официальные.'],
  ['Как проверить, что файл настоящий?','Скачивай только с этой страницы или официального зеркала, сверяй SHA-256 и версию. Ссылки на «ускоренные сборки» из чужих чатов — не наши.']];
const NICKS=['Danil_Orlov','Maksim_Volkov','Artem_Sokolov','Ivan_Morozov','Kirill_Lebedev','Egor_Kozlov','Nikita_Orlov','Roman_Zaitsev','Pavel_Smirnov','Anna_Krylova','Sergey_Belov','Olga_Nikitina','Denis_Gusev','Vlad_Karpov','Alexey_Medvedev','Maria_Zorina','Gleb_Titov','Ilya_Fomin','Timur_Alekseev','Viktor_Larin'];
const FACTIONS=['МВД','ГИБДД','ФСБ','Медицина','Армия','Правительство','Такси','Дальнобойщики',null,null];
const AGREEMENT=[
  ['1. Термины','Проект — ORION crmp: сайт, лаунчер и игровые серверы. Оператор — лицо, указанное в реквизитах. Играя на серверах, ты принимаешь это соглашение и правила проекта.'],
  ['2. Статус проекта','Проект является неофициальным фан-проектом и не связан с Rockstar Games, Take-Two Interactive и правообладателями GTA. Все товарные знаки принадлежат их владельцам.'],
  ['3. Аккаунт и ник','Игровой аккаунт создаётся в игре через лаунчер, на сайте регистрация не требуется. Ты отвечаешь за сохранность пароля и действия под своим ником. Передача и продажа аккаунтов запрещена.'],
  ['4. Лицензия','Оператор предоставляет бесплатную неисключительную лицензию на использование лаунчера и серверов в личных некоммерческих целях. Запрещены реверс-инжиниринг, модификация клиента и создание читов.'],
  ['5. Донат и возвраты','Донат — добровольная оплата услуг комфорта и косметики, не влияющих на баланс. Возврат до активации — по запросу в поддержку; после активации — в случаях, предусмотренных законодательством РФ. Бан за нарушение правил не является основанием для возврата.'],
  ['6. Ответственность','Сервисы предоставляются «как есть». Оператор не гарантирует бесперебойность и не отвечает за косвенные убытки в пределах, допустимых законом.'],
  ['7. Изменение условий','Актуальная редакция публикуется здесь. Существенные изменения анонсируются в новостях не менее чем за 3 дня.'],
  ['8. Реквизиты',`Оператор: ${SITE.legal.operator}. ИНН: ${SITE.legal.inn}. ОГРНИП: ${SITE.legal.ogrnip}. Адрес: ${SITE.legal.address}. Поддержка: ${SITE.contacts.email}.`]];
const PRIVACY=[
  ['1. Оператор',`${SITE.legal.operator}, ИНН ${SITE.legal.inn}, адрес: ${SITE.legal.address}. Контакт по вопросам данных: ${SITE.contacts.email}.`],
  ['2. Какие данные мы обрабатываем','Этот сайт не отправляет данные на сервер: корзина и настройки хранятся локально в твоём браузере (localStorage). Ник и email при заказе передаются только при подключении платёжного шлюза.'],
  ['3. Цели','Оформление заказов, работа корзины, поддержка. Реклама и профилирование не ведутся.'],
  ['4. Cookie','Только технические записи localStorage: содержимое корзины и флаг согласия. Аналитические и маркетинговые cookie не используются.'],
  ['5. Хранение и защита','При подключении бэкенда: пароли — только в виде криптографических хэшей, доступ к серверам ограничен, технические логи — до 90 дней.'],
  ['6. Передача третьим лицам','Платёжному провайдеру — в объёме, нужном для оплаты. Иным лицам — только по законным основаниям.'],
  ['7. Твои права','Ты можешь запросить копию, исправление или удаление своих данных, написав на почту оператора. Ответ — в течение 30 дней. Данные в браузере удаляются очисткой данных сайта.'],
  ['8. Изменения политики','Актуальная редакция всегда на этой странице. Существенные изменения анонсируются в новостях проекта.']];

/* ---------- иконки (inline SVG, стиль lucide) ---------- */
const ICONS={
  x:'<path d="M6 6l12 12M18 6L6 18"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  download:'<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
  copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
  check:'<path d="M4 12l5 5L20 7"/>',chevD:'<path d="M6 9l6 6 6-6"/>',chevL:'<path d="M15 6l-6 6 6 6"/>',chevR:'<path d="M9 6l6 6-6 6"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  users:'<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a7 7 0 0 1 14 0v1M16 4a4 4 0 0 1 0 8M22 21v-1a7 7 0 0 0-5-6.7"/>',
  shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  shieldCheck:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  car:'<path d="M5 11l1.5-4.5h11L19 11M3 16v-3a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3H3zM6 16v2M18 16v2"/><circle cx="7.5" cy="13.5" r=".5"/><circle cx="16.5" cy="13.5" r=".5"/>',
  briefcase:'<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
  landmark:'<path d="M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M3 10l9-6 9 6z"/>',
  message:'<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l2.2-3.3A8.5 8.5 0 1 1 21 11.5z"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
  play:'<path d="M8 5v14l11-7z"/>',cart:'<circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M3 4h2l2.6 12h10.8L21 8H6"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',
  trash:'<path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
  alert:'<path d="M12 3l10 18H2zM12 10v4M12 17.5v.5"/>',
  wifiOff:'<path d="M2 6c6-4.5 14-4.5 20 0M5.5 10c4-3 9-3 13 0M9 14c2-1.5 4-1.5 6 0M12 18h.01M3 3l18 18"/>',
  gauge:'<path d="M3.5 15a9 9 0 1 1 17 0M12 13l4-4"/><circle cx="12" cy="13" r="1"/>',
  link:'<path d="M10 14a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  send:'<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
  youtube:'<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/>',
  gamepad:'<path d="M6 9h12a4 4 0 0 1 4 4v1a3 3 0 0 1-5.5 1.7L15 14H9l-1.5 1.7A3 3 0 0 1 2 14v-1a4 4 0 0 1 4-4zM8 11v3M6.5 12.5h3M16 11.5h.01M18 13.5h.01"/>',
  monitor:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  apple:'<path d="M12 7c1-2 3-3 5-2 3 1.5 3 6 0 10-1.5 2-3 2-5 1-2 1-3.5 1-5-1-3-4-3-8.5 0-10 2-1 4 0 5 2zM12 7c0-2 1-3 3-4"/>',
  terminal:'<path d="M4 17l6-5-6-5M12 19h8"/>',refresh:'<path d="M21 12a9 9 0 1 1-2.6-6.4M21 3v6h-6"/>',
  zap:'<path d="M13 2L4 14h6l-1 8 9-12h-6z"/>',hdd:'<path d="M3 13h18v6H3zM5 13l2-7h10l2 7M7 16h.01M11 16h.01"/>',
  arrowR:'<path d="M4 12h16M14 6l6 6-6 6"/>',crosshair:'<circle cx="12" cy="12" r="7"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'};
const I=(n,s=18)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]||''}</svg>`;
const socIcon=id=>id==='vk'?'<span class="vk-ic" aria-hidden="true">VK</span>':I({telegram:'send',discord:'gamepad',youtube:'youtube'}[id]||'link',20);

/* ---------- утилиты ---------- */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const fmtInt=n=>n.toLocaleString('ru-RU');
const fmtMoney=n=>'$'+n.toLocaleString('ru-RU');
const fmtDate=d=>new Date(d).toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'});
const fmtDT=d=>new Date(d).toLocaleString('ru-RU',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
const plural=(n,f)=>{const a=Math.abs(n)%100,b=a%10;return a>10&&a<20?f[2]:b>1&&b<5?f[1]:b===1?f[0]:f[2]};
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
let seed=42; const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
const newsDate=p=>new Date(Date.now()-p.daysAgo*864e5);
function ph(label,sub,hue,w=1280,h=720){
  const s=`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='hsl(${hue},22%,10%)'/><stop offset='1' stop-color='hsl(${hue+30},30%,17%)'/></linearGradient><pattern id='p' width='40' height='40' patternUnits='userSpaceOnUse'><path d='M40 0H0V40' fill='none' stroke='hsla(${hue},80%,60%,0.07)'/></pattern></defs><rect width='${w}' height='${h}' fill='url(#g)'/><rect width='${w}' height='${h}' fill='url(#p)'/><g stroke='hsla(${hue},90%,62%,0.5)' fill='none' stroke-width='2'><circle cx='${w-110}' cy='110' r='46'/><path d='M${w-110} 44v132M${w-176} 110h132'/></g><path d='M0 ${h-90}L${w} ${h-210}V${h}H0Z' fill='hsla(${hue},60%,50%,0.08)'/><text x='48' y='64' font-family='sans-serif' font-size='18' letter-spacing='6' fill='hsl(${hue},90%,62%)'>ORION // CRMP</text><text x='48' y='${h-96}' font-family='sans-serif' font-size='${Math.round(w/24)}' font-weight='bold' fill='#E6EAE7'>${esc(label)}</text><text x='48' y='${h-52}' font-family='sans-serif' font-size='${Math.round(w/48)}' fill='#8A948E'>${esc(sub)}</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);
}
async function copyText(t,msg){
  let ok=true;
  try{await navigator.clipboard.writeText(t)}
  catch{const ta=document.createElement('textarea');ta.value=t;ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch{ok=false}ta.remove()}
  toast(ok?'success':'error',ok?(msg||'Скопировано'):'Не удалось скопировать — выдели вручную');
}
function toast(type,msg){
  const ic={success:'check',error:'alert',info:'info'}[type];
  const el=document.createElement('div');el.className='toast t-'+type;
  el.innerHTML=`${I(ic,16)}<span>${esc(msg)}</span><button data-action="toast-close" aria-label="Закрыть уведомление">${I('x',14)}</button>`;
  $('#toasts').appendChild(el);setTimeout(()=>el.remove(),3500);
}

/* ---------- состояние ---------- */
const state={
  stats:{tab:'playtime',sort:'hours',dir:'desc',server:'',q:'',page:1},
  news:{cat:'',q:'',page:1}, rules:{q:''}, cart:{}, lb:0
};
const live={updatedAt:0,servers:[]};
let sliderTimer=null,lastFocus=null;
const app=$('#app'),modalRoot=$('#modal-root'),metaDesc=$('#meta-desc');
const TAB_FIELD={playtime:'hours',wealth:'wealth',faction:'fp'};
const TABS=[['playtime','Время в игре'],['wealth','Капитал'],['faction','Фракции']];

/* ---------- демо-данные рейтинга и аптайма ---------- */
const STATS=[];
SITE.servers.forEach(s=>NICKS.forEach(n=>STATS.push({nick:n,server:s.slug,serverName:s.name,
  level:1+Math.floor(rnd()*30),hours:Math.round(rnd()*2500),wealth:Math.round(rnd()*9e7),
  faction:FACTIONS[Math.floor(rnd()*FACTIONS.length)],fp:Math.round(rnd()*12000)})));
const UPTIME={};
SITE.servers.forEach((s,si)=>{let sd=si*997+13;const r=()=>(sd=(sd*1103515245+12345)%2147483648)/2147483648;
  UPTIME[s.slug]=Array.from({length:30},(_,i)=>{const checks=4320;const out=r()<(si===2?.12:.06)?Math.floor(r()*90):Math.floor(r()*3);
    return{day:new Date(Date.now()-(29-i)*864e5),p:Math.max(0,(checks-out*3)/checks)}})});

/* ---------- живой онлайн (демо-поллер) ----------
   Боевой режим: замени тело pollLive на:
   fetch('/api/servers').then(r=>r.json()).then(d=>{live.servers=d.servers;live.updatedAt=d.updatedAt;refreshLive()}) */
function pollLive(){
  live.servers=SITE.servers.map((s,i)=>{
    if(s.mock.offline)return{...s,online:false,players:0,ping:null};
    const wave=Math.sin(Date.now()/6e5+i*1.7)*.18+(Math.random()-.5)*.06;
    return{...s,online:true,players:Math.max(0,Math.min(s.slots,Math.round(s.mock.base*(1+wave)))),ping:18+i*7+Math.floor(Math.random()*12)};
  });
  live.updatedAt=Date.now();refreshLive();
}
const isStale=()=>Date.now()-live.updatedAt>45000;
function refreshLive(){
  $$('[data-live]').forEach(el=>{
    const k=el.dataset.live;
    if(k==='summary')el.innerHTML=onlineSummary();
    if(k==='servers')el.innerHTML=serverCards();
    if(k==='status')el.innerHTML=statusCards();
  });
}
function onlineSummary(){
  const total=live.servers.reduce((a,s)=>a+(s.online?s.players:0),0);
  return `<div class="row"><span class="online-total">${I('users')}Онлайн сейчас: <b class="accent">${fmtInt(total)}</b></span>${isStale()?'<span class="badge b-warn">данные устарели</span>':''}</div>
  <div class="srv-chips">${live.servers.map(s=>`<a class="srv-chip" href="#/status">${esc(s.name)}: <b class="${s.online?'accent':''}" ${s.online?'':'style="color:var(--danger)"'}>${s.online?fmtInt(s.players):'оффлайн'}</b></a>`).join('')}</div>`;
}
function serverCards(){
  return `${isStale()?'<p class="mt-2" style="margin-bottom:16px"><span class="badge b-warn">данные устарели — показываем последние значения</span></p>':''}
  <div class="grid-3">${live.servers.map(s=>`
    <div class="card card-hover srv-card">
      <div class="srv-head"><h3 class="h-display">${esc(s.name)}</h3>${s.online?'<span class="badge b-ok pulse">онлайн</span>':'<span class="badge b-danger">оффлайн</span>'}</div>
      ${s.online?`<div><div class="srv-meta"><span>${fmtInt(s.players)} / ${fmtInt(s.slots)} ${plural(s.slots,['слот','слота','слотов'])}</span><span>${I('gauge',13)} ${s.ping} мс</span></div>
        <div class="progress" role="progressbar" aria-valuenow="${s.players}" aria-valuemin="0" aria-valuemax="${s.slots}" aria-label="Заполненность ${esc(s.name)}"><i style="width:${Math.round(s.players/s.slots*100)}%"></i></div></div>
        <button class="btn btn-primary btn-block" data-action="copy" data-copy="${s.ip}:${s.port}" data-msg="IP ${s.ip}:${s.port} скопирован — вставь в лаунчер" style="margin-top:auto">${I('copy',15)}Играть</button>`
      :`<p class="small muted" style="flex:1;display:flex;gap:8px;align-items:center">${I('wifiOff',15)}Сервер недоступен. Подробности — в разделе «Статус».</p><a class="small accent" href="#/status" style="text-decoration:underline">Что случилось?</a>`}
    </div>`).join('')}</div>`;
}
function statusCards(){
  return `<div class="row small muted" style="margin-bottom:16px"><span>Обновлено: ${live.updatedAt?fmtDT(live.updatedAt):'нет данных'}</span>${isStale()?'<span class="badge b-warn">данные устарели</span>':''}<span style="font-size:12px">· опрос каждые 20 секунд</span></div>
  <div class="grid-3">${live.servers.map(s=>`
    <div class="card pad"><div class="srv-head"><h3 class="h-display" style="font-size:20px">${esc(s.name)}</h3>${s.online?'<span class="badge b-ok pulse">онлайн</span>':'<span class="badge b-danger">оффлайн</span>'}</div>
    <p class="small muted mt-2">${s.ip}:${s.port}</p>
    ${s.online?`<div class="mt-3"><div class="srv-meta"><span>${fmtInt(s.players)} / ${fmtInt(s.slots)}</span><span>${s.ping} мс</span></div><div class="progress" role="progressbar" aria-valuenow="${s.players}" aria-valuemin="0" aria-valuemax="${s.slots}" aria-label="Заполненность ${esc(s.name)}"><i style="width:${Math.round(s.players/s.slots*100)}%"></i></div></div>`:''}
    </div>`).join('')}</div>`;
}

/* ---------- строительные блоки ---------- */
const secHead=(k,t,d)=>`<div class="sec-head"><p class="kicker">${k}</p><h2 class="h-display">${t}</h2>${d?`<p>${d}</p>`:''}</div>`;
const crumbs=arr=>`<nav class="crumbs" aria-label="Хлебные крошки">${arr.map((c,i)=>`${i?I('chevR',13):''}${c[1]?`<a href="${c[1]}">${c[0]}</a>`:`<span aria-current="page">${c[0]}</span>`}`).join('')}</nav>`;
const accHTML=items=>`<div class="card acc">${items.map((it,i)=>`
  <div class="acc-item"><h3><button class="acc-btn" data-action="acc" aria-expanded="false" aria-controls="acc-${i}">${esc(it[0])}${I('chevD')}</button></h3>
  <div class="acc-body" id="acc-${i}" role="region" aria-hidden="true"><div><p>${esc(it[1])}</p></div></div></div>`).join('')}</div>`;
function pager(page,pages,action){
  if(pages<=1)return'';
  const nums=Array.from({length:pages},(_,i)=>i+1).filter(p=>p===1||p===pages||Math.abs(p-page)<=2);
  let h=`<nav class="pager" aria-label="Пагинация">`;
  if(page>1)h+=`<button class="btn btn-secondary btn-sm" data-action="${action}" data-p="${page-1}" aria-label="Предыдущая страница">${I('chevL',15)}</button>`;
  nums.forEach((p,i)=>{if(i&&nums[i-1]!==p-1)h+='<span class="ellipsis">…</span>';
    h+=`<button class="btn btn-sm ${p===page?'on':'btn-secondary'}" data-action="${action}" data-p="${p}" ${p===page?'aria-current="page"':''}>${p}</button>`});
  if(page<pages)h+=`<button class="btn btn-secondary btn-sm" data-action="${action}" data-p="${page+1}" aria-label="Следующая страница">${I('chevR',15)}</button>`;
  return h+'</nav>';
}
const newsCard=p=>`<a class="card card-hover news-card" href="#/news/${p.slug}">
  <div class="cover"><img src="${ph('НОВОСТЬ',p.title.slice(0,34),p.hue)}" alt="" width="1280" height="720" loading="lazy"></div>
  <div class="news-body"><div class="news-meta"><span class="badge">${esc(p.cat)}</span><time datetime="${newsDate(p).toISOString()}">${fmtDate(newsDate(p))}</time></div>
  <h3 class="h-display">${esc(p.title)}</h3><p>${esc(p.excerpt)}</p></div></a>`;

/* ---------- страницы ---------- */
function Home(){
  const nums=[[SITE.foundedYear,'Год основания',true,''],[SITE.stats.vehicles,'Моделей в автопарке',false,'+'],[SITE.stats.fractions,'Госслужб и фракций',false,''],[SITE.stats.servers,'Сервера',false,'']];
  return {title:`${SITE.name} — ролевой сервер GTA San Andreas на CRMP 0.3e`,desc:SITE.tagline,html:`
  <section class="wrap hero" aria-labelledby="hero-t">
    <div><p class="kicker">CRMP 0.3e · GTA San Andreas · ${SITE.stats.servers} сервера</p>
      <h1 id="hero-t" class="h-display">${SITE.slogan}</h1>
      <p class="lead">${SITE.tagline} Скачай лаунчер, укажи ник — и ты в городе.</p>
      <div class="row mt-6"><a class="btn btn-primary btn-lg" href="#/download">${I('download')}Скачать лаунчер</a>
      <button class="btn btn-secondary btn-lg" data-action="trailer">${I('play',17)}Смотреть трейлер</button></div>
      <div class="card online-box" data-live="summary">${onlineSummary()}</div></div>
    <div class="reveal"><div class="hero-media" id="hero-slider" aria-hidden="true">
      ${GALLERY.slice(0,3).map((g,i)=>`<img class="slide${i?'':' on'}" src="${ph('ORION CRMP',g[0],g[1])}" alt="" width="1280" height="720" ${i?'loading="lazy"':''}>`).join('')}
      <div class="dots">${[0,1,2].map(i=>`<span class="dot${i?'':' on'}"></span>`).join('')}</div></div></div>
  </section>
  <section class="wrap section" aria-labelledby="s-start">${secHead('Быстрый старт','Как начать за три шага','Никаких танцев с модами: всё внутри лаунчера.')}
    <div class="grid-3">${STEPS.map((s,i)=>`<div class="reveal" style="transition-delay:${i*80}ms"><div class="card card-hover pad" style="height:100%"><p class="step-num">0${s.n}</p><h3 class="h-display mt-3" style="font-size:20px">${s.t}</h3><p class="small muted mt-2">${s.d}</p></div></div>`).join('')}</div>
    <a class="row small accent mt-4" href="#/start" style="display:inline-flex;text-decoration:underline;text-underline-offset:4px">Подробная инструкция со скриншотами ${I('arrowR',14)}</a></section>
  <section class="band section" aria-labelledby="s-launch"><div class="wrap grid-2" style="gap:40px;align-items:center">
    <div>${secHead('Лаунчер','Один установщик — всё внутри','Игра, CRMP и файлы сервера единым комплектом. Обновления приходят автоматически.')}
      <ul style="list-style:none;display:grid;gap:12px;font-size:14px" class="muted">
        <li class="row"><span class="accent">${I('monitor',16)}</span>${SITE.launcher.os} · ${SITE.launcher.sizeMb} МБ</li>
        <li class="row"><span class="accent">${I('refresh',16)}</span>Автообновления и проверка целостности файлов</li>
        <li class="row"><span class="accent">${I('zap',16)}</span>Быстрый вход: ник сохраняется, сервер в один клик</li>
        <li class="row"><span class="accent">${I('hdd',16)}</span>Версия ${SITE.launcher.version} от ${SITE.launcher.releasedAt} · SHA-256 на странице скачивания</li></ul>
      <div class="row mt-6"><a class="btn btn-primary" href="#/download">${I('download',16)}Скачать v${SITE.launcher.version}</a>
      <a class="small muted" href="${SITE.contacts.telegram}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline">Проблема с установкой? Поддержка</a></div></div>
    <div class="reveal"><img src="${ph('ЛАУНЧЕР','Выбор сервера и ввод ника',130)}" alt="Окно лаунчера ORION: выбор сервера и ввод ника" width="1280" height="720" loading="lazy" style="border-radius:8px;border:1px solid var(--line)"></div></div></section>
  <section class="wrap section" aria-label="Цифры проекта"><div class="num-grid">
    ${nums.map((n,i)=>`<div class="reveal" style="transition-delay:${i*60}ms"><div class="card num"><b>${n[2]?n[0]:`<span class="count" data-to="${n[0]}" data-suffix="${n[3]}">0</span>`}</b><span>${n[1]}</span></div></div>`).join('')}</div>
    ${SITE.demo?'<p class="small muted mt-3" style="text-align:center;opacity:.7">Цифры демонстрационные — меняются в SITE (script.js)</p>':''}</section>
  <section class="wrap section" aria-labelledby="s-feat">${secHead('Геймплей','Город, в котором есть чем заняться','Системы связаны между собой: служба влияет на экономику, экономика — на быт.')}
    <div class="grid-3">${FEATURES.map((f,i)=>`<div class="reveal" style="transition-delay:${(i%3)*80}ms"><div class="card card-hover pad" style="height:100%"><span class="feat-icon">${I(f.ic,24)}</span><h3 class="h-display mt-4" style="font-size:20px">${f.t}</h3><p class="small muted mt-2">${f.d}</p></div></div>`).join('')}</div></section>
  <section class="wrap section" id="play" aria-labelledby="s-srv">${secHead('Серверы','Выбери свой сервер','«Играть» копирует IP:порт — вставь его в лаунчер или подключись через список серверов.')}<div data-live="servers">${serverCards()}</div></section>
  <section class="wrap section" aria-labelledby="s-gal">${secHead('Скриншоты','Как это выглядит в игре','')}
    <div class="gallery">${GALLERY.map((g,i)=>`<button class="g-item" data-action="lb-open" data-i="${i}" aria-label="Открыть скриншот: ${esc(g[0])}"><img src="${ph('СКРИНШОТ 0'+(i+1),g[0],g[1])}" alt="${esc(g[0])}" width="1280" height="720" loading="lazy"></button>`).join('')}</div></section>
  <section class="wrap section" aria-labelledby="s-news"><div class="row between" style="align-items:flex-end">${secHead('Новости','Последнее из штаба','')}<a class="small accent" href="#/news" style="margin-bottom:32px;text-decoration:underline">Все новости</a></div>
    <div class="grid-3">${[...NEWS].sort((a,b)=>a.daysAgo-b.daysAgo).slice(0,3).map(newsCard).join('')}</div></section>
  <section class="band section" aria-labelledby="s-soc"><div class="wrap">${secHead('Сообщество','Мы на связи каждый день','Анонсы, розыгрыши, поиск тимы и помощь — на официальных площадках.')}
    <div class="grid-4">${SITE.socials.map((s,i)=>`<div class="reveal" style="transition-delay:${i*60}ms"><a class="card card-hover soc-card" href="${s.url}" target="_blank" rel="noopener noreferrer">
      <span class="soc-head">${socIcon(s.id)}<b>${s.label}</b></span><p class="small muted mt-2">${s.desc}</p>
      <p class="soc-subs">${fmtInt(s.subs)} <span>подписчиков</span></p></a></div>`).join('')}</div></div></section>
  <section class="wrap section" aria-labelledby="s-faq">${secHead('FAQ','Вопросы, которые задают чаще всего','')}
    <div style="max-width:760px">${accHTML(FAQ)}</div>
    <p class="small muted mt-4">Не нашёл ответ? <a class="accent" style="text-decoration:underline" href="mailto:${SITE.contacts.email}">Напиши в поддержку</a> — отвечаем ${SITE.contacts.hours}.</p></section>`,
  mount(){
    if(reduced())return;
    let i=0;const slides=$$('#hero-slider .slide'),dots=$$('#hero-slider .dot');
    sliderTimer=setInterval(()=>{i=(i+1)%3;slides.forEach((s,k)=>s.classList.toggle('on',k===i));dots.forEach((d,k)=>d.classList.toggle('on',k===i))},6000);
  }};
}
function Start(){
  return {title:'Как начать играть',desc:'Пошаговая инструкция: скачай лаунчер ORION, укажи ник и выбери сервер. Решение частых ошибок и системные требования.',html:`
  <div class="wrap section">${crumbs([['Главная','#/'],['Как начать']])}${secHead('Инструкция','Как начать играть','От скачивания до первого патруля — примерно десять минут.')}
  <ol style="list-style:none;display:grid;gap:32px">${STEPS.map((s,i)=>`<li class="reveal grid-2" style="align-items:center;gap:24px">
    <div ${i%2?'style="order:2"':''}><p class="step-num" style="font-size:48px">0${s.n}</p><h2 class="h-display mt-2" style="font-size:24px">${s.t}</h2><p class="muted mt-3">${s.d}</p></div>
    <img src="${ph('ШАГ 0'+s.n,s.t,s.hue)}" alt="Шаг ${s.n}: ${esc(s.t)}" width="1280" height="720" loading="lazy" style="border-radius:8px;border:1px solid var(--line)"></li>`).join('')}</ol>
  <div class="grid-2 mt-12" style="gap:32px;align-items:start">
    <section aria-labelledby="req"><h2 id="req" class="h-display" style="font-size:24px;margin-bottom:16px">Системные требования</h2>
      <div class="card table-wrap"><table class="table" style="min-width:480px"><caption class="sr-only" style="position:absolute;left:-9999px">Минимальные и рекомендуемые требования</caption>
      <thead><tr><th scope="col">Параметр</th><th scope="col">Минимум</th><th scope="col">Рекомендуем</th></tr></thead>
      <tbody>${Object.keys(SITE.requirements.min).map(k=>`<tr><th scope="row" style="font-weight:500">${k}</th><td class="muted">${SITE.requirements.min[k]}</td><td class="muted">${SITE.requirements.rec[k]}</td></tr>`).join('')}</tbody></table></div></section>
    <section aria-labelledby="errs"><h2 id="errs" class="h-display" style="font-size:24px;margin-bottom:16px">Частые ошибки</h2>${accHTML(START_ERRORS)}</section></div>
  <div class="row mt-12"><a class="btn btn-primary btn-lg" href="#/download">${I('download')}Скачать лаунчер</a>
  <p class="small muted">Не получилось? <a class="accent" style="text-decoration:underline" href="${SITE.contacts.telegram}" target="_blank" rel="noopener noreferrer">Поддержка в Telegram</a></p></div></div>`};
}
function Download(){
  const L=SITE.launcher;
  return {title:'Скачать лаунчер',desc:`Скачать лаунчер ${SITE.name} для Windows 10/11: версия ${L.version}, SHA-256, чейнджлог и решение проблем SmartScreen.`,html:`
  <div class="wrap section">${crumbs([['Главная','#/'],['Скачать']])}${secHead('Загрузка','Скачать лаунчер','Официальный установщик: игра, CRMP и файлы сервера. Обновляется сам.')}
  <div class="grid-2" style="gap:32px;align-items:start">
    <div style="display:grid;gap:32px">
      <div class="card pad" style="padding:24px">
        <div class="row"><h2 class="h-display" style="font-size:24px">Лаунчер ${L.version}</h2><span class="badge b-ok">актуальная версия</span></div>
        <dl class="dl-meta"><div><dt>ОС</dt><dd>${L.os}</dd></div><div><dt>Размер</dt><dd>${L.sizeMb} МБ</dd></div><div><dt>Обновлён</dt><dd>${L.releasedAt}</dd></div><div><dt>Твоя ОС</dt><dd id="os-det">…</dd></div></dl>
        <p class="warn-box" id="os-warn" hidden>Лаунчер собран под Windows. На macOS/Linux игра запускается через Wine/Proton — официальной поддержки этих ОС пока нет.</p>
        <div class="row mt-6"><button class="btn btn-primary btn-lg" data-action="download" id="dl-btn">${I('monitor')}Скачать для Windows</button>
        ${L.mirror?`<a class="btn btn-secondary btn-lg" href="${L.mirror}" rel="noopener noreferrer">Зеркало</a>`:''}</div>
        <div class="mt-6"><p class="kicker" style="letter-spacing:.15em">Контрольная сумма SHA-256</p>
        ${L.sha256?`<div class="sha-box"><code>${L.sha256}</code><button class="btn btn-secondary btn-sm" data-action="copy" data-copy="${L.sha256}" data-msg="SHA-256 скопирован">${I('copy',14)}Копировать</button></div>
        <p class="small muted mt-2">Проверка в PowerShell: <code class="accent">Get-FileHash .\\OrionLauncher.exe -Algorithm SHA256</code></p>`
        :'<p class="small muted mt-2">Checksum появится после загрузки реального установщика (SITE.launcher.sha256).</p>'}</div>
      </div>
      <section aria-labelledby="smart"><h2 id="smart" class="h-display" style="font-size:24px;margin-bottom:16px">SmartScreen и антивирус</h2>${accHTML(SMART)}</section></div>
    <div class="card pad" style="padding:24px"><h2 class="h-display" style="font-size:24px;margin-bottom:16px">Что нового</h2>
      <div class="prose">${L.changelog}</div>
      <p class="small muted mt-6" style="border-top:1px solid var(--line);padding-top:16px">Вопросы по установке — <a class="accent" style="text-decoration:underline" href="${SITE.contacts.telegram}" target="_blank" rel="noopener noreferrer">поддержка</a>, ежедневно ${SITE.contacts.hours}.</p></div></div></div>`,
  mount(){
    const ua=navigator.userAgent;
    const os=/Windows/i.test(ua)?'Windows':/Mac/i.test(ua)?'macOS':/Android/i.test(ua)?'Android':/Linux/i.test(ua)?'Linux':'Неизвестно';
    $('#os-det').textContent=os;
    if(os!=='Windows'&&os!=='Неизвестно')$('#os-warn').hidden=false;
  }};
}
function newsFiltered(){
  const{cat,q}=state.news;
  return [...NEWS].sort((a,b)=>a.daysAgo-b.daysAgo)
    .filter(p=>(!cat||p.cat===cat)&&(!q||(p.title+p.excerpt).toLowerCase().includes(q.toLowerCase())));
}
function newsResults(){
  const rows=newsFiltered(),{page}=state.news,per=6,pages=Math.ceil(rows.length/per)||1;
  const slice=rows.slice((page-1)*per,page*per);
  return (slice.length?`<div class="grid-3">${slice.map(newsCard).join('')}</div>`
    :'<div class="card pad" style="padding:40px;text-align:center"><p class="h-display" style="font-size:20px">Ничего не нашлось</p><p class="small muted mt-2">Попробуй другой запрос или сбрось фильтры.</p></div>')
    +pager(page,pages,'news-page');
}
function News(){
  const cats=[...new Set(NEWS.map(p=>p.cat))];
  return {title:'Новости',desc:'Обновления, события и техработы ORION crmp: что изменилось на серверах и что готовится.',html:`
  <div class="wrap section">${crumbs([['Главная','#/'],['Новости']])}${secHead('Лента','Новости проекта','Обновления, события и техработы — без воды.')}
  <div class="search-box" style="max-width:480px;margin-bottom:24px">${I('search',15)}<label><span style="position:absolute;left:-9999px">Поиск по новостям</span>
  <input class="input" id="news-q" placeholder="Поиск по новостям…" value="${esc(state.news.q)}"></label></div>
  <div class="chips" style="margin-bottom:32px" role="group" aria-label="Категории">
    <button class="btn btn-sm ${state.news.cat?'btn-secondary':'btn-primary'}" data-action="news-cat" data-cat="">Все</button>
    ${cats.map(c=>`<button class="btn btn-sm ${state.news.cat===c?'btn-primary':'btn-secondary'}" data-action="news-cat" data-cat="${esc(c)}">${esc(c)}</button>`).join('')}</div>
  <div id="news-results">${newsResults()}</div></div>`,
  mount(){$('#news-q').addEventListener('input',e=>{state.news.q=e.target.value;state.news.page=1;$('#news-results').innerHTML=newsResults()})}};
}
function Article(slug){
  const p=NEWS.find(x=>x.slug===slug);
  if(!p)return NotFound();
  return {title:p.title,desc:p.excerpt,html:`
  <article class="wrap section article">${crumbs([['Главная','#/'],['Новости','#/news'],[p.title]])}
  <div class="row small muted" style="margin-bottom:16px"><span class="badge">${esc(p.cat)}</span><time datetime="${newsDate(p).toISOString()}">${fmtDate(newsDate(p))}</time><span>· Команда ORION</span></div>
  <h1 class="h-display" style="font-size:clamp(28px,5vw,38px)">${esc(p.title)}</h1>
  <img class="mt-6" src="${ph('НОВОСТЬ',p.title.slice(0,34),p.hue)}" alt="" width="1280" height="720" style="border-radius:8px;border:1px solid var(--line)">
  <div class="prose mt-8">${p.html}</div>
  <p class="small muted mt-8" style="border-top:1px solid var(--line);padding-top:20px">Обсудить новость — в <a class="accent" style="text-decoration:underline" href="${SITE.socials[0].url}" target="_blank" rel="noopener noreferrer">Telegram</a> и <a class="accent" style="text-decoration:underline" href="${SITE.socials[2].url}" target="_blank" rel="noopener noreferrer">Discord</a>.</p></article>`};
}
function rulesResults(){
  const q=state.rules.q.trim().toLowerCase();
  const secs=RULES.map(s=>({...s,items:s.items.filter(it=>!q||it[1].toLowerCase().includes(q)||s.title.toLowerCase().includes(q))})).filter(s=>s.items.length);
  const count=secs.reduce((a,s)=>a+s.items.length,0);
  return (q?`<p class="small muted" role="status" style="margin-bottom:16px">Найдено пунктов: ${count}</p>`:'')
  +(secs.length?secs.map(s=>`<section class="rule-sec" id="${s.id}" aria-labelledby="h-${s.id}">
    <div class="row" style="margin-bottom:16px"><h2 id="h-${s.id}" class="h-display">${s.title}</h2><span class="badge ${s.kind==='wiki'?'b-warn':'b-ok'}">${s.kind==='wiki'?'вики':'правила'}</span></div>
    <ol class="card" style="list-style:none">${s.items.map(it=>`<li class="rule-item" id="p-${it[0]}">
      <span class="rule-id">${it[0].replace('-','.')}</span><p>${esc(it[1])}</p>
      <button class="rule-copy" data-action="rule-copy" data-id="${it[0]}" aria-label="Скопировать ссылку на пункт ${it[0]}">${I('link',15)}</button></li>`).join('')}</ol></section>`).join('')
  :`<p class="muted">По запросу «${esc(state.rules.q)}» ничего нет. Попробуй «DM», «бан» или «ипотека».</p>`);
}
function Rules(){
  return {title:'Правила и вики',desc:'Правила серверов ORION crmp с наказаниями по каждому пункту и вики для новичков: госслужбы, экономика, первые шаги.',html:`
  <div class="wrap section">${crumbs([['Главная','#/'],['Правила и вики']])}${secHead('База знаний','Правила и вики','Каждый пункт — с якорной ссылкой: удобно ссылаться при спорах. Наказания привязаны к пунктам.')}
  <div class="rules-layout"><aside class="rules-side">
    <div class="search-box">${I('search',15)}<label><span style="position:absolute;left:-9999px">Поиск по правилам и вики</span>
    <input class="input" id="rules-q" placeholder="Поиск по тексту…" value="${esc(state.rules.q)}"></label></div>
    <nav class="card" aria-label="Разделы правил и вики">${RULES.map(s=>`<button data-action="rule-goto" data-t="${s.id}">${s.title}${s.kind==='wiki'?'<span class="tag">wiki</span>':''}</button>`).join('')}</nav>
  </aside><div id="rules-results">${rulesResults()}</div></div></div>`,
  mount(){$('#rules-q').addEventListener('input',e=>{state.rules.q=e.target.value;$('#rules-results').innerHTML=rulesResults()})}};
}
function statsRows(){
  const st=state.stats;
  const rows=STATS.filter(r=>(!st.server||r.server===st.server)&&(!st.q||r.nick.toLowerCase().includes(st.q.toLowerCase())));
  rows.sort((a,b)=>st.dir==='desc'?b[st.sort]-a[st.sort]:a[st.sort]-b[st.sort]);
  return rows;
}
function statsResults(){
  const st=state.stats,rows=statsRows(),per=10,pages=Math.ceil(rows.length/per)||1;
  const slice=rows.slice((st.page-1)*per,st.page*per);
  const th=(f,label)=>`<th scope="col"><button class="th-sort" data-action="stats-sort" data-f="${f}" aria-label="Сортировать: ${label}">${label}${st.sort===f?I(st.dir==='desc'?'chevD':'chevD',13):''}</button></th>`;
  const hot=f=>st.tab===({hours:'playtime',wealth:'wealth',fp:'faction'}[f])?' class="accent"':'';
  return `<p class="small muted" style="margin-bottom:12px" role="status">Найдено: ${rows.length}</p>`+
  (slice.length?`<div class="card table-wrap"><table class="table"><caption style="position:absolute;left:-9999px">Таблица лидеров</caption>
  <thead><tr><th scope="col">#</th><th scope="col">Ник</th><th scope="col">Сервер</th><th scope="col">Фракция</th>${th('level','Уровень')}${th('hours','Часы')}${th('wealth','Капитал')}${th('fp','Очки фракции')}</tr></thead>
  <tbody>${slice.map((r,i)=>`<tr><td class="rank">${(st.page-1)*per+i+1}</td><td style="font-weight:500">${r.nick}</td><td class="muted">${r.serverName}</td><td class="muted">${r.faction||'—'}</td>
  <td${hot('level')}>${r.level}</td><td${hot('hours')}>${fmtInt(r.hours)}</td><td${hot('wealth')}>${fmtMoney(r.wealth)}</td><td${hot('fp')}>${fmtInt(r.fp)}</td></tr>`).join('')}</tbody></table></div>`
  :'<div class="card pad" style="padding:40px;text-align:center"><p class="h-display" style="font-size:20px">Игроки не найдены</p><p class="small muted mt-2">Смени сервер или очисти поиск.</p></div>')
  +pager(st.page,pages,'stats-page');
}
function Stats(){
  const st=state.stats;
  return {title:'Рейтинг игроков',desc:'Таблицы лидеров ORION crmp: время в игре, капитал и фракционные очки. Фильтр по серверу и поиск по нику.',html:`
  <div class="wrap section">${crumbs([['Главная','#/'],['Рейтинг']])}${secHead('Лидеры','Рейтинг игроков','Демо-набор данных. Боевые цифры подключаются выгрузкой из игровой БД.')}
  <div class="controls">
    <div class="chips" role="tablist" aria-label="Разделы рейтинга" id="stats-tabs">
      ${TABS.map(t=>`<button role="tab" aria-selected="${st.tab===t[0]}" class="btn btn-sm ${st.tab===t[0]?'btn-primary':'btn-secondary'}" data-action="stats-tab" data-id="${t[0]}">${t[1]}</button>`).join('')}</div>
    <form id="stats-form" role="search">
      <label><span style="position:absolute;left:-9999px">Сервер</span><select class="input" id="stats-srv"><option value="">Все серверы</option>
      ${SITE.servers.map(s=>`<option value="${s.slug}" ${st.server===s.slug?'selected':''}>${s.name}</option>`).join('')}</select></label>
      <label><span style="position:absolute;left:-9999px">Поиск по нику</span><input class="input" id="stats-q" placeholder="Ник игрока…" value="${esc(st.q)}"></label></form></div>
  <div id="stats-results">${statsResults()}</div></div>`,
  mount(){
    $('#stats-srv').addEventListener('change',e=>{state.stats.server=e.target.value;state.stats.page=1;$('#stats-results').innerHTML=statsResults()});
    $('#stats-q').addEventListener('input',e=>{state.stats.q=e.target.value;state.stats.page=1;$('#stats-results').innerHTML=statsResults()});
    $('#stats-form').addEventListener('submit',e=>e.preventDefault());
  }};
}
function Status(){
  const incBadge={INVESTIGATING:'<span class="badge b-danger">разбираемся</span>',MONITORING:'<span class="badge b-warn">наблюдаем</span>',RESOLVED:'<span class="badge b-ok">решено</span>'};
  return {title:'Статус серверов',desc:'Живой статус серверов ORION crmp: онлайн, аптайм за 30 дней и история инцидентов.',html:`
  <div class="wrap section">${crumbs([['Главная','#/'],['Статус']])}${secHead('Мониторинг','Статус серверов','Только то, что прислали сами серверы. Если данные устарели — честно помечаем.')}
  <div data-live="status">${statusCards()}</div>
  <h2 class="h-display mt-12" style="font-size:24px;margin-bottom:16px">Аптайм за 30 дней</h2>
  <div style="display:grid;gap:16px">${SITE.servers.map(s=>{
    const days=UPTIME[s.slug],pct=days.reduce((a,d)=>a+d.p,0)/days.length*100;
    return `<div class="card up-row"><div class="row between"><h3 class="h-display" style="font-size:18px">${s.name}</h3><span class="up-pct">${pct.toFixed(2)}%</span></div>
    <div class="up-bars" role="img" aria-label="Аптайм ${s.name} по дням: ${pct.toFixed(2)}%">${days.map(d=>{
      const cls=d.p>=.995?'u-ok':d.p>=.97?'u-warn':'u-bad';
      return `<span class="up-bar ${cls}" title="${fmtDate(d.day)}: ${(d.p*100).toFixed(1)}%"></span>`}).join('')}</div></div>`}).join('')}</div>
  <h2 class="h-display mt-12" style="font-size:24px;margin-bottom:16px">Инциденты</h2>
  <ol style="list-style:none;display:grid;gap:12px">${INCIDENTS.map(inc=>{
    const start=new Date(Date.now()-inc.hAgo*36e5),end=inc.durH?new Date(start.getTime()+inc.durH*36e5):null;
    return `<li class="card inc-line"><div><p style="font-weight:500">${inc.title} <span class="muted">· ${SITE.servers[inc.srv].name}</span></p>
    <p class="small muted mt-2">Начало: ${fmtDT(start)}${end?` · Решено: ${fmtDT(end)}`:''}${inc.note?` · ${inc.note}`:''}</p></div>${incBadge[inc.status]}</li>`}).join('')}</ol></div>`};
}
/* ---------- донат ---------- */
const cartCount=()=>Object.values(state.cart).reduce((a,b)=>a+b,0);
const cartTotal=()=>SITE.donate.items.reduce((a,it)=>a+(state.cart[it.id]||0)*it.price,0);
function saveCart(){try{localStorage.setItem('orion_cart',JSON.stringify(state.cart))}catch{}}
function setQty(id,q){if(q<=0)delete state.cart[id];else state.cart[id]=Math.min(10,q);saveCart();updateDonate();if($('#cart-lines'))renderCartBody(id)}
function donateGrid(){
  return SITE.donate.items.map(it=>`<div class="card card-hover donate-card">
  <h3 class="h-display" style="font-size:18px">${it.title}</h3><p class="small muted mt-2">${it.desc}</p>
  <ul class="perk-list">${it.perks.map(p=>`<li>${I('check',14)}${p}</li>`).join('')}</ul>
  <p class="price">${it.price} ${SITE.donate.currency}</p>
  ${state.cart[it.id]?`<div class="qty"><button data-action="cart-inc" data-id="${it.id}" data-d="-1" aria-label="Убрать ${it.title}">${I('minus',15)}</button><span aria-live="polite" style="font-weight:500">${state.cart[it.id]}</span><button data-action="cart-inc" data-id="${it.id}" data-d="1" aria-label="Добавить ${it.title}">${I('plus',15)}</button></div>`
  :`<button class="btn btn-secondary mt-3" data-action="cart-add" data-id="${it.id}">${I('plus',15)}В корзину</button>`}</div>`).join('');
}
function updateDonate(){const g=$('#donate-grid');if(g)g.innerHTML=donateGrid();const c=$('#cart-count');if(c)c.textContent=cartCount()}
function renderCartBody(focusId){
  const box=$('#cart-body');if(!box)return;
  const items=SITE.donate.items.filter(it=>state.cart[it.id]);
  box.innerHTML=!items.length?'<p class="small muted" style="padding:24px 0">Корзина пуста. Добавь услугу из витрины.</p>':`
  <ul style="list-style:none;margin-bottom:8px">${items.map(it=>`<li class="cart-line"><span>${it.title} × ${state.cart[it.id]}</span><b>${it.price*state.cart[it.id]} ${SITE.donate.currency}</b>
  <button data-action="cart-remove" data-id="${it.id}" aria-label="Удалить ${it.title}" style="color:var(--muted)">${I('trash',15)}</button></li>`).join('')}</ul>
  <p class="cart-total"><span>Итого</span><b>${cartTotal()} ${SITE.donate.currency}</b></p>
  <form id="checkout-form" style="display:grid;gap:16px">
    <label class="field"><span>Ник (Имя_Фамилия)</span><input class="input" name="nickname" required pattern="[A-Za-z]{2,20}_[A-Za-z]{2,20}" title="Латиница, формат Имя_Фамилия" placeholder="Danil_Orlov"></label>
    <label class="field"><span>Сервер</span><select class="input" name="server">${SITE.servers.map(s=>`<option value="${s.slug}">${s.name}</option>`).join('')}</select></label>
    <label class="field"><span>Email для чека (необязательно)</span><input class="input" type="email" name="email" placeholder="you@mail.ru"></label>
    <button class="btn btn-primary btn-block" type="submit">Оформить · ${cartTotal()} ${SITE.donate.currency}</button>
    <p class="small muted">Оплата — заглушка шлюза. Оформляя заказ, ты соглашаешься с офертой в пользовательском соглашении.</p></form>`;
  if(focusId){const b=box.querySelector(`[data-action="cart-remove"][data-id="${focusId}"]`);(b||box.querySelector('button,input'))?.focus()}
}
function openCart(){
  openModal(`<h2 class="h-display">Корзина</h2><div id="cart-body"></div>`,{label:'Корзина и оформление'});
  renderCartBody();
}
function Donate(){
  return {title:'Донат',desc:'Поддержка проекта ORION crmp: VIP-комфорт, косметика и слоты. Без влияния на игровой баланс.',html:`
  <div class="wrap section">${crumbs([['Главная','#/'],['Донат']])}
  <div class="row between" style="align-items:flex-start">${secHead('Поддержка проекта','Донат — комфорт, не сила','Оплата поддерживает серверы и разработку. Выдача автоматическая, в течение 15 минут после оплаты.')}
  <button class="btn btn-secondary" data-action="cart-open" aria-label="Открыть корзину">${I('cart',16)}Корзина <span class="badge b-accent" id="cart-count">${cartCount()}</span></button></div>
  <div class="grid-4" id="donate-grid">${donateGrid()}</div>
  <p class="row small muted mt-6">${I('shieldCheck',16)}Донат не влияет на баланс: никаких денег игровой экономики, оружия и уровней за оплату.</p>
  <div class="grid-3 mt-8">${[
    ['Как выдаётся','Услуги привязываются к нику и серверу. Проверь ник при оформлении: перенос на другой аккаунт — через поддержку.'],
    ['Возвраты','До активации услуги — возврат по запросу в поддержку. После активации — по правилам оферты в соглашении.'],
    ['Честный баланс','Мы не продаём игровую валюту, оружие и уровни. Если увидишь «продавцов кэша» — это мошенники, сообщи нам.']]
    .map(b=>`<div class="card pad"><h3 class="h-display" style="font-size:18px">${b[0]}</h3><p class="small muted mt-2">${b[1]}</p></div>`).join('')}</div>
  <p class="small muted mt-6">Юридические условия — в <a class="accent" style="text-decoration:underline" href="#/agreement">пользовательском соглашении</a>. Реквизиты оператора — в футере.</p></div>`};
}
const legalPage=(title,kicker,desc,sections)=>({title,desc,html:`
  <div class="wrap section article">${crumbs([['Главная','#/'],[title]])}${secHead(kicker,title,'Плейсхолдер: перед запуском адаптируй текст с юристом.')}
  <div class="prose">${sections.map(s=>`<section><h2>${s[0]}</h2><p>${s[1]}</p></section>`).join('')}</div></div>`});
const Agreement=()=>legalPage('Пользовательское соглашение','Документы','Условия использования сайта и сервисов ORION crmp.',AGREEMENT);
const Privacy=()=>legalPage('Политика обработки персональных данных','Документы','Какие данные собирает сайт ORION crmp и как их удалить.',PRIVACY);
const NotFound=()=>({title:'Страница не найдена — 404',desc:'Такой страницы нет.',html:`
  <div class="wrap err-page">${I('crosshair',40)}<p class="err-code">404</p><h1 class="h-display">Сектор не найден</h1>
  <p>Такой страницы нет: возможно, ссылка устарела или в адресе опечатка. Вернись на базу.</p>
  <div class="row mt-6"><a class="btn btn-primary" href="#/">На главную</a><a class="btn btn-secondary" href="#/start">Как начать</a></div></div>`});
const PAGES={home:Home,start:Start,download:Download,news:News,rules:Rules,stats:Stats,status:Status,donate:Donate,agreement:Agreement,privacy:Privacy};

/* ---------- модалка / лайтбокс / трейлер ---------- */
const FOCUSABLE='a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])';
function openModal(html,{label='Окно',wide=false}={}){
  if(modalRoot.hidden)lastFocus=document.activeElement;
  modalRoot.innerHTML=`<div class="overlay" data-action="modal-backdrop"><div class="modal${wide?' modal-wide':''}" role="dialog" aria-modal="true" aria-label="${esc(label)}">
  <button class="modal-x" data-action="modal-close" aria-label="Закрыть окно">${I('x')}</button>${html}</div></div>`;
  modalRoot.hidden=false;document.body.style.overflow='hidden';
  (modalRoot.querySelector(FOCUSABLE)||modalRoot).focus?.();
}
function closeModal(silent){
  if(modalRoot.hidden)return;
  modalRoot.hidden=true;modalRoot.innerHTML='';document.body.style.overflow='';
  if(!silent&&lastFocus?.focus)lastFocus.focus();
}
function lbHTML(){
  const g=GALLERY[state.lb];
  return `<figure class="lb-fig" data-lb="1"><img src="${ph('СКРИНШОТ 0'+(state.lb+1),g[0],g[1])}" alt="${esc(g[0])}" width="1280" height="720">
  <figcaption class="lb-cap"><span>${esc(g[0])}</span><span class="lb-nav">
  <button data-action="lb-nav" data-d="-1" aria-label="Предыдущий скриншот">${I('chevL',16)}</button>
  <span aria-live="polite">${state.lb+1} / ${GALLERY.length}</span>
  <button data-action="lb-nav" data-d="1" aria-label="Следующий скриншот">${I('chevR',16)}</button></span></figcaption></figure>`;
}
function openLightbox(i){state.lb=i;openModal(lbHTML(),{label:'Просмотр скриншота',wide:true});modalRoot.querySelector('[data-action="lb-nav"][data-d="1"]')?.focus()}
function lbNav(d){state.lb=(state.lb+d+GALLERY.length)%GALLERY.length;modalRoot.querySelector('.modal').innerHTML=
  `<button class="modal-x" data-action="modal-close" aria-label="Закрыть окно">${I('x')}</button>`+lbHTML();
  modalRoot.querySelector(`[data-action="lb-nav"][data-d="${d}"]`)?.focus()}
function openTrailer(){
  const u=SITE.trailerUrl;
  const embed=u?u.replace('watch?v=','embed/').replace('youtu.be/','www.youtube-nocookie.com/embed/'):'';
  openModal(embed?`<div style="aspect-ratio:16/9"><iframe src="${embed}" title="Трейлер ORION crmp" style="width:100%;height:100%;border:0;border-radius:6px" allow="accelerometer;autoplay;encrypted-media;picture-in-picture" allowfullscreen></iframe></div>`
  :`<div style="text-align:center;padding:40px 0"><p class="h-display" style="font-size:20px">Трейлер в производстве</p><p class="small muted mt-2">Ролик появится здесь и на YouTube-канале. Ссылка задаётся в SITE.trailerUrl.</p></div>`,
  {label:'Трейлер проекта',wide:true});
}

/* ---------- анимации ---------- */
let revealIO=null,countIO=null;
function initReveal(){
  revealIO?.disconnect();
  const els=$$('.reveal');
  if(reduced()){els.forEach(e=>e.classList.add('in'));return}
  revealIO=new IntersectionObserver(en=>en.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');revealIO.unobserve(x.target)}}),{threshold:.12});
  els.forEach(e=>revealIO.observe(e));
}
function initCounts(){
  countIO?.disconnect();
  const els=$$('.count');
  countIO=new IntersectionObserver(en=>en.forEach(x=>{
    if(!x.isIntersecting)return;countIO.unobserve(x.target);
    const el=x.target,to=+el.dataset.to,suf=el.dataset.suffix||'';
    if(reduced()){el.textContent=fmtInt(to)+suf;return}
    const t0=performance.now();
    const tick=t=>{const p=Math.min(1,(t-t0)/400);el.textContent=fmtInt(Math.round(to*(1-Math.pow(1-p,3))))+suf;if(p<1)requestAnimationFrame(tick)};
    requestAnimationFrame(tick);
  }),{threshold:.4});
  els.forEach(e=>countIO.observe(e));
}

/* ---------- роутер ---------- */
function parseHash(){const seg=location.hash.replace(/^#\/?/,'').split('/').filter(Boolean);return{page:seg[0]||'home',a:seg[1]||'',b:seg[2]||''}}
function closeMenu(){$('#mobile-nav').hidden=true;const b=$('#burger');b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Открыть меню');b.innerHTML=I('menu',20)}
function route(){
  const{page,a,b}=parseHash();
  clearInterval(sliderTimer);closeModal(true);closeMenu();
  const view=(page==='news'&&a)?Article(a):(PAGES[page]?PAGES[page]():NotFound());
  app.innerHTML=view.html;
  document.title=view.title.includes(SITE.name)?view.title:`${view.title} · ${SITE.name}`;
  metaDesc.setAttribute('content',view.desc||SITE.tagline);
  $$('[data-nav]').forEach(l=>{
    const n=l.dataset.nav;
    let act=n===page;
    if(n==='rules')act=page==='rules'&&!a.startsWith('wiki');
    if(n==='wiki')act=page==='rules'&&a.startsWith('wiki');
    l.classList.toggle('active',act);
    act?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current');
  });
  window.scrollTo(0,0);
  initReveal();initCounts();refreshLive();
  view.mount?.();
  if(page==='rules'){
    const t=a==='p'?'p-'+b:a;
    if(t){const el=document.getElementById(t);if(el){el.scrollIntoView();el.classList.add('flash');setTimeout(()=>el.classList.remove('flash'),1600)}}
  }
  const h1=app.querySelector('h1');if(h1){h1.setAttribute('tabindex','-1');h1.focus({preventScroll:true})}
}

/* ---------- глобальные события ---------- */
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-action]');if(!el)return;
  const act=el.dataset.action;
  switch(act){
    case 'menu':{const nav=$('#mobile-nav'),open=nav.hidden;nav.hidden=!open;el.setAttribute('aria-expanded',String(open));el.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');el.innerHTML=I(open?'x':'menu',20);break}
    case 'acc':{const item=el.closest('.acc-item'),open=item.classList.toggle('open');el.setAttribute('aria-expanded',String(open));item.querySelector('.acc-body').setAttribute('aria-hidden',String(!open));break}
    case 'copy':copyText(el.dataset.copy,el.dataset.msg);break;
    case 'toast-close':el.closest('.toast').remove();break;
    case 'cookie-ok':try{localStorage.setItem('orion_cookie_ok','1')}catch{}$('#cookie').hidden=true;break;
    case 'trailer':openTrailer();break;
    case 'lb-open':openLightbox(+el.dataset.i);break;
    case 'lb-nav':lbNav(+el.dataset.d);break;
    case 'modal-close':closeModal();break;
    case 'modal-backdrop':if(e.target===el)closeModal();break;
    case 'download':{
      const L=SITE.launcher,a2=document.createElement('a');
      if(L.url){a2.href=L.url;a2.download='';a2.rel='noopener';document.body.appendChild(a2);a2.click();a2.remove();toast('success','Загрузка началась')}
      else{const blob=new Blob([`ORION crmp — файл-плейсхолдер лаунчера.\n\nЭто НЕ установщик. Укажи ссылку на реальный OrionLauncher.exe\nв SITE.launcher.url (script.js), а также sha256 и размер.\nКнопка «Скачать» на всём сайте ведёт сюда автоматически.`],{type:'text/plain;charset=utf-8'});
        a2.href=URL.createObjectURL(blob);a2.download='ORION-launcher-PLACEHOLDER.txt';a2.click();setTimeout(()=>URL.revokeObjectURL(a2.href),1000);
        toast('info','Это заглушка. Укажи ссылку на лаунчер в SITE.launcher.url')}
      break}
    case 'news-cat':state.news.cat=el.dataset.cat;state.news.page=1;route();break;
    case 'news-page':state.news.page=+el.dataset.p;$('#news-results').innerHTML=newsResults();$('#news-results').scrollIntoView();break;
    case 'stats-tab':{const st=state.stats;st.tab=el.dataset.id;st.sort=TAB_FIELD[st.tab];st.dir='desc';st.page=1;
      $$('#stats-tabs [role="tab"]').forEach(t=>{const on=t.dataset.id===st.tab;t.setAttribute('aria-selected',String(on));t.className=`btn btn-sm ${on?'btn-primary':'btn-secondary'}`});
      $('#stats-results').innerHTML=statsResults();break}
    case 'stats-sort':{const st=state.stats,f=el.dataset.f;st.dir=st.sort===f&&st.dir==='desc'?'asc':'desc';st.sort=f;st.page=1;$('#stats-results').innerHTML=statsResults();break}
    case 'stats-page':state.stats.page=+el.dataset.p;$('#stats-results').innerHTML=statsResults();$('#stats-results').scrollIntoView();break;
    case 'rule-goto':{const t=document.getElementById(el.dataset.t);if(t){t.scrollIntoView();history.replaceState(null,'','#/rules/'+el.dataset.t)}break}
    case 'rule-copy':copyText(`${location.origin}${location.pathname}#/rules/p/${el.dataset.id}`,'Ссылка на пункт скопирована');break;
    case 'cart-add':setQty(el.dataset.id,1);toast('info','Добавлено в корзину');break;
    case 'cart-inc':setQty(el.dataset.id,(state.cart[el.dataset.id]||0)+ +el.dataset.d);break;
    case 'cart-remove':setQty(el.dataset.id,0);break;
    case 'cart-open':openCart();break;
  }
});
document.addEventListener('submit',e=>{
  if(e.target.id!=='checkout-form')return;
  e.preventDefault();
  const f=new FormData(e.target),nick=String(f.get('nickname')||'');
  if(!/^[A-Za-z]{2,20}_[A-Za-z]{2,20}$/.test(nick)){toast('error','Ник в формате Имя_Фамилия латиницей');return}
  const order={id:'ORN-'+Date.now().toString(36).toUpperCase(),nickname:nick,server:f.get('server'),email:f.get('email')||null,
    items:Object.entries(state.cart).map(([id,qty])=>{const it=SITE.donate.items.find(x=>x.id===id);return{id,title:it.title,qty,price:it.price}}),
    total:cartTotal(),createdAt:new Date().toISOString(),status:'PENDING'};
  try{const all=JSON.parse(localStorage.getItem('orion_orders')||'[]');all.push(order);localStorage.setItem('orion_orders',JSON.stringify(all))}catch{}
  state.cart={};saveCart();updateDonate();
  openModal(`<div style="text-align:center;padding:24px 0">${I('check',40)}
  <p class="h-display mt-3" style="font-size:20px">Заказ ${order.id} создан</p>
  <p class="small muted mt-2">Платёжный шлюз — заглушка: после подключения здесь появится ссылка на оплату. Заказ сохранён локально (демо).</p>
  <button class="btn btn-primary mt-6" data-action="modal-close">Закрыть</button></div>`,{label:'Заказ создан'});
  toast('success','Заказ создан');
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(!modalRoot.hidden)closeModal();else closeMenu();return}
  if(!modalRoot.hidden){
    if(modalRoot.querySelector('[data-lb]')){
      if(e.key==='ArrowRight'){e.preventDefault();lbNav(1)}
      if(e.key==='ArrowLeft'){e.preventDefault();lbNav(-1)}
    }
    if(e.key==='Tab'){
      const f=[...modalRoot.querySelectorAll(FOCUSABLE)];if(!f.length)return;
      const i=f.indexOf(document.activeElement);
      if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}
      else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}
    }
  }
});

/* ---------- футер / инициализация ---------- */
function renderFooter(){
  $('#footer').innerHTML=`<div class="wrap foot-grid">
  <div><p class="logo">${I('crosshair',20)}<span>ORION<i>·</i><em>crmp</em></span></p>
  <p class="small muted mt-3">${SITE.tagline}</p>${SITE.demo?'<p class="small mt-3" style="color:var(--warn)">Демо-данные. Замените в SITE (script.js).</p>':''}</div>
  <nav aria-label="Навигация в футере"><p class="kicker">Разделы</p><ul>
  ${[['#/start','Как начать'],['#/download','Скачать лаунчер'],['#/news','Новости'],['#/rules','Правила и вики'],['#/stats','Рейтинг'],['#/status','Статус серверов'],['#/donate','Донат']].map(l=>`<li><a href="${l[0]}">${l[1]}</a></li>`).join('')}</ul></nav>
  <div><p class="kicker">Сообщество</p><ul>${SITE.socials.map(s=>`<li><a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.label}</a></li>`).join('')}</ul></div>
  <div><p class="kicker">Поддержка</p><ul>
  <li>${I('mail',14)}<a href="mailto:${SITE.contacts.email}">${SITE.contacts.email}</a></li>
  <li>${I('send',14)}<a href="${SITE.contacts.telegram}" target="_blank" rel="noopener noreferrer">Telegram-бот поддержки</a></li>
  <li>Ежедневно ${SITE.contacts.hours}</li></ul></div></div>
  <div class="wrap foot-bottom"><p>© ${new Date().getFullYear()} ${SITE.name}. ${SITE.legal.operator}, ИНН ${SITE.legal.inn}, ОГРНИП ${SITE.legal.ogrnip}. ${SITE.legal.address}.</p>
  <nav><a href="#/agreement">Соглашение</a><a href="#/privacy">Политика ПДн</a></nav></div>
  <p class="wrap foot-disclaimer">Неофициальный фан-проект. Не связан с Rockstar Games, Take-Two Interactive и командами SA-MP/CRMP. Все товарные знаки принадлежат их владельцам.</p>`;
}
renderFooter();
$('#burger').innerHTML=I('menu',20);
try{state.cart=JSON.parse(localStorage.getItem('orion_cart')||'{}')}catch{}
try{if(!localStorage.getItem('orion_cookie_ok'))$('#cookie').hidden=false}catch{}
pollLive();
setInterval(()=>{if(document.visibilityState==='visible')pollLive()},20000);
window.addEventListener('hashchange',route);
route();