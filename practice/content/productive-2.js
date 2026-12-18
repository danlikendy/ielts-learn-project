// Original synthetic datasets, essay topics and speaking questions.
const report = (title, description, visual, hint, plan) => ({
  title: 'Task 1 · ' + title, minutes: 20, minimum: 150, prompt: description +
    ' Summarise the key features and compare the data where appropriate.',
  visual, hint, plan
})
const essay = (title, prompt, hint, plan) => ({
  title: 'Task 2 · ' + title, minutes: 40, minimum: 250,
  prompt: prompt + ' Support your answer with reasons and relevant examples.',
  hint, plan
})
const part1 = (title,prompt,hint) => ({title:'Part 1 · '+title, minutes:4, prompt, hint})
const part2 = (title,prompt,hint) => ({title:'Part 2 · '+title, minutes:2, preparation:60, prompt, hint})
const part3 = (title,prompt,hint) => ({title:'Part 3 · '+title, minutes:5, prompt, hint})

export const writing2 = [
  report('Library use',
    'The table shows annual visits (thousands) and the proportion of registered members who borrowed digital resources at three libraries in 2015 and 2025.',
    '<div class="table-scroll" tabindex="0"><table><thead><tr><th rowspan="2">Library</th><th colspan="2">Visits (000s)</th><th colspan="2">Digital users (%)</th></tr><tr><th>2015</th><th>2025</th><th>2015</th><th>2025</th></tr></thead><tbody><tr><td>Central</td><td>180</td><td>145</td><td>18</td><td>55</td></tr><tr><td>North</td><td>72</td><td>95</td><td>12</td><td>47</td></tr><tr><td>South</td><td>60</td><td>60</td><td>15</td><td>42</td></tr></tbody></table></div>',
    'Сравните посещаемость и цифровое использование отдельно. Цифровое использование выросло во всех библиотеках, посещаемость изменилась по-разному.',
    'Introduction: restate the units and years. Overview: shared rise in digital borrowing, contrasting visit trends. Body 1: physical visits and rank. Body 2: digital shares and percentage-point changes.'),
  report('Recycling glass',
    'The diagram shows a possible process for turning used glass into new bottles.',
    '<ol class="process"><li>Collect used glass</li><li>Sort by colour</li><li>Remove metal and plastic</li><li>Crush into fragments</li><li>Melt with raw materials</li><li>Shape new bottles</li><li>Cool and inspect</li></ol><p>Rejected bottles return to the crushing stage.</p>',
    'Укажите последовательность стадий, конечный продукт и возврат брака на дробление. Используйте пассивный залог там, где исполнитель неважен.',
    'Overview: a linear production sequence with a return loop. Body 1: collection, sorting and cleaning. Body 2: heating, shaping, cooling and inspection.'),
  report('Research funding',
    'The bar chart shows funding for three fields at a fictional university, in millions of pounds, in 2010 and 2025.',
    '<figure class="comparison" aria-label="Research funding in 2010 and 2025"><figcaption>£ million · 2010 / 2025</figcaption>' +
      [['Engineering',20,32],['Health',24,36],['Humanities',18,16]].map(([label,a,b])=>
        '<div class="chart-group"><b>'+label+'</b><div class="chart-value"><span>2010</span><div class="bar-track"><div class="bar" style="width:'+a/40*100+'%"></div></div><span>'+a+'</span></div><div class="chart-value"><span>2025</span><div class="bar-track"><div class="bar secondary" style="width:'+b/40*100+'%"></div></div><span>'+b+'</span></div></div>'
      ).join('')+'</figure>',
    'Сопоставьте величины и изменения. Здравоохранение лидирует в оба года. Финансирование гуманитарных наук сократилось на 2 млн.',
    'Overview: health remains the largest category; humanities is the only one to decline. Contrast the two growing categories and describe the fall.'),
  essay('Universities and AI',
    'Universities should permit students to use artificial intelligence tools for most coursework. To what extent do you agree or disagree?',
    'Обсудите учебный эффект и проверяемость самостоятельного вклада. Чётко укажите условия, при которых применение ИИ оправдано.',
    'State a qualified position. Develop one paragraph about feedback or access to explanations, and another about assessment integrity. End by restating the conditions for your position.'),
  essay('Green spaces',
    'Some people believe new urban land should be used for housing. Others think that cities need more publicly accessible green space. Discuss both views and give your opinion.',
    'Рассмотрите доступность жилья и здоровье горожан; учтите, что при планировании земли возникают альтернативные издержки.',
    'Explain the housing argument, then the benefits of public green space. Compare the trade-offs and justify a clear position.'),
  essay('Digital archives',
    'Many institutions are replacing printed archival material with digital collections. Do the advantages outweigh the disadvantages?',
    'Сравните доступность и поиск с цифровой сохранностью, затратами и утратой физического контекста.',
    'Develop both sides. Explain why the stronger benefits or risks matter more, given the safeguards you propose.'),
  essay('Food waste',
    'Large quantities of food are discarded by households and retailers. What are the causes of this problem, and what measures could reduce it?',
    'Свяжите причины с конкретными решениями: планирование закупок, хранение, стандарты внешнего вида продуктов и управление запасами.',
    'Group causes by household and retailer behaviour. Propose realistic measures and explain how each addresses a cause.'),
  essay('Lifelong learning',
    'More employees are choosing short online courses instead of traditional degree programmes. Why might they do this? What effects could this have on employers and workers?',
    'Дайте причины выбора кратких курсов, затем оцените последствия для работников и работодателей.',
    'Answer each question directly. Distinguish convenience and cost from longer-term effects such as credential recognition and skill development.')
]

export const speaking2 = [
  part1('Libraries',
    'How often do you read books or articles?\nWhere did you usually read when you were a child?\nDo you prefer a library or a quiet room at home?\nWhat kinds of texts do you find difficult to read?',
    'Отвечайте естественно, с конкретной деталью. Попробуйте объяснить предпочтение и сравнить настоящее с прошлым.'),
  part2('A useful book',
    'Describe a book or article that taught you something useful.\n\nYou should say\n• what it was about\n• how you found it\n• what you learned\n\nand explain how you have used this knowledge.',
    'Выберите конкретный текст. Используйте краткое вступление, одну историю о применении знания и итог.'),
  part3('Access to knowledge',
    'Why do some people find academic books difficult to read?\nShould the results of publicly funded research be freely accessible?\nHow can universities help students evaluate online information?\nDo digital collections make printed libraries unnecessary?',
    'Рассмотрите доступность, стоимость, достоверность и долгосрочное хранение. Приведите пример и оговорку.'),
  part1('Transport',
    'How do you usually travel to work or university?\nWhat do you do during a long journey?\nHave transport options in your area changed?\nWhich mode of transport would you like to use more often?',
    'Следите за временем глагола при сравнении прошлого и настоящего.'),
  part2('A memorable journey',
    'Describe a journey that did not go exactly as planned.\n\nYou should say\n• where you were going\n• why you chose that route\n• what changed along the way\n\nand explain how you dealt with the situation.',
    'Используйте последовательный рассказ. Включите причину проблемы и объясните своё решение.'),
  part3('Urban planning',
    'What problems occur when cities grow rapidly?\nHow can public transport be made more attractive?\nShould local authorities restrict private vehicles in busy areas?\nHow might transport priorities change as the population ages?',
    'Объясните механизмы и интересы разных групп. Развивайте ответ через последствия решения.'),
  part1('Technology',
    'What technology do you use most often for studying?\nDo you enjoy learning to use new devices?\nHave your habits changed in recent years?\nWhat technology would you find difficult to live without?',
    'Разнообразьте лексику: useful, reliable, convenient, distracting. Приведите конкретный пример.'),
  part2('A difficult project',
    'Describe a project that was challenging to complete.\n\nYou should say\n• what the project involved\n• who was involved\n• what difficulties you faced\n\nand explain what you learned from it.',
    'Обозначьте задачу, препятствие и свой вклад. Уделите время рефлексии, а не только техническим деталям.'),
  part3('Education and technology',
    'What makes feedback effective for learners?\nShould schools teach students to evaluate AI-generated information?\nWhich skills are likely to become more valuable as technology changes?\nHow can employers support workers who need to learn new skills?',
    'Используйте условные предложения, сравнения и примеры. Покажите, почему эффект зависит от условий.')
]
