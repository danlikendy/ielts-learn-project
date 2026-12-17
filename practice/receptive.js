// Each row contains the prompt, accepted answers, evidence and optional choices.
const facts = ['True','False','Not Given']
const views = ['Yes','No','Not Given']
const headings = ['A problem with site selection','Measuring heat on foot','A change of policy','A fall in visitor numbers']
export const reading = [
  {
    title:'Cool streets', minutes:8,
    text:`A   In 2018, researchers in Mereford asked volunteers to carry thermometers along six walking routes. Each walk began at noon. Volunteers measured air temperature at shoulder height, while a satellite measured the temperature of the road surface. On one shaded street the surface was twelve degrees cooler than nearby asphalt in direct sunlight, yet the difference in air temperature was only two degrees.

B   All six routes ran through the historic centre. As residents pointed out, these streets were unusually narrow and their buildings cast long shadows. The following summer the researchers added four routes in the suburbs. They also fitted a humidity sensor to each backpack.

C   Until then the council had planted trees wherever land was cheapest. After reading the second report it began to prioritise paths to schools and clinics. In my view, this was a sensible move. A city should judge the value of shade by how many people can use it, even when a quieter street offers more room for planting.`,
    questions:[
      ['Matching headings · Choose a heading for B.',[headings[0]],'Обсуждается смещение выборки из-за узких улиц центра.',headings],
      ['The satellite recorded air temperature.',['False'],'Спутник измерял температуру поверхности дороги.',facts],
      ['All the walks started at midday.',['True'],'Noon и midday означают полдень.',facts],
      ['Volunteers received a daily allowance.',['Not Given'],'Об оплате добровольцев сведений нет.',facts],
      ['Writer’s view · Access to shade should influence planting decisions.',['Yes'],'Автор считает важным число людей, которые могут пользоваться тенью.',views],
      ['Matching information · Which paragraph compares two temperature differences?',['A'],'В A приведены 12 и 2 градуса.',['A','B','C']],
      ['Sentence completion · A new sensor measured _____. ONE WORD',['humidity'],'В абзаце B упомянут humidity sensor.'],
      ['Short answer · How many routes were added? ONE WORD OR A NUMBER',['four','4'],'В B сказано added four routes.']
    ]
  },
  {
    title:'The seed library', minutes:8,
    text:`A   In 2006 botanist Ada West opened a seed library in a former mill. Farmers could borrow seed in spring and return twice the quantity after harvest. West kept records of yields, but her colleague Ben Lee also collected reports of taste. In a blind trial, cooks preferred the oldest variety of bean, although it produced fewer pods.

B   Engineer Clare Hill designed a small dryer for the library. A fan draws air through a filter on the left. Air passes over a heater before rising through a mesh tray holding the seeds. Moist air escapes through a vent in the roof. Dry seeds are sealed in glass jars and placed in a cellar. Each month Lee tests a sample for germination.

C   The library now supplies two neighbouring towns. Transport is paid for by a restaurant association, whose members value the variety of flavours. The association rejected a proposal to replace all the beans with a single high-yield variety.`,
    questions:[
      ['Multiple choice · Why do restaurants support the library?',['Diverse flavours'],'В C рестораны ценят variety of flavours.',['Free delivery','Diverse flavours','Higher yields']],
      ['Matching features · Who gathered opinions on flavour?',['Ben Lee'],'Lee collected reports of taste.',['Ada West','Ben Lee','Clare Hill']],
      ['Matching sentence endings · Cooks chose a bean that …',['produced fewer pods'],'Результат слепого теста в A.',['needed no drying','produced fewer pods','came from another town']],
      ['Summary · Farmers return twice the borrowed amount after _____. ONE WORD',['harvest'],'Условие возврата в A.'],
      ['Notes · Original building: _____. ONE WORD',['mill'],'Former mill означает бывшую мельницу.'],
      ['Table · Test | Frequency: germination | _____. UP TO TWO WORDS',['monthly','each month'],'Each month означает ежемесячно.'],
      ['Flow chart · Dry seeds → glass jars → _____. ONE WORD',['cellar'],'После упаковки банки помещают в погреб.'],
      ['Diagram · Air inlet → filter → [1] → tray → roof vent. Name [1]. ONE WORD',['heater'],'В B воздух проходит над нагревателем.']
    ]
  }
]

export const listening = [
  {
    title:'Part 1 · Course booking', minutes:4,
    text:`Good morning, arts centre. How may I help?
I would like to join the pottery class on Monday.
Monday is full, but we have a place on Thursday. It costs thirty pounds, or eighteen for students.
Thursday works. I have a student card. My surname is Lane, L A N E.
Thanks. Please bring an apron. We provide the clay.`,
    questions:[
      ['Form · Surname (ONE WORD)',['Lane'],'Фамилию диктуют по буквам.'],
      ['Form · Confirmed day (ONE WORD)',['Thursday'],'На понедельник мест нет.'],
      ['Table · Student fee | £ (NUMBER)',['18'],'30 фунтов стоит обычный билет.'],
      ['What must the student bring? ONE WORD',['apron'],'Глину выдадут на месте.']
    ]
  },
  {
    title:'Part 2 · Museum tour', minutes:4,
    text:`Welcome to the maritime museum. Stand at the south entrance facing north. Immediately on your left is the shop. Opposite the shop is the cafe. Walk straight ahead to the central hall. The room directly north of it houses the boats. The east wing is closed today because of repairs. Our guided tour begins in the central hall at eleven.`,
    diagram:'Север ↑\n[A]   [B]   [C]\nЗапад   Hall   Восток\n[D]   Вход   [E]',
    questions:[
      ['Map · Boats',['B'],'К северу от центрального зала.',['A','B','C','D','E']],
      ['Plan · Cafe',['E'],'Справа от входа, напротив магазина.',['A','B','C','D','E']],
      ['Why is the east wing closed?',['Repairs'],'Слышно because of repairs.',['Private event','Repairs','Staff shortage']],
      ['Notes · Tour begins at _____ a.m. (NUMBER)',['11','11:00'],'At eleven.']
    ]
  },
  {
    title:'Part 3 · Research project', minutes:4,
    text:`Maya, shall I write the introduction?
Actually, Tom, I drafted it yesterday. Could you draw the charts instead?
Of course. Shall we ask our tutor to check the calculations?
Yes. The survey only reached students in one department. We should mention that limitation.
Agreed. Next time we should recruit across the university.`,
    questions:[
      ['Matching · Maya',['Introduction'],'I drafted it yesterday.',['Charts','Introduction','Calculations']],
      ['Matching · Tom',['Charts'],'Том согласился построить графики.',['Charts','Introduction','Calculations']],
      ['The sample came from only one _____. ONE WORD',['department'],'Выборку ограничили одним подразделением.']
    ]
  },
  {
    title:'Part 4 · Recovering pollen', minutes:4,
    text:`To reconstruct ancient vegetation we collect a core of sediment from a lake. In the laboratory we divide the core into slices. We add acid to remove minerals. A centrifuge then concentrates the remaining material. Under a microscope we identify pollen grains by their shape. Wind can carry pollen over long distances, so the plants may have grown far from the lake.`,
    questions:[
      ['Flow chart · Slice core → add _____ → centrifuge. ONE WORD',['acid'],'Кислота удаляет минералы.'],
      ['Diagram · Sample → lens of a _____ → observer. ONE WORD',['microscope'],'Зёрна рассматривают под микроскопом.'],
      ['Summary · The _____ of grains helps identify them. ONE WORD',['shape'],'By their shape указывает на форму.'],
      ['What can transport grains over long distances? ONE WORD',['wind'],'Причина переноса указана в конце.']
    ]
  }
]
