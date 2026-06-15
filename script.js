/* ============================================================
   EduPath — script.js
   Разделы:
   A. БАЗА ДАННЫХ КУРСОВ И ТЕСТОВ  ← редактируй здесь
   B. МАРШРУТИЗАТОР СТРАНИЦ
   C. РЕНДЕР КАРТОЧЕК КУРСОВ
   D. ДВИЖОК ТЕСТИРОВАНИЯ
   E. ИСТОРИЯ РЕЗУЛЬТАТОВ (LocalStorage)
   F. ТЕМА (светлая / тёмная)
   G. БУРГЕР-МЕНЮ
   H. ИНИЦИАЛИЗАЦИЯ
   ============================================================ */

/* ============================================================
   A. БАЗА ДАННЫХ КУРСОВ И ТЕСТОВ
   
   Как добавить новый курс:
   1. Скопируй один из объектов ниже.
   2. Придумай уникальный id (число или строка).
   3. Заполни title, description, tag, emoji, color.
   4. Добавь вопросы в массив questions:
      { text: "Вопрос?", options: ["A","B","C","D"], answer: 0 }
      answer — индекс правильного варианта (0=A, 1=B, 2=C, 3=D).
   ============================================================ */

const COURSES = [
  {
    id: 1,
    title: "Ислам негіздері",
    tag: "Ислам негіздері",
    description: "Жаһилия дәуірі, тәухид, пайғамбарлық және сенім негіздері туралы тест.",
    emoji: "🕌",
    color: "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)",
    questions: [
        {
        text: "Адамдардың ең үлкен адасушылығы не болды?",
        options: [
            "Саудамен айналысуы",
            "Табиғат құбылыстары мен пұттарға табынуы",
            "Мал бағуы",
            "Қала салуы"
        ],
        answer: 1
        },
        {
        text: "Адамзат қандай сенімге мұқтаж болды?",
        options: [
            "Пұтқа табынуға",
            "Тәухид сеніміне",
            "Отқа табынуға",
            "Көпқұдайшылыққа"
        ],
        answer: 1
        },
        {
        text: "Тәухид дегеніміз не?",
        options: [
            "Періштерге сену",
            "Ақыретке сену",
            "Аллаһтың бірлігіне сену",
            "Кітаптарға сену"
        ],
        answer: 2
        },
        {
        text: "Адамдар қандай топтарға бөлінді?",
        options: [
            "Бай-кедей, қожайын-құл",
            "Мұғалім-оқушы",
            "Саудагер-егінші",
            "Қала-ауыл"
        ],
        answer: 0
        },
        {
        text: "Жаһилия дәуірде құлдардың жағдайы қандай болды?",
        options: [
            "Барлық құқықтары қорғалды",
            "Қожайындарымен тең болды",
            "Айуаннан да төмен саналды",
            "Мемлекетті басқарды"
        ],
        answer: 2
        },
        {
        text: "Қожайын құлға қалай қарады?",
        options: [
            "Бауырындай көрді",
            "Ойына келгенін жасауға құқылы болды",
            "Азат етті",
            "Мұрагер етті"
        ],
        answer: 1
        },
        {
        text: "Христиандықта кең тараған бұрмаланған сенім қалай аталады?",
        options: [
            "Тәухид",
            "Тәслис",
            "Тәжуид",
            "Тафсир"
        ],
        answer: 1
        },
        {
        text: "Тәслис дегеніміз не?",
        options: [
            "Үшқұдайшылық сенімі",
            "Бірқұдайшылық сенімі",
            "Пайғамбарларға сену",
            "Періштелерге сену"
        ],
        answer: 0
        },
        {
        text: "Имандылық жоқ жерде не жоғалады?",
        options: [
            "Байлық",
            "Ғылым",
            "Адамгершілік",
            "Денсаулық"
        ],
        answer: 2
        },
        {
        text: "Жаһилия кезеңде қоғамда қандай жаман істер кең тарады?",
        options: [
            "Садақа беру",
            "Ұрлық, жезөкшелік, адам өлтіру",
            "Білім алу",
            "Қонақ күту"
        ],
        answer: 1
        },
        {
        text: "Адамзат неге мұқтаж болды?",
        options: [
            "Жаңа патшаға",
            "Жаңа қалаға",
            "Жол көрсетуші пайғамбарға",
            "Байлыққа"
        ],
        answer: 2
        },
        {
        text: "Пайғамбарымыз ﷺ келуінің басты мақсаты қандай болды?",
        options: [
            "Сауданы дамыту",
            "Адамзатты күпірлік пен надандықтан құтқару",
            "Мемлекет құру",
            "Соғыс жүргізу"
        ],
        answer: 1
        }
    ]
  },

  {
    id: 2,
    title: "Арабстанның жағдайы",
    tag: "Жаһилия және Арабста",
    description: "Жаһилия дәуіріндегі арабтардың діни сенімдері, ханифтер және қоғамдағы жағдай туралы тест.",
    emoji: "🏜️",
    color: "linear-gradient(135deg, #fde68a 0%, #fca5a5 100%)",
    questions: [
        {
        text: "Жаһилия дәуіріндегі арабтардың ең көп бөлігі неге табынды?",
        options: ["Күнге", "Айға", "Пұттарға", "Отқа"],
        answer: 2
        },
        {
        text: "Ханифтер кімдер?",
        options: [
            "Пұтқа табынушылар",
            "Отқа табынушылар",
            "Ибраһимнің (а.с.) тәухид жолын ұстанушылар",
            "Христиандар"
        ],
        answer: 2
        },
        {
        text: "«Ханиф» сөзі қандай мағына береді?",
        options: [
            "Батыр",
            "Бай",
            "Тура, дұрыс жолдағы адам",
            "Ғалым"
        ],
        answer: 2
        },
        {
        text: "Құранда «ханиф мұсылман еді» деп кім туралы айтылған?",
        options: ["Мұса (а.с.)", "Иса (а.с.)", "Ибраһим (а.с.)", "Нұх (а.с.)"],
        answer: 2
        },
        {
        text: "«Ибраһим яһуди де емес, христиан да емес, ол ханиф мұсылман еді» аяты қай сүреде келеді?",
        options: ["Бақара", "Ниса", "Мәида", "Әли Имран"],
        answer: 3
        },
        {
        text: "«Ибраһим яһуди де емес, христиан да емес, ол ханиф мұсылман еді» аяты қай аят?",
        options: ["40-аят", "67-аят", "70-аят", "75-аят"],
        answer: 1
        },
        {
        text: "Ханифтердің қатарына кімдер жатады?",
        options: [
            "Әбу Ләһәб",
            "Әбу Жәһіл",
            "Уарақа ибн Нәуфал",
            "Утба ибн Рабиға"
        ],
        answer: 2
        },
        {
        text: "Хазіреті Омар (р.а.) жаһилия дәуіріндегі қандай іске қатты өкінген?",
        options: [
            "Сауда жасағанына",
            "Қыз балаларды тірідей көмуге",
            "Соғысқа қатысқанына",
            "Көшіп-қонғанына"
        ],
        answer: 1
        },
        {
        text: "Жаһилия дәуірінде кейбір адамдар пұттарды неден жасайтын?",
        options: [
            "Темірден",
            "Алтыннан",
            "Ұннан немесе халуадан",
            "Күмістен"
        ],
        answer: 2
        },
        {
        text: "Халуа деген не?",
        options: [
            "Киім түрі",
            "Тәтті тағам",
            "Қару түрі",
            "Ыдыс түрі"
        ],
        answer: 1
        },
        {
        text: "Қарындары ашқанда халуадан жасалған пұттарды не істейтін?",
        options: [
            "Сындыратын",
            "Суға тастайтын",
            "Жеп қоятын",
            "Сыйлайтын"
        ],
        answer: 2
        },
        {
        text: "«Бисмикә Аллаһуммә» тіркесін алғаш қолданған кім?",
        options: [
            "Уарақа ибн Нәуфал",
            "Зәйд ибн Амр",
            "Осман ибн Хуайрис",
            "Умаййа ибн Әби Салт"
        ],
        answer: 3
        },
        {
        text: "Умаййа ибн Әби Салт кім?",
        options: [
            "Пайғамбарымыздың ﷺ сахабасы",
            "Ханифтердің бірі, пұтқа табынушылықты теріске шығарған ақын",
            "Құрайыш тайпасының басшысы",
            "Мәдина әміршісі"
        ],
        answer: 1
        },
        {
        text: "Умаййа ибн Әби Салт неліктен Пайғамбарымызды ﷺ мойындамады?",
        options: [
            "Көрмегендіктен",
            "Қызғаныштан",
            "Қорыққандықтан",
            "Білмегендіктен"
        ],
        answer: 1
        },
        {
        text: "Пайғамбарымыз ﷺ Умаййа туралы не деген?",
        options: [
            "Ол толық мұсылман болды",
            "Ол мұсылман болуға сәл-ақ қалған екен",
            "Ол сахаба болды",
            "Ол Мәдинаға хижрет жасады"
        ],
        answer: 1
        },
        {
        text: "Умаййаның өлеңдері туралы Пайғамбарымыз ﷺ не деген?",
        options: [
            "Өлеңдері әлсіз",
            "Өлеңдері күпірлікке толы",
            "Өлеңдері иман келтіргенмен, өзі азғындықтан шыға алмапты",
            "Ол ең ұлы ақын"
        ],
        answer: 2
        },
        {
        text: "Умаййа ибн Әби Салт жаһилия дәуірінде нені көп оқыған?",
        options: [
            "Өлең кітаптарын",
            "Сауда кітаптарын",
            "Киелі кітаптарды",
            "Тарих кітаптарын"
        ],
        answer: 2
        },
        {
        text: "Жаһилия дәуірінде пұтқа табынушылықты тәрк етіп, Хазіреті Ибраһимнің (а.с.) дінін қабылдаған Тайф руының басшысы кім?",
        options: [
            "Осман ибн Хуайрис",
            "Умаййа ибн Әби Салт",
            "Убайдуллаһ ибн Жахш",
            "Әбу Ләһәб"
        ],
        answer: 1
        },
        {
        text: "Кейбір арабтар пайғамбар кімдерден шығуы керек деп ойлады?",
        options: [
            "Патшалардан",
            "Ғалымдардан",
            "Періштелерден",
            "Байлардан"
        ],
        answer: 2
        },
        {
        text: "Арабтардың арасында Аллаһқа сеніп, бірақ ақыретке сенбеген топ болды ма?",
        options: [
            "Жоқ",
            "Иә",
            "Тек яһудилер",
            "Тек христиандар"
        ],
        answer: 1
        }
    ]
  },

  {
    id: 3,
    title: "Пұттар",
    tag: "Пұтқа табынушылық",
    description: "Жаһилия дәуіріндегі пұттар, олардың шығу тегі және араб тайпаларының сенімдері туралы тест.",
    emoji: "🗿",
    color: "linear-gradient(135deg, #e5e7eb 0%, #f3f4f6 100%)",
    questions: [
        {
        text: "Меккеге ең алғаш пұтты әкелген кім?",
        options: ["Әбу Жәһіл", "Амр ибн Лухай", "Уарақа ибн Нәуфал", "Умаййа ибн Әби Салт"],
        answer: 1
        },
        {
        text: "Амр ибн Лухай пұтқа табынуды қай жерден көрді?",
        options: ["Йеменде", "Иракта", "Ма’аб деген мекенде", "Мәдинада"],
        answer: 2
        },
        {
        text: "Ма’аб мекенінде кімдер тұрған?",
        options: [
            "Құрайыштар",
            "Нұх пайғамбардың (а.с.) ұрпағы саналатын бір тайпа",
            "Әус пен Хазраж",
            "Ханифтер"
        ],
        answer: 1
        },
        {
        text: "Амр ибн Лухай Меккеге қандай пұтты алып келді?",
        options: ["Узза", "Лат", "Манат", "Хубәл"],
        answer: 3
        },
        {
        text: "Хубәл пұтын Амр ибн Лухайға кімдер сыйлады?",
        options: ["Құрайыштар", "Ма’аб тұрғындары", "Әус пен Хазраж", "Кәлб тайпасы"],
        answer: 1
        },
        {
        text: "Меккеде пұтқа табынушылық кімнен кейін кең тарады?",
        options: ["Әбу Суфияннан кейін", "Амр ибн Лухайдан кейін", "Әбу Тәліптен кейін", "Құсай ибн Килабтан кейін"],
        answer: 1
        },
        {
        text: "Құрайыш тайпасының ең үлкен пұты қалай аталды?",
        options: ["Лат", "Манат", "Узза", "Уәд"],
        answer: 2
        },
        {
        text: "Әус пен Хазраж руларының пұты қалай аталды?",
        options: ["Хубәл", "Манат", "Сууа", "Наср"],
        answer: 1
        },
        {
        text: "Кәлб тайпасының пұты қалай аталды?",
        options: ["Уәд", "Иағус", "Сад", "Сууа"],
        answer: 0
        },
        {
        text: "Хузәйіл тайпасы қай пұтқа табынды?",
        options: ["Манатқа", "Уәдқа", "Сууаға", "Насрға"],
        answer: 2
        },
        {
        text: "Тайи және Мәзхиж тайпаларының пұты қалай аталды?",
        options: ["Наср", "Иағус", "Иаук", "Сад"],
        answer: 1
        },
        {
        text: "Химйерліктердің пұты қалай аталды?",
        options: ["Наср", "Лат", "Узза", "Манат"],
        answer: 0
        },
        {
        text: "Бәкір ұлдары мен Кинаналар қай пұтқа табынды?",
        options: ["Иаук", "Сад", "Уәд", "Манат"],
        answer: 1
        },
        {
        text: "Жаһилия дәуірінде пұттар неден жасалатын?",
        options: [
            "Тек тастан",
            "Тек ағаштан",
            "Тастан, ағаштан, ұннан және басқа заттардан",
            "Тек алтыннан"
        ],
        answer: 2
        },
        {
        text: "Арабтар пұттардан не тілейтін?",
        options: ["Ғылым", "Жәрдем мен көмек", "Сауда", "Саяхат"],
        answer: 1
        },
        {
        text: "Аллаһ Елшісі ﷺ қандай мақсатпен жіберілді?",
        options: [
            "Сауданы дамыту үшін",
            "Тайпаларды біріктіру үшін",
            "Надандыққа батқан адамдардың санасын нұрландыру үшін",
            "Жаңа мемлекет құру үшін"
        ],
        answer: 2
        }
    ]
  },

  {
    id: 4,
    title: "Адамгершіліктің аты өшкен",
    tag: "Жаһилия және моральдық құлдырау",
    description: "Жаһилия дәуіріндегі адамгершілік жағдайы, әлеуметтік әділетсіздік және қоғамдағы азғындық туралы тест.",
    emoji: "⚖️",
    color: "linear-gradient(135deg, #fecaca 0%, #fee2e2 100%)",
    questions: [
        {
        text: "Жаһилия дәуірінде қандай жаман қасиеттер кең тарады?",
        options: [
            "Білім мен ғылым",
            "Құмар ойын, зинақорлық, маскүнемдік, ұрлық, зұлымдық",
            "Әділдік пен мейірімділік",
            "Бірлік пен татулық"
        ],
        answer: 1
        },
        {
        text: "Жаһилия дәуірінде кімнің айтқаны заң болды?",
        options: ["Ғалымдардың", "Әлсіздердің", "Күштінің", "Қарттардың"],
        answer: 2
        },
        {
        text: "Құлдармен қалай қарым-қатынас жасалды?",
        options: [
            "Құрмет көрсетілді",
            "Мал сияқты сатылды",
            "Басшылық қызметке тағайындалды",
            "Азат етілді"
        ],
        answer: 1
        },
        {
        text: "Әйелдердің жағдайы қандай болды?",
        options: [
            "Құрметтелді",
            "Ерлермен тең болды",
            "Айуаннан да төмен дәрежеде болды",
            "Мемлекетті басқарды"
        ],
        answer: 2
        },
        {
        text: "Құран күңдерді не нәрсеге мәжбүрлеуге тыйым салды?",
        options: ["Сауда жасауға", "Құлшылық етуге", "Зинақорлыққа", "Сапарға шығуға"],
        answer: 2
        },
        {
        text: "Күңдерді зинақорлыққа мәжбүрлеуге тыйым салынған аят қай сүреде?",
        options: ["Бақара", "Нұр", "Ясин", "Нахл"],
        answer: 1
        },
        {
        text: "Жаһилия дәуірінде бір әйел бірнеше еркекпен бірге тұрғанын қалай жариялаған?",
        options: [
            "Хабаршы жіберген",
            "Үйінің шатырына белгі қадаған",
            "Жариялаған емес",
            "Жиналыс өткізген"
        ],
        answer: 1
        },
        {
        text: "Жаһилия дәуірінде өгей шешеге қалай қараған?",
        options: [
            "Ана ретінде құрметтеген",
            "Әкеден балаға мирас болып қалған",
            "Азат еткен",
            "Бөлек тұрғызған"
        ],
        answer: 1
        },
        {
        text: "Арабтар қыз балаларды неге тірідей көмген?",
        options: [
            "Кедейліктен және ар-намысымызға дақ түсіреді деп қорыққандықтан",
            "Дәстүр болғандықтан ғана",
            "Соғыс үшін",
            "Құл ету үшін"
        ],
        answer: 0
        },
        {
        text: "Қыз баланың тірідей көмілгені туралы аят қай сүреде келген?",
        options: [
            "Нахл сүресі, 58-59 аяттар",
            "Нұр сүресі, 33-аят",
            "Ясин сүресі, 78-аят",
            "Исра сүресі, 95-аят"
        ],
        answer: 0
        },
        {
        text: "Қыз баласы дүниеге келгенін естігенде олардың жүздері қандай болатын?",
        options: [
            "Қуанышқа толатын",
            "Ағарған",
            "Қап-қара болып түтігіп кететін",
            "Еш өзгермейтін"
        ],
        answer: 2
        },
        {
        text: "Пайғамбарымыз ﷺ бұрын қызын тірідей көмген адамның оқиғасын естігенде не істеді?",
        options: ["Үндемеді", "Ашуланды", "Қатты жылады", "Күліп жіберді"],
        answer: 2
        },
        {
        text: "Пайғамбарымыз ﷺ жаһилия дәуіріндегі күнәлар туралы не айтты?",
        options: [
            "Оларды ешқашан кешірмейді",
            "Егер қайталамасаңдар, Аллаһ кешіреді",
            "Олардың тәубесі қабыл болмайды",
            "Тек садақа беру керек"
        ],
        answer: 1
        },
        {
        text: "Жаһилия дәуірін сипаттайтын ең дұрыс жауап қайсысы?",
        options: [
            "Ғылым мен өркениет дәуірі",
            "Надандық пен жауыздық жайлаған дәуір",
            "Ислам дәуірі",
            "Әділет дәуірі"
        ],
        answer: 1
        }
    ]
  },

  {
    id: 5,
    title: "Саяси жағдай",
    tag: "Жаһилия және саяси тұрақсыздық",
    description: "Жаһилия дәуіріндегі Арабстанның саяси құрылымы, руаралық бөлініс және тәртіпсіздік туралы тест.",
    emoji: "🏴‍☠️",
    color: "linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)",
    questions: [
        {
        text: "«Әркім өз қалауынша тіршілік қылып, мықтының дәурені сүрген кез» қай дәуірді сипаттайды?",
        options: [
            "Ислам дәуірін",
            "Жаһилия дәуірін",
            "Халифалар дәуірін",
            "Осман дәуірін"
        ],
        answer: 1
        },
        {
        text: "Жаһилия дәуірінде арабтар қалай өмір сүрді?",
        options: [
            "Бір мемлекет болып",
            "Ру-руға бөлініп",
            "Бір патшаның қол астында",
            "Бір қалада"
        ],
        answer: 1
        },
        {
        text: "Жаһилия дәуірінде Арабстан қандай нәрселерден мақұрым болды?",
        options: [
            "Сауда мен әдебиеттен",
            "Саяси тәртіп пен қоғамдық бірізділіктен",
            "Байлықтан",
            "Тілден"
        ],
        answer: 1
        },
        {
        text: "Арабтардың арасында қандай жаман әдет қалыптасты?",
        options: [
            "Білім іздеу",
            "Өзгенің мал-мүлкін тартып алу",
            "Ғылым үйрену",
            "Қонақ күту"
        ],
        answer: 1
        },
        {
        text: "Арабстанда зорлық-зомбылықтың тоқтамауының негізгі себебі неде?",
        options: [
            "Бір орталыққа бірікпеуі",
            "Кедейшілік",
            "Сауда-саттық",
            "Құрғақшылық"
        ],
        answer: 0
        }
    ]
  },

{
  id: 6,
  title: "Арабстанның әдеби ахуалы",
  tag: "Әдебиет және сөз өнері",
  description: "Жаһилия дәуіріндегі араб әдебиеті, шайырлар, жәрмеңкелер және поэзия мәдениеті туралы тест.",
  emoji: "📜",
  color: "linear-gradient(135deg, #fef9c3 0%, #fde68a 100%)",
  questions: [
    {
      text: "Жаһилия дәуірінде арабтардың ең дамыған саласы қайсы болды?",
      options: ["Медицина", "Астрономия", "Әдебиет пен сөз өнері", "Құрылыс"],
      answer: 2
    },
    {
      text: "Араб қоғамында кімдер ерекше құрметке ие болды?",
      options: ["Саудагерлер", "Патшалар", "Шайырлар", "Қолбасшылар"],
      answer: 2
    },
    {
      text: "Арабтар «Өлең – арабтың …» деп нені айтқан?",
      options: ["Қазынасы", "Жүрегі", "Дәптері", "Заңы"],
      answer: 2
    },
    {
      text: "Сол кездегі ең үлкен жәрмеңке қалай аталды?",
      options: ["Мүшәллал", "Уқаз", "Мағаз", "Тайба"],
      answer: 1
    },
    {
      text: "Уқаз жәрмеңкесі қай екі жердің арасында орналасқан?",
      options: [
        "Мекке мен Мәдина",
        "Тайф пен Нахла алқабы",
        "Мекке мен Тайф",
        "Мәдина мен Шам"
      ],
      answer: 1
    },
    {
      text: "Жәрмеңкелер қанша күнге созылатын?",
      options: ["7 күн", "10 күн", "20 күн", "30 күн"],
      answer: 2
    },
    {
      text: "Өлең жарысында жеңіске жеткен шығармалар қай жерге ілінетін?",
      options: ["Сарайға", "Қағбаның қабырғасына", "Базарға", "Мешітке"],
      answer: 1
    },
    {
      text: "Кейбір арабтардың Құранды естіп мұсылман болуының себебі не?",
      options: [
        "Байлық үшін",
        "Құран тілінің әуезділігі мен көркемдігіне тәнті болуы",
        "Соғыстан қорыққаны",
        "Сауда үшін"
      ],
      answer: 1
    }
  ]
}
];
/* ============================================================
   B. БЕТТЕРДІ МАРШРУТТАУ (РОУТЕР)
   showPage(name) — керек бетті көрсетіп, қалғандарын жасырады.
   ============================================================ */

/** Атауына қарай бетті көрсету ('home' | 'courses' | 'quiz' | 'history') */
function showPage(name) {
  // Барлық беттерді жасырамыз
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Керек бетті көрсетеміз
  document.getElementById('page-' + name).classList.add('active');

  // Менюдегі белсенді сілтемені белгілеу
  document.querySelectorAll('.nav__link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('onclick') && link.getAttribute('onclick').includes(name)) {
      link.classList.add('active');
    }
  });

  // Мобильді бургер-менюді жабу
  closeBurger();

  // Егер тарих бетіне өтсек — оны жаңарту
  if (name === 'history') renderHistory();

  // Беттің басына жылжыту
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ============================================================
   C. КУРСТАР КАРТОЧКАЛАРЫН РЕНДЕРЛЕУ
   ============================================================ */

/** LocalStorage-тен курс нәтижесін алу немесе null қайтару */
function getSavedResult(courseId) {
  const history = getHistory();
  // Осы курс бойынша соңғы нәтижені аламыз
  const entries = history.filter(h => h.courseId === courseId);
  return entries.length ? entries[entries.length - 1] : null;
}

/** Барлық курстар карточкаларын #coursesGrid ішінде шығару */
function renderCourses() {
  const grid = document.getElementById('coursesGrid');
  grid.innerHTML = '';

  COURSES.forEach((course, index) => {
    const saved = getSavedResult(course.id);
    const card  = document.createElement('article');
    card.className = 'course-card';
    card.style.animationDelay = (index * 0.07) + 's';

    // Нәтиже бейджі (егер бұрын өтілсе)
    let resultBadge = '';
    if (saved) {
      const cls  = saved.passed ? 'result-badge--pass' : 'result-badge--fail';
      const icon = saved.passed ? '✅' : '❌';
      resultBadge = `<div class="result-badge ${cls}">${icon} ${saved.percent}% — ${saved.passed ? 'Өтілді' : 'Өтпеді'}</div>`;
    }

    card.innerHTML = `
      <!-- Мұқаба -->
      <div class="course-card__cover" style="background: ${course.color}">
        ${course.emoji}
      </div>

      <!-- Карточка ішкі бөлігі -->
      <div class="course-card__body">
        <span class="course-card__tag">${course.tag}</span>
        <h3 class="course-card__title">${course.title}</h3>
        <p class="course-card__desc">${course.description}</p>

        <div class="course-card__meta">
          <span>📝 ${course.questions.length} сұрақ</span>
          <span>⏱ ~${course.questions.length * 2} мин</span>
        </div>

        ${resultBadge}

        <button
          class="btn btn--primary"
          onclick="startQuiz(${course.id})"
        >
          ${saved ? 'Қайта өту' : 'Курсты ашу →'}
        </button>
      </div>
    `;

    grid.appendChild(card);
  });
}

/* ============================================================
   D. ТЕСТ ЖҮЙЕСІ (QUIZ ENGINE)
   ============================================================ */

// Тесттің ағымдағы күйі
let quizState = {
  course:      null,   // курс объектісі
  current:     0,      // ағымдағы сұрақ индексі
  selected:    null,   // таңдалған жауап
  answers:     [],     // барлық жауаптар массиві
  answered:    false,  // жауап берілді ме
};

/** Берілген courseId бойынша тестті бастау */
function startQuiz(courseId) {
  const course = COURSES.find(c => c.id === courseId);
  if (!course) return;

  quizState = {
    course,
    current:  0,
    selected: null,
    answers:  [],
    answered: false,
  };

  // Тақырыпты орнату және quiz бетіне өту
  document.getElementById('quizTitle').textContent = course.title;
  showPage('quiz');
  renderQuestion();
}

/** Ағымдағы сұрақты көрсету */
function renderQuestion() {
  const { course, current, answered } = quizState;
  const q     = course.questions[current];
  const total = course.questions.length;
  const letters = ['A', 'B', 'C', 'D', 'E'];

  // Прогресс
  document.getElementById('quizProgress').textContent =
    `Сұрақ ${current + 1} / ${total}`;
  document.getElementById('progressFill').style.width =
    ((current + 1) / total * 100) + '%';

  // Сұрақ опциялары
  const optionsHTML = q.options.map((opt, i) => {
    let cls = 'option';

    if (answered) {
      if (i === q.answer) cls += ' correct';
      else if (i === quizState.selected && i !== q.answer) cls += ' wrong';
    } else if (i === quizState.selected) {
      cls += ' selected';
    }

    return `
      <button
        class="${cls}"
        onclick="selectOption(${i})"
        ${answered ? 'disabled' : ''}
      >
        <span class="option__letter">${letters[i]}</span>
        ${opt}
      </button>
    `;
  }).join('');

  // Навигация батырмалары
  let navHTML = '';
  if (!answered) {
    navHTML = `
      <div class="quiz-nav">
        <span style="color: var(--text-muted); font-size: .85rem">Жауапты таңдаңыз</span>
        <button
          class="btn btn--primary"
          onclick="confirmAnswer()"
          ${quizState.selected === null ? 'disabled style="opacity:.5;cursor:not-allowed"' : ''}
          id="confirmBtn"
        >
          Растау
        </button>
      </div>
    `;
  } else {
    const isLast = current === total - 1;
    navHTML = `
      <div class="quiz-nav">
        <span style="color: ${quizState.selected === q.answer ? '#16a34a' : '#dc2626'}; font-weight:600">
          ${quizState.selected === q.answer ? '✅ Дұрыс!' : '❌ Қате'}
        </span>
        <button class="btn btn--primary" onclick="${isLast ? 'finishQuiz()' : 'nextQuestion()'}">
          ${isLast ? 'Аяқтау →' : 'Келесі →'}
        </button>
      </div>
    `;
  }

  document.getElementById('quizContent').innerHTML = `
    <p class="question-num">Сұрақ ${current + 1}</p>
    <p class="question-text">${q.text}</p>
    <div class="options">${optionsHTML}</div>
    ${navHTML}
  `;
}

/** Пайдаланушы жауапты таңдады */
function selectOption(index) {
  if (quizState.answered) return;
  quizState.selected = index;
  renderQuestion();
}

/** Жауапты растау */
function confirmAnswer() {
  if (quizState.selected === null || quizState.answered) return;
  quizState.answered = true;
  quizState.answers.push(quizState.selected);
  renderQuestion();
}

/** Келесі сұраққа өту */
function nextQuestion() {
  quizState.current++;
  quizState.selected = null;
  quizState.answered = false;
  renderQuestion();
}

/** Тестті аяқтау */
function finishQuiz() {
  const { course, answers } = quizState;
  const total = course.questions.length;

  // Дұрыс жауаптарды есептеу
  const correct = answers.reduce((acc, ans, i) => {
    return acc + (ans === course.questions[i].answer ? 1 : 0);
  }, 0);

  const percent = Math.round(correct / total * 100);
  const passed  = percent >= 70;

  // Нәтижені сақтау
  saveResult({
    courseId:   course.id,
    courseTitle:course.title,
    correct,
    total,
    percent,
    passed,
    date: new Date().toLocaleString('ru-RU', { dateStyle: 'short', timeStyle: 'short' })
  });

  renderCourses();

  const emoji  = passed ? '🎉' : '📚';
  const msgCls = passed ? 'result-screen__pass' : 'result-screen__fail';
  const msg    = passed
    ? '✅ Тест сәтті аяқталды!'
    : '❌ Қайта жасап көріңіз. Өту үшін 70% керек.';

  document.getElementById('quizContent').innerHTML = `
    <div class="result-screen">
      <div class="result-screen__emoji">${emoji}</div>
      <h2 class="result-screen__title">Тест нәтижесі</h2>
      <div class="result-screen__score">${percent}%</div>
      <p style="color: var(--text-muted); margin-bottom: 4px">
        Дұрыс жауаптар: <strong>${correct} / ${total}</strong>
      </p>
      <p class="result-screen__msg ${msgCls}">${msg}</p>
      <div class="result-screen__actions">
        <button class="btn btn--primary" onclick="startQuiz(${course.id})">
          Қайта өту
        </button>
        <button class="btn btn--ghost" onclick="showPage('courses')">
          Курстарға
        </button>
        <button class="btn btn--ghost" onclick="showPage('history')">
          Менің нәтижелерім
        </button>
      </div>
    </div>
  `;

  document.getElementById('progressFill').style.width = '100%';
  document.getElementById('quizProgress').textContent = 'Дайын!';
}

/* ============================================================
   E. ТАРИХ (LocalStorage)
   ============================================================ */

const HISTORY_KEY = 'edupath_history';

function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
  } catch {
    return [];
  }
}

function saveResult(result) {
  const history = getHistory();
  history.push(result);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

function clearHistory() {
  if (confirm('Барлық нәтижелерді өшіру керек пе?')) {
    localStorage.removeItem(HISTORY_KEY);
    renderHistory();
    renderCourses();
  }
}

function renderHistory() {
  const container = document.getElementById('historyContent');
  const history   = getHistory().slice().reverse();

  if (!history.length) {
    container.innerHTML = `
      <div class="history-empty">
        <div class="history-empty__icon">📭</div>
        <h3>Әзірге нәтиже жоқ</h3>
        <p>Кем дегенде бір тест өтіп көріңіз.</p>
        <br/>
        <button class="btn btn--primary" onclick="showPage('courses')">Курсты таңдау</button>
      </div>
    `;
    return;
  }

  const cardsHTML = history.map(h => {
    const scoreCls = h.passed ? 'history-card__score--pass' : 'history-card__score--fail';
    const label    = h.passed ? '✅ Өтті' : '❌ Өтпеді';

    return `
      <div class="history-card">
        <div class="history-card__header">
          <div class="history-card__title">${h.courseTitle}</div>
          <div class="history-card__date">${h.date}</div>
        </div>
        <div class="history-card__score ${scoreCls}">${h.percent}%</div>
        <div class="history-card__label">
          ${label} · ${h.correct} / ${h.total}
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <div class="history-actions">
      <button class="btn btn--ghost btn--sm" onclick="clearHistory()">🗑 Нәтижелерді өшіру</button>
    </div>
    <div class="history-grid">${cardsHTML}</div>
  `;
}

/* ============================================================
   F. ТАҚЫРЫП (ашық / қараңғы)
   ============================================================ */

const THEME_KEY = 'edupath_theme';

function toggleTheme() {
  const html   = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  const newTheme = isDark ? 'light' : 'dark';

  html.setAttribute('data-theme', newTheme);
  localStorage.setItem(THEME_KEY, newTheme);
  updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
  document.querySelector('.theme-toggle__icon').textContent =
    theme === 'dark' ? '☀️' : '🌙';
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcon(saved);
}

/* ============================================================
   G. БУРГЕР МЕНЮ
   ============================================================ */

function closeBurger() {
  document.getElementById('burger').classList.remove('open');
  document.getElementById('nav').classList.remove('open');
}

/* ============================================================
   H. БАСТАУ
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // 1. Тақырыпты жүктеу
  initTheme();

  // 2. Курстарды шығару
  renderCourses();

  // 3. Тақырып ауыстыру батырмасы
  document.getElementById('themeToggle').addEventListener('click', toggleTheme);

  // 4. Бургер меню
  document.getElementById('burger').addEventListener('click', () => {
    document.getElementById('burger').classList.toggle('open');
    document.getElementById('nav').classList.toggle('open');
  });

  // 5. Басты бетті көрсету
  showPage('home');
});