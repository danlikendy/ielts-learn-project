// Original scripts for listening practice. All institutions, people and figures are fictional.
export const listening2 = [
  {
    title: 'Part 1 · Volunteer registration',
    minutes: 7,
    dialogue: true,
    text: `Good morning, Riverside Community Centre. Are you calling about the volunteer programme?
Yes, I would like to join the Saturday gardening group. My first name is Eva, and my surname is Hollis. That's H O L L I S.
Thank you. Our gardening group has moved from Saturday to Sunday this term. Would Sunday be convenient? We meet at ten in the morning.
Yes, that's fine. I've worked in a cafe before, but I don't have much gardening experience.
We have an introductory session for new volunteers. It's in the Willow Room, on the first floor. There are lifts next to the reception desk.
Do I need to pay to join the group? The website mentioned a fee.
The fee is normally twelve pounds for equipment, but for students it is only seven. You can pay by card when you arrive.
Where do I find the centre? I remember seeing it near a supermarket.
That's the old building. We're now at 46 Mill Street, opposite the post office. The number 18 bus stops nearby.
Great. Do you provide gardening gloves?
Yes, and we have tools as well, but please bring a bottle of water. Wear shoes you don't mind getting dirty.
How long does the introductory session take?
It lasts ninety minutes. You don't need to stay for the afternoon activity unless you want to.
I'll come along. Can I bring a friend who hasn't registered?
Certainly, as long as they fill in the online form before Friday. The part of the form that asks for previous experience can be left blank.
Thanks for your help. See you on Sunday.`,
    questions: [
      ['Registration · Surname (ONE WORD)', ['Hollis'], 'Фамилия продиктована по буквам.'],
      ['Regular meeting day (ONE WORD)', ['Sunday'], 'День изменился с субботы на воскресенье.'],
      ['Earlier workplace · ONE WORD', ['cafe','café'], 'Ева говорит, что раньше работала в кафе.'],
      ['Introduction venue · _____ Room. ONE WORD', ['Willow'], 'Вводное занятие проводится в Willow Room.'],
      ['Student equipment fee · £_____ (NUMBER)', ['7'], 'Обычная цена 12 фунтов, студенческая — 7.'],
      ['Street number (NUMBER)', ['46'], 'Адрес нового здания — 46 Mill Street.'],
      ['Which building is opposite the centre? TWO WORDS', ['post office'], 'Центр переехал; теперь он напротив почты.'],
      ['Bring a bottle of _____. ONE WORD', ['water'], 'Инструменты и перчатки выдаются; воду нужно принести.'],
      ['Duration of introduction · _____ minutes (NUMBER)', ['90'], 'Ninety minutes.'],
      ['Friend must register before _____. ONE WORD', ['Friday'], 'Знакомый должен заполнить форму до пятницы.']
    ]
  },
  {
    title: 'Part 2 · A visit to the science centre',
    minutes: 7,
    diagram: 'NORTH\n[A]   [B]   [C]\n[D]   Hall  [E]\n[F]  Entrance  [G]\nSOUTH',
    text: `Welcome to the Hawthorn Science Centre. Before we begin, please take a moment to look at the plan on your worksheet. We are standing at the entrance on the southern side of the building. To the left of the entrance, or to the west on your plan, there is a cloakroom. Please leave large bags there before going into any of the laboratories.

The central hall is directly north of the entrance. On its eastern side you will find the workshop for school groups. The room directly north of the hall contains our exhibition about the history of electricity. It is possible to operate some of the exhibits, although a member of staff must be present. The lecture theatre occupies the north-west corner of the centre.

Now, about today's schedule. We had intended to start the robotics demonstration at eleven, but our technician is making a final adjustment to a sensor. The demonstration will now start at half past eleven. You do not need to book a place for it. At noon, the curator will give a fifteen-minute talk about the history of the building. Please note that the cafe serves only drinks until twelve thirty.

This afternoon an engineer will invite visitors to build a paper bridge. The task is suitable for adults as well as children. Each bridge should be able to carry a small metal weight. Prizes will be awarded for the most efficient design, which our judges will assess according to how much paper it uses for the load it supports. Finally, please remember that photography in the temporary exhibition is prohibited because some objects have been lent to us by private owners. We hope you enjoy your visit.`,
    questions: [
      ['Map · Cloakroom', ['F'], 'К западу от входа находится F.', ['A','B','C','D','E','F','G']],
      ['Map · School workshop', ['E'], 'К востоку от центрального зала находится E.', ['A','B','C','D','E','F','G']],
      ['Map · History of electricity', ['B'], 'К северу от центрального зала находится B.', ['A','B','C','D','E','F','G']],
      ['Map · Lecture theatre', ['A'], 'Северо-западный угол — A.', ['A','B','C','D','E','F','G']],
      ['New start time of robotics demonstration (time in digits)', ['11:30','11.30'], 'Демонстрация перенесена на половину двенадцатого.'],
      ['Duration of curator’s talk · _____ minutes (NUMBER)', ['15'], 'A fifteen-minute talk.'],
      ['What is available in the cafe before 12:30?', ['Drinks only'], 'До половины первого подают только напитки.', ['Hot meals','Drinks only','Sandwiches only']],
      ['Material for the bridge · ONE WORD', ['paper'], 'Участники строят бумажный мост.'],
      ['What will the judges evaluate?', ['Economy of material'], 'Оценивают эффективность использования бумаги относительно нагрузки.', ['Speed of construction','Economy of material','Colour of the bridge']],
      ['Prohibited activity in temporary exhibition · ONE WORD', ['photography'], 'Временная выставка запрещает фотографирование.']
    ]
  },
  {
    title: 'Part 3 · Planning a dissertation survey',
    minutes: 8,
    dialogue: true,
    text: `Leo, have you decided how to find people for our survey about commuting? I thought we could send it to every student in the engineering department.
That might be quick, Anika, but engineering has a different timetable from some other departments. I suggest we use the university mailing list instead, so we can invite students from across the campus.
All right. The questionnaire currently has twenty-four questions. Our supervisor said that was too long.
Yes. We can remove six questions about holidays, because they don't help us understand everyday journeys. That leaves eighteen. I will revise the wording of the questions tonight.
Great. I'll prepare the information sheet that explains the purpose of the research and how we will store the responses. We agreed that the participants' names won't appear in the dataset.
Exactly. And we shouldn't ask people for their precise home addresses. A postcode district is enough to estimate journey distance without collecting unnecessary detail.
What about comparing transport costs? I put a question asking how much students spend each day.
Monthly spending would be easier for people who buy season tickets. Let's ask for an estimate per month, and we can convert afterwards if necessary.
Good idea. When should we run the pilot? I had put Wednesday in the calendar.
Could we bring it forward to Tuesday? The supervisor is free then. We can ask ten students to complete it and time how long they take.
Do you think a questionnaire alone will give us enough information?
It will give us numbers, but we should also interview a few people. They might explain why they choose a slower route, for example because it feels safer.
Then we can compare the interview themes with the questionnaire findings. I'll reserve a private room for that.
Fine. I will also create a chart for the survey results. A histogram should help us display the distribution of commuting times. Let's discuss our first results at next month's meeting.`,
    questions: [
      ['Recruitment channel agreed on', ['University mailing list'], 'Лео предлагает общую университетскую рассылку вместо одного факультета.', ['Engineering lectures','University mailing list','City newspaper']],
      ['Topic of questions removed · ONE WORD', ['holidays'], 'Шесть вопросов о каникулах убирают.'],
      ['Final number of questionnaire items · NUMBER', ['18'], 'Из 24 осталось 18.'],
      ['Matching · Leo will revise the question _____. ONE WORD', ['wording'], 'Лео говорит I will revise the wording.'],
      ['Matching · Anika will write the information _____. ONE WORD', ['sheet'], 'Аника берёт на себя information sheet.'],
      ['Location data · Postcode _____. ONE WORD', ['district'], 'Участники будут указывать почтовый район.'],
      ['Cost estimate will be requested', ['Per month'], 'Договорились запрашивать estimate per month.', ['Per day','Per month','Per term']],
      ['Pilot test day · ONE WORD', ['Tuesday'], 'Пилот перенесли со среды на вторник.'],
      ['Why add interviews?', ['To understand reasons for choices'], 'Интервью помогут понять причины выбора маршрутов.', ['To reduce questionnaire length','To understand reasons for choices','To calculate exact addresses']],
      ['Chart for journey times · ONE WORD', ['histogram'], 'Лео предлагает гистограмму распределения времени поездок.']
    ]
  },
  {
    title: 'Part 4 · Measuring urban temperature',
    minutes: 8,
    text: `In today's lecture we will consider how city temperatures can be measured. One familiar technique is to place instruments in weather stations. To make air temperature readings more comparable, a standard sensor is protected from direct sunshine by a shield. Such measurements are highly useful, but maintaining many stations across a large city can be expensive.

Researchers may also examine images from satellites. These instruments can provide information about the temperature of land surfaces. A roof may be considerably hotter than the air above it during the afternoon. Consequently, a map of surface temperature should not be interpreted as a direct map of the temperature experienced by someone standing in the street.

Let us consider a hypothetical research project at the University of Westmere. The team recruited cyclists to carry small sensors along predefined routes. Each bicycle was fitted with a GPS device so that readings could be assigned to the correct locations. Before the rides began, the team compared the sensors under the same conditions. This process, known as calibration, allowed the researchers to identify differences between devices.

The subjects rode their routes in the late afternoon, because earlier observations suggested that this was when differences between neighbouring streets were particularly noticeable. They were instructed to maintain a steady speed wherever possible. The researchers were concerned that riders stopping at junctions might produce unusually warm measurements if the sensors were exposed to direct sunlight.

One result suggested that streets with extensive tree cover tended to have lower measured temperatures. But such a relationship does not prove that trees were solely responsible. Buildings can create shade, and the direction of the wind may also influence local temperatures. A later phase of the project would therefore compare streets with similar building heights and orientation.

The city ultimately hopes to use these data to identify routes that are comfortable for pedestrians. However, the research team argued that temperature should be combined with information about humidity. Evaporation from the skin is less effective in very humid conditions, so the same temperature may be experienced differently. In interpreting the final maps, the council will therefore have to consider the objectives of the measurement programme, rather than relying on a single attractive image.`,
    questions: [
      ['Weather station · Sensor protected by a _____. ONE WORD', ['shield'], 'Shield защищает датчик от прямого солнечного излучения.'],
      ['A satellite image estimates the temperature of land _____. ONE WORD', ['surfaces'], 'Спутники дают оценку температур поверхности.'],
      ['The project recruited _____. ONE WORD', ['cyclists'], 'Для сбора данных привлекли велосипедистов.'],
      ['Device for assigning readings to locations · ONE WORD', ['GPS'], 'GPS использовали для привязки измерений к координатам.'],
      ['Process of comparing sensors · ONE WORD', ['calibration'], 'Сравнение датчиков названо calibration.'],
      ['Rides took place in the late _____. ONE WORD', ['afternoon'], 'Поездки проводились во второй половине дня.'],
      ['Riders were asked to maintain a steady _____. ONE WORD', ['speed'], 'Велосипедистов просили сохранять одинаковую скорость.'],
      ['Cooler streets were associated with extensive tree _____. ONE WORD', ['cover'], 'В тексте говорится tree cover.'],
      ['Besides orientation, the follow-up compares building _____. ONE WORD', ['heights'], 'Сравнивать будут улицы с похожей высотой и ориентацией зданий.'],
      ['The council should consider temperature together with _____. ONE WORD', ['humidity'], 'Финальный вывод — учитывать также влажность воздуха.']
    ]
  }
]
