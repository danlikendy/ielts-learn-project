// Original prompts and fictional data for paired lessons.
const topics = [
  [
    "Cycling",
    "the percentage of commuters who cycled to work",
    "East 12 19 31|West 24 21 18|North 9 12 18",
    "East overtook West. North caught up with West.",
    "Some cities replace car parking spaces with cycle lanes. Do the advantages outweigh the disadvantages?",
    "Weigh access for local shops against safety and travel capacity.",
    "How do you usually travel? Do you ever cycle? What would improve your journey?",
    "a journey you enjoyed",
    "where you went|how you travelled|who joined you",
    "what made the journey memorable",
    "Why do travel habits vary between generations? Who should pay for safer roads? Can better transport reduce inequality?"
  ],
  [
    "Food waste",
    "weekly food waste per household in kilograms",
    "Rural 5 4 3|Urban 6 4 2|Coastal 4 4 4",
    "Urban waste fell most. Coastal waste remained stable.",
    "Households throw away large quantities of food. Why does this happen and what can retailers do about it?",
    "Link bulk discounts and confusing labels to specific retail policies.",
    "Do you plan your meals? Where do you shop? How often do you cook for others?",
    "a meal you prepared",
    "what you cooked|where you found the recipe|who ate it",
    "what you would change next time",
    "How does advertising affect food choices? Should shops donate surplus food? What skills should schools teach about food?"
  ],
  [
    "Museums",
    "annual museum admissions in thousands",
    "Art 80 70 95|Science 60 85 110|History 90 80 65",
    "Science rose steadily while history declined. Art recovered.",
    "Some people believe museums should offer free admission. Others favour charging visitors. Discuss both views and give your opinion.",
    "Compare public access with stable funding. Assess a mixed model.",
    "Do you enjoy exhibitions? What did you collect as a child? How do you learn about history?",
    "an object with a story",
    "what it looks like|where you saw it|what you know about its past",
    "why it interested you",
    "Who decides what is worth preserving? Can virtual tours replace visits? How should museums present contested history?"
  ],
  [
    "Remote work",
    "the percentage of staff working remotely at least once a week",
    "Finance 14 48 37|Design 22 55 59|Retail 6 12 9",
    "Design led throughout. Two sectors peaked in 2020.",
    "All employees whose jobs can be done remotely should be allowed to choose where they work. To what extent do you agree?",
    "Define the limits of choice. Consider mentoring and confidential work.",
    "Where do you concentrate best? What distracts you? Do you prefer working alone?",
    "a place where you worked well",
    "where it was|what you did|how long you stayed",
    "why you were productive there",
    "How can teams build trust at a distance? Should employers monitor productivity? How could remote work change cities?"
  ],
  [
    "Water use",
    "daily water consumption per person in litres",
    "City A 160 140 120|City B 120 135 150|City C 145 140 145",
    "A and B reversed their ranking. C ended where it began.",
    "Demand for clean water is rising. What problems might this cause and how could governments respond?",
    "Connect scarcity to competing uses. Evaluate leak repairs and pricing.",
    "How often do you visit a river or lake? Do you like swimming? How do you save water at home?",
    "a place near water",
    "where it is|when you visited|what you did there",
    "how the water affected your experience",
    "How should cities prepare for drought? Should water prices depend on usage? How can neighbouring regions share rivers fairly?"
  ],
  [
    "Research funding",
    "annual research spending in millions of euros",
    "Health 45 51 60|Energy 20 40 60|Space 35 29 30",
    "Energy tripled and matched health. Space declined overall.",
    "Public research grants should be reserved for projects with immediate practical benefits. To what extent do you agree?",
    "Contrast urgent needs with uncertain long-term discoveries. Give a funding principle.",
    "What science topics interest you? Do you read science news? Have you ever done an experiment?",
    "a discovery that surprised you",
    "what you learned|how you heard about it|who you discussed it with",
    "why it changed your thinking",
    "How should governments select research priorities? Why might people distrust experts? What makes a scientific explanation accessible?"
  ]
]

export const reports = []
export const interviews = []
const questions = text => text.replaceAll('? ', '?\n')
for (const [title,metric,rows,overview,essay,plan,warmup,subject,cues,why,discussion] of topics) {
  const body = rows.split('|').map(row=>{
    const values = row.split(' ')
    const numbers = values.splice(-3)
    return '<tr><th scope="row">'+values.join(' ')+'</th>'+numbers.map(n=>'<td>'+n+'</td>').join('')+'</tr>'
  }).join('')
  reports.push({
    title:'Task 1 · '+title, minutes:20, minimum:150,
    prompt:'The table shows '+metric+' in three selected years. Summarise the main features and make relevant comparisons.',
    visual:'<div class="table-scroll" tabindex="0"><table><caption>Illustrative data</caption><thead><tr><th>Group</th><th>2015</th><th>2020</th><th>2025</th></tr></thead><tbody>'+body+'</tbody></table></div>',
    hint:'Проверьте единицы измерения, сравните начало и конец периода. Подкрепите обзор цифрами в основной части.',plan:overview
  },{
    title:'Task 2 · '+title, minutes:40, minimum:250,
    prompt:essay+' Give reasons for your answer and include relevant examples.',
    hint:'Выделите все части вопроса. Для каждой сформулируйте тезис и объясните его на примере.',plan
  })
  interviews.push(
    {title:'Part 1 · '+title, minutes:4,prompt:questions(warmup),hint:'Дайте прямой ответ и добавьте конкретную деталь из своего опыта.'},
    {title:'Part 2 · '+title, minutes:2, preparation:60,prompt:'Describe '+subject+'.\n\nYou should say\n• '+cues.split('|').join('\n• ')+'\n\nand explain '+why+'.',hint:'За минуту запишите опорные слова. Оставьте время на объяснение в конце.'},
    {title:'Part 3 · '+title, minutes:5,prompt:questions(discussion),hint:'Раскройте причины и последствия. Уточните, для какой группы людей вывод может быть другим.'}
  )
}
