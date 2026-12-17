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
      ['Choose TWO items the student mentions having or is asked to bring.',['Student card','Apron'],'Студент подтверждает наличие билета, администратор просит принести фартук.',['Student card','Clay','Apron','Timetable'],true]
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

reading[0].questions.push(
  ['The first study included suburban streets.',['False'],'Все шесть маршрутов проходили через центр.',facts],
  ['Choose TWO destinations prioritised by the council.',['Schools','Clinics'],'В C перечислены школы и клиники.',['Schools','Shops','Clinics','Libraries'],true],
  ['Writer’s view · The new policy was a mistake.',['No'],'Автор называет решение sensible.',views],
  ['Writer’s view · Schools should pay for trees.',['Not Given'],'Мнение о финансировании отсутствует.',views],
  ['At what height did volunteers take readings? TWO WORDS',['shoulder height'],'Температуру замеряли на уровне плеча.']
)
reading[1].questions.push(
  ['Who designed the dryer? TWO WORDS',['Clare Hill'],'В абзаце B названа инженер Clare Hill.'],
  ['The oldest beans had the highest yield.',['False'],'Они давали меньше стручков.',facts],
  ['How many towns outside the original location receive seeds? ONE WORD OR A NUMBER',['two','2'],'Two neighbouring towns — два соседних города.'],
  ['Which paragraph describes a rejected idea?',['C'],'Ассоциация отказалась от перехода на один сорт.',['A','B','C']],
  ['Who covers delivery costs? TWO WORDS',['restaurant association'],'Расходы оплачивает ассоциация ресторанов.']
)
reading.push({
  title:'When a pause helps', minutes:16,
  text:`A   A listener hearing a new language encounters a puzzle. Printed texts usually contain spaces, but natural speech provides few reliable silences at word boundaries. Listeners must learn which syllables tend to occur together. A familiar example comes from a laboratory experiment in which adults heard an invented language for several minutes and later recognised recurring groups of syllables.

B   In a recent replication, a team led by Nina Ray asked whether small interruptions might help. The team recruited 120 adults who had never studied the artificial language. Each person was randomly assigned to one of three groups of equal size. Everyone wore headphones and heard the same sequence of syllables, spoken by a single recorded voice. The first group heard continuous speech. For the second, the researchers inserted pauses after each invented word. For the third, pauses occurred at random positions. The researchers adjusted the length of the final silence so that every session lasted eight minutes.

C   Immediately afterwards, participants heard pairs of sound sequences. One member of each pair was a word from the recording. The other crossed a word boundary. Listeners selected the sequence that sounded more familiar. The continuous group answered 68 percent of the items correctly, compared with 84 percent in the regular-pause group and 55 percent in the random-pause group. No feedback was given during the test.

D   A week later, only ninety participants returned for a second test. The advantage of regular pauses was now much smaller. Ray suggested that the pauses had drawn attention to boundaries without encouraging learners to remember the sound patterns themselves. Her colleague Luis Park offered another explanation. Those who failed to return had achieved unusually high first-test scores in the regular-pause group. In his view, the change in the composition of the sample could explain the apparent decline.

E   It would be premature to advise teachers to pause after every word. An invented language lacks many of the clues available in conversation, including gestures and meaningful context. Moreover, the task measured recognition, whereas a student ordering lunch must produce a suitable expression. A more informative study would ask learners to use new phrases in a simulated market. It should also include several speakers, since real conversations rarely involve a single unchanging voice.`,
  questions:[
    ['Which paragraph outlines a future experiment?',['E'],'В E предложено моделирование рынка.',['A','B','C','D','E']],
    ['Which paragraph reports a disagreement?',['D'],'Рэй и Парк по-разному объясняют изменение результата.',['A','B','C','D','E']],
    ['Speech normally contains clear gaps between all words.',['False'],'В A говорится о редкости надёжных пауз.',facts],
    ['Participants were randomly allocated.',['True'],'В B указано randomly assigned.',facts],
    ['Every listener was a university student.',['Not Given'],'Указан только возрастной статус adults.',facts],
    ['How many people were in each original group? A NUMBER',['40'],'120 участников разделили на три равные группы.'],
    ['Equipment · Everyone listened through _____. ONE WORD',['headphones'],'В B упоминаются наушники.'],
    ['Session duration · _____ minutes. ONE WORD OR A NUMBER',['eight','8'],'Длительность выровняли за счёт тишины в конце.'],
    ['What did the immediate test measure?',['Familiarity'],'Участники выбирали более знакомую последовательность.',['Spelling','Familiarity','Pronunciation']],
    ['Which condition had the lowest initial accuracy?',['Random pauses'],'55% — самый низкий показатель.',['No pauses','Regular pauses','Random pauses']],
    ['Who attributes the decline to the changing sample?',['Luis Park'],'Парк обратил внимание на состав вернувшейся группы.',['Nina Ray','Luis Park']],
    ['Writer’s view · Teachers should immediately adopt regular pauses.',['No'],'Premature означает преждевременно.',views],
    ['Writer’s view · Future trials should include multiple voices.',['Yes'],'Автор предлагает привлечь нескольких говорящих.',views],
    ['Where should learners practise in the proposed study? TWO WORDS',['simulated market'],'Автор предлагает имитацию рынка в E.']
  ]
})

listening[0].text += `
Where is the class held?
In the studio on River Road, next to the bakery. We used to teach at the library. Please arrive at six fifteen for a six thirty start.
Is there somewhere to leave my bicycle?
Yes, behind the building. The gate code is four seven two nine.
And how long does the course run?
Six weeks. We will send the timetable by email.`
listening[0].questions.push(
  ['Address · _____ Road. ONE WORD',['River'],'Студия находится на River Road.'],
  ['Neighbouring business · _____. ONE WORD',['bakery'],'Рядом пекарня.'],
  ['Arrival time · _____ p.m. (time in digits)',['6:15','6.15','06:15','06.15'],'Приходить нужно за 15 минут до начала занятия.'],
  ['Gate code · FOUR DIGITS',['4729'],'Four seven two nine.'],
  ['Duration · _____ weeks. NUMBER',['6'],'Курс длится шесть недель.'],
  ['The timetable will arrive by _____. ONE WORD',['email','e-mail'],'Расписание пришлют по электронной почте.']
)
listening[1].text += ` The west wing contains a collection of maps. Photography is allowed there, provided you turn off the flash. Children can collect a free activity booklet from the desk in the hall. At noon a sailor will demonstrate how to tie knots in the courtyard. If it rains, the demonstration will move to the theatre. Before leaving, please return your headsets to the blue box by the exit.`
listening[1].questions.push(
  ['West wing collection · _____. ONE WORD',['maps'],'В западном крыле выставлены карты.'],
  ['Camera users must switch off the _____. ONE WORD',['flash'],'Запрещена вспышка.'],
  ['Children can get a free activity _____. ONE WORD',['booklet'],'На стойке выдают буклет.'],
  ['The sailor teaches visitors to tie _____. ONE WORD',['knots'],'Tie knots означает вязать узлы.'],
  ['Rainy weather venue · _____. ONE WORD',['theatre','theater'],'При дожде показ переносят в театр.'],
  ['Colour of the headset return box · ONE WORD',['blue'],'У выхода находится синий ящик.']
)
listening[2].text += `
Tom, how many responses were usable?
We collected eighty, but five were incomplete. That leaves seventy-five. Most people chose the bus because of the price, not the journey time.
Should we include the interviews?
Only in the appendix. The main report is limited to two thousand words. I suggest a pie chart for travel choices.
A bar chart would make the smaller differences clearer.
Good point, Maya. Let us use that. We can meet on Friday to rehearse in the library.
Friday is fine, but the library is closed. I booked the seminar room.`
listening[2].questions.push(
  ['Who will be asked to check the calculations? ONE WORD',['tutor'],'Студенты решили обратиться к преподавателю.'],
  ['Usable responses · NUMBER',['75'],'Из 80 анкет пять неполных.'],
  ['Main reason for taking the bus · ONE WORD',['price'],'Решающим фактором была цена.'],
  ['Interviews will appear in the _____. ONE WORD',['appendix'],'Интервью вынесут в приложение.'],
  ['Maximum word count · NUMBER',['2000','2,000'],'Two thousand words.'],
  ['Final choice of visual',['Bar chart'],'Второй вариант лучше передаёт небольшие различия.',['Pie chart','Bar chart','Map']],
  ['Rehearsal venue · TWO WORDS',['seminar room'],'Библиотека закрыта, забронирована аудитория.']
)
listening[3].text += ` For this reason, we also examine fragments of leaves. These are heavier and tend to settle near their source. To date the layers, we select small pieces of charcoal for radiocarbon analysis. Our oldest sample was nine thousand years old. The lowest layers contained mostly pine pollen. Higher up, oak became dominant. A sudden rise in grass pollen coincided with the appearance of cereal grains. Together these changes suggest farming. However, there is a gap in the record. A flood washed away several layers, leaving us without evidence for nearly three centuries.`
listening[3].questions.push(
  ['What heavier plant material is examined? ONE WORD',['leaves'],'Фрагменты листьев оседают рядом с источником.'],
  ['Dating material · ONE WORD',['charcoal'],'Для анализа берут древесный уголь.'],
  ['Age of oldest sample · _____ years. NUMBER',['9000','9,000'],'Nine thousand years.'],
  ['Dominant tree in lowest layers · ONE WORD',['pine'],'В нижних слоях преобладает сосна.'],
  ['What activity do cereal grains and increased grass pollen suggest? ONE WORD',['farming'],'Совокупность признаков указывает на земледелие.'],
  ['What destroyed several layers? ONE WORD',['flood'],'Слои смыло наводнением.']
)
