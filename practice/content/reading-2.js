// Original teaching passages. The studies and numbers in these passages are fictional.
// Scientific background is referenced in resources.js.
const facts = ['True', 'False', 'Not Given']
const views = ['Yes', 'No', 'Not Given']

export const reading2 = [
  {
    title: 'Rebuilding a living shoreline',
    minutes: 20,
    text: `A   When a storm damages a waterfront, engineers often respond by making its protective walls taller. Such structures may be indispensable beside dense urban development. In a shallow estuary, however, the problem is rather different. A conventional wall can occupy space that once supported wildlife. Some restoration teams therefore investigate structures made from living organisms. Oyster reefs are of particular interest: their irregular surfaces provide shelter for small animals, and oysters remove suspended food particles as water passes through their bodies.

B   In a hypothetical estuary called Fen Bay, a conservation charity proposed rebuilding three degraded reefs. The first decision concerned the material on which young oysters would settle. Floating nets were rejected because their movement in rough water made them difficult to maintain. Instead, the charity placed empty shells in shallow water. A restaurant network donated the shells, which had to be cleaned and stored before use. This meant that collection could take place throughout the year even though installation was restricted to a short period in spring.

C   To decide where the shells should go, the team carried out a pilot survey. It was tempting to choose the deepest channel, where boats could easily deliver material. Yet measurements suggested that oxygen levels there sometimes fell too low for the oysters to survive. The survey identified a gently sloping area nearer the shore with more favourable water conditions. A further restriction came from swimmers: the site had to be outside the marked bathing area. The team eventually established three separate plots rather than one continuous barrier.

D   The results of restoration would be difficult to interpret without suitable comparisons. For each reconstructed plot, researchers marked an area with similar depth and exposure where nothing was added. They took photographs every month and counted fish during visits in summer. The photographs allowed changes in the physical structure to be estimated. Fish counts were more variable, partly because mobile animals could enter or leave a plot between visits. The researchers avoided assuming that an increase in fish numbers necessarily meant that more fish had been produced locally.

E   Some residents initially expected the restored reefs to make the entire bay transparent. In fact, water clarity depends on numerous factors. River floods can introduce fine sediment faster than local oysters can remove suspended particles. A reduction in phytoplankton does not automatically imply that every pollutant has disappeared. The charity organised public meetings to explain these limits and to distinguish its objective of ecological restoration from the much broader aim of cleaning the bay.

F   A living shoreline is likely to be most useful as one element of coastal planning. The trial would help determine where the approach might complement existing defences. Even if the experiment demonstrated local benefits, increasing the scale would raise questions about shell supply, maintenance and access for other users of the water.`,
    questions: [
      ['Matching headings · Choose a heading for paragraph B.', ['Preparing a surface for settlement'], 'В B объясняется выбор и подготовка материала, на котором закрепляются молодые устрицы.', ['Preparing a surface for settlement','Unexpected changes in fish reproduction','Selecting a comparison site','Public expectations']],
      ['Matching headings · Choose a heading for paragraph E.', ['Managing unrealistic expectations'], 'В E команда объясняет, почему проект не решает все проблемы качества воды.', ['Setting a spring schedule','Managing unrealistic expectations','The need for deeper channels','Photographing a reef']],
      ['Which paragraph mentions a conflict with recreational users of the bay?', ['C'], 'В C отмечена необходимость разместить рифы вне зоны купания.', ['A','B','C','D','E','F']],
      ['The passage says oyster reefs can provide shelter for animals.', ['True'], 'В A говорится, что неровные поверхности рифа служат укрытием.', facts],
      ['The charity purchased all the shells from restaurants.', ['False'], 'В B рестораны передали ракушки безвозмездно: donated.', facts],
      ['The charity employed more than ten marine biologists.', ['Not Given'], 'Число сотрудников и их профессии не указаны.', facts],
      ['Why was the deepest channel unsuitable?', ['Low oxygen levels'], 'Из C: уровень кислорода иногда падал до опасного для устриц значения.', ['Strong sunlight','Low oxygen levels','High water temperatures']],
      ['How many plots were established? ONE WORD OR A NUMBER', ['three','3'], 'В конце C указаны three separate plots.'],
      ['Table completion · Photographs | Frequency: _____. TWO WORDS', ['every month'], 'В D говорится every month.'],
      ['Sentence completion · The comparison sites were similar in depth and _____. ONE WORD', ['exposure'], 'В D сравнивались участки со сходными depth and exposure.'],
      ['What makes fish counts less consistent?', ['Movement between plots'], 'Рыбы могут перемещаться между посещениями исследователей.', ['A lack of cameras','Movement between plots','Year-round freezing']],
      ['What can river floods introduce into the bay? TWO WORDS', ['fine sediment'], 'В E: river floods can introduce fine sediment.'],
      ['What is the main purpose of paragraph F?', ['To consider the conditions for wider adoption'], 'F связывает масштабирование с доступностью материала, обслуживанием и интересами других пользователей.', ['To guarantee protection for all homes','To present final measurements','To consider the conditions for wider adoption']]
    ]
  },
  {
    title: 'The advantage of forgetting',
    minutes: 20,
    text: `A   A student who highlights a textbook may experience a welcome sense of progress. The highlighted pages make unfamiliar material look increasingly recognisable. But recognising a sentence when it is visible and being able to reconstruct its meaning from memory are different achievements. One reason for testing oneself while studying is that a failed attempt makes the limits of current knowledge apparent. Subsequent feedback can then direct attention towards the missing information.

B   Imagine a language school that wants to compare two approaches to new vocabulary. Its researchers recruit 96 adult learners and prepare a set of forty unfamiliar word pairs. Before assigning students to conditions, they test everyone on the list and exclude words already known to each learner. One group studies the remaining pairs in a single session. A second group has the same total amount of study time, divided into four sessions on different days. A third group follows the distributed schedule but must attempt to retrieve each translation before receiving feedback.

C   It would be misleading to evaluate the lesson exclusively at the end of the final study session. Students who have just seen a translation may be able to produce it while it remains readily available. To examine retention, the school arranges two later assessments: one after seven days and another after thirty. In each assessment, the English word is presented alone and learners write its meaning. No correctness feedback is supplied during these tests, so the first assessment does not deliberately become another lesson.

D   Suppose the concentrated group performs very well in an immediate quiz but loses much of its initial advantage at the delayed assessments. Such a pattern would be consistent with the idea that a learning technique can make performance look temporarily strong while doing less for durable knowledge. If the retrieval group retains more vocabulary, its scheduled attempts and corrective feedback are both plausible contributors. The comparison cannot establish how much of the improvement is due to each component independently.

E   There is also a practical question. A busy learner may skip a short review because it seems less substantial than a two-hour study period. The designers of learning software can reduce this obstacle by offering a small number of items in each session. A useful reminder should correspond to the learner's schedule; repeatedly displaying reminders during work can make a system irritating. A learner who disables reminders entirely may miss the intended review intervals.

F   A sensible course would combine memory exercises with activities that require learners to understand and use words in context. Remembering a translation is one useful starting point. Producing an appropriate expression during an academic discussion also involves grammar, pronunciation and knowledge of conventional word combinations. A well-designed programme should measure more than one of these outcomes.`,
    questions: [
      ['Matching information · Which paragraph distinguishes short-term performance from retention?', ['D'], 'В D сравниваются немедленный результат и отложенные тесты.', ['A','B','C','D','E','F']],
      ['Matching information · Which paragraph discusses reminders?', ['E'], 'В E объясняется, что чрезмерные напоминания могут мешать.', ['A','B','C','D','E','F']],
      ['Which of the following is the rationale for self-testing in A?', ['It reveals gaps in knowledge'], 'Попытка воспроизвести ответ помогает увидеть, чего человек ещё не знает.', ['It removes the need for feedback','It reveals gaps in knowledge','It makes all texts easier to recognise']],
      ['The participants had never studied any English before.', ['Not Given'], 'Возраст и изучаемый список описаны, предыдущее изучение языка — нет.', facts],
      ['The first two groups received equal amounts of study time.', ['True'], 'В B явно указано same total amount of study time.', facts],
      ['The researchers provided feedback during the delayed tests.', ['False'], 'В C указано No correctness feedback.', facts],
      ['Complete the notes · Number of initial pairs: _____. ONE WORD OR A NUMBER', ['40','forty'], 'В B назван список из forty word pairs.'],
      ['When was the first delayed assessment? TWO WORDS', ['seven days','7 days'], 'В C: after seven days.'],
      ['During the delayed tests, which language was used for the word presented? ONE WORD', ['English'], 'Английское слово показывали без перевода.'],
      ['Matching sentence endings · A result obtained immediately after studying may …', ['overstate durable knowledge'], 'C–D различают кратковременную доступность и сохранение в памяти.', ['overstate durable knowledge','show when a student will disable notifications','identify each cause independently']],
      ['Writer’s view · Test results alone can distinguish the effects of retrieval and feedback in the proposed comparison.', ['No'], 'D прямо указывает на невозможность раздельно установить вклад этих двух факторов.', views],
      ['Writer’s view · Repeated reminders are always helpful.', ['No'], 'В E частые напоминания во время работы названы раздражающими.', views],
      ['Writer’s view · A vocabulary programme should assess contextual language use.', ['Yes'], 'В F предлагается соединять запоминание с использованием в контексте.', views]
    ]
  },
  {
    title: 'What a missing bird can tell us',
    minutes: 20,
    text: `A   For much of the twentieth century, mapping the distribution of a rare bird required field teams trained to recognise its call and appearance. The expense of sending those teams into every suitable habitat meant that many places remained poorly surveyed. Today, electronic records submitted by amateur birdwatchers can provide information from a far greater area. This expansion in coverage is valuable, but the process of gathering observations introduces difficulties that are easy to overlook on an attractive map.

B   Consider two woodland sites in a fictional region. The first has a car park and a short trail beside a town; the second lies beyond a muddy road and has no marked path. If observers submit seventy records from the first location and two from the second, the difference might reflect the abundance of birds. It might equally reflect how often people visit. A map that simply displays the number of records would confuse ecological variation with differences in human behaviour.

C   A further difficulty is that the absence of a record is ambiguous. A volunteer may submit a photograph of a bird discovered during a picnic without recording any other species. Such an isolated observation cannot reveal whether a different species was present or whether it was searched for. A complete checklist, on the other hand, supplies information about the species an observer was able to identify during a defined visit. Missing species can be treated as undetected during that observation, though their true absence from the site remains uncertain.

D   The reliability of a checklist also depends on the circumstances in which it was made. A visitor who walks for three hours will generally have more opportunities to encounter birds than one who stops for five minutes. Experience matters because experienced observers can identify unfamiliar sounds in dense vegetation. Consequently, analysts may include information about the duration of a visit, the distance travelled and the observer's experience when modelling the chance of detecting a species. The aim is to prevent such differences from being mistaken for changes in the birds themselves.

E   One suggested remedy for over-represented locations is to reduce the influence of repeated visits to the same place. Suppose a model is being trained on thousands of observations. If most records originate near a few popular parks, a training sample balanced more evenly across space might yield predictions that are more useful elsewhere. However, equalising the number of records across areas is not a complete solution. A poorly surveyed mountain district cannot acquire reliable information merely by removing data from a city park.

F   How should an analyst determine whether a model has improved? If nearby records appear in both the training and the evaluation data, their similarity may produce an optimistic result. A more demanding assessment holds back observations from entire geographical areas. Ideally, independent field surveys are then used to compare predictions with carefully collected evidence. Both approaches ask whether a model will generalise to locations that have contributed less information during training.

G   Community observations and conventional field surveys can therefore reinforce one another. Volunteer records help identify promising questions over large areas. Professional surveys can investigate regions where those records are sparse or inconsistent. The challenge is to use both sources with an explicit account of their limitations, especially before the results guide conservation spending.`,
    questions: [
      ['Heading for paragraph C', ['Interpreting missing observations'], 'C различает отсутствие записи, недетектирование и фактическое отсутствие вида.', ['The cost of technical equipment','Interpreting missing observations','An increase in rare species','Selecting protected sites']],
      ['Heading for paragraph F', ['Testing predictions beyond familiar locations'], 'F предлагает откладывать целые географические области для проверки обобщения.', ['Testing predictions beyond familiar locations','Reducing volunteer participation','Training new photographers','Eliminating incomplete checklists']],
      ['Which paragraph describes two sites with unequal accessibility?', ['B'], 'В B сопоставлены участок рядом с парковкой и удалённый лес.', ['A','B','C','D','E','F','G']],
      ['Which paragraph mentions the influence of observer experience?', ['D'], 'В D обсуждается способность опытного наблюдателя распознавать звуки.', ['A','B','C','D','E','F','G']],
      ['Amateur observations cover a wider area than traditional field teams could readily survey.', ['True'], 'A связывает электронные записи с расширением охвата.', facts],
      ['The two fictional sites were surveyed by the same number of people.', ['Not Given'], 'Количество наблюдателей не названо; указано количество записей.', facts],
      ['A complete checklist guarantees that all species at a site have been identified.', ['False'], 'В C сказано, что истинное отсутствие вида по-прежнему неизвестно.', facts],
      ['Matching sentence endings · An isolated photograph cannot establish …', ['whether other species were searched for'], 'Одна фотография не показывает, какие другие виды искал наблюдатель.', ['whether other species were searched for','whether a car park is open','the date of every subsequent visit']],
      ['Complete the notes · Three possible detection covariates: distance, experience and _____. ONE WORD', ['duration'], 'В D перечислены duration, distance и experience.'],
      ['Why might spatial balancing be useful?', ['It reduces domination by popular sites'], 'В E описан дисбаланс записей, сосредоточенных в нескольких местах.', ['It guarantees new observations in remote areas','It reduces domination by popular sites','It identifies every bird from its call']],
      ['Writer’s view · Equalising the number of observations solves every coverage problem.', ['No'], 'В E отмечено, что удаление записей из города не восполняет отсутствие данных в горах.', views],
      ['Writer’s view · Evaluation can be too optimistic when nearby observations appear in both datasets.', ['Yes'], 'F объясняет смещение оценки из-за сходных пространственных наблюдений.', views],
      ['What kind of surveys can provide independent evidence? TWO WORDS', ['field surveys'], 'В F названы independent field surveys.'],
      ['Which of the following best summarises the author’s conclusion?', ['Combine sources while accounting for their limitations'], 'G рекомендует совместное использование наблюдений добровольцев и профессиональных обследований.', ['Replace professional surveying completely','Combine sources while accounting for their limitations','Use only records collected in towns']]
    ]
  }
]
