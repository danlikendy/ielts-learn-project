const report = (title, prompt, visual, hint) => ({
  title:'Task 1 · '+title, minutes:20, minimum:150, visual, hint,
  prompt:prompt+' Summarise the information by selecting and reporting the main features, and make comparisons where relevant.'
})
const essay = (title,prompt,hint) => ({
  title:'Task 2 · '+title, minutes:40, minimum:250, hint,
  prompt:prompt+' Give reasons for your answer and include relevant examples from your own knowledge or experience.'
})
export const writing = [
  report('Transport',
    'The table shows the percentage of commuters using each mode in one city.',
    '<table><tr><th>Mode</th><th>2000</th><th>2010</th><th>2020</th></tr><tr><td>Car</td><td>62</td><td>54</td><td>40</td></tr><tr><td>Bus</td><td>30</td><td>32</td><td>35</td></tr><tr><td>Bike</td><td>8</td><td>14</td><td>25</td></tr></table>',
    'Доля автомобилей упала на 22 процентных пункта, но они сохранили первое место. Доля велосипедов выросла более чем втрое.'),
  report('Water treatment','The diagram shows how rainwater is prepared for use in a garden.',
    '<article>Roof gutters → Screen (leaves removed) → Storage tank → Sand filter → Pump → Garden beds\n\nStorage tank → Overflow pipe → Pond</article>',
    'Опишите путь от крыши до грядок. Отдельно укажите, куда уходит избыток воды.'),
  report('Campus plans','The plans show changes to a university campus. North is at the top.',
    '<table><caption>1990</caption><tr><td>Wood</td><td>Library</td></tr><tr><td>Parking</td><td>Labs</td></tr></table><table><caption>Today</caption><tr><td>Wood</td><td>Library</td></tr><tr><td>Residence</td><td>New labs</td></tr></table>',
    'Сравните северную и южную части кампуса. Отметьте, что исчезло и что сохранилось.'),
  essay('Opinion','Universities should make statistics compulsory for every student. To what extent do you agree or disagree?',
    'Сформулируйте степень согласия и покажите на примере, как статистика пригодится за пределами точных наук.'),
  essay('Discussion','Some people favour free public transport. Others believe cities should invest in more frequent services instead. Discuss both views and give your own opinion.',
    'Рассмотрите стоимость для пассажира и время ожидания. Объясните, какой фактор важнее для вашего вывода.'),
  essay('Advantages and disadvantages','Many employers allow staff to work from any country. Do the advantages outweigh the disadvantages?',
    'Сопоставьте доступ к специалистам и сложности совместной работы. Обоснуйте вес каждого аргумента.'),
  essay('Problems and solutions','In many cities, empty homes exist alongside a shortage of affordable housing. What problems does this create and how could they be addressed?',
    'Для каждой названной проблемы предложите конкретную меру и объясните механизм её действия.'),
  essay('Two questions','More adults are returning to education later in life. Why is this happening? Is this a positive or negative development?',
    'Раскройте причины и отдельно оцените последствия. Проверьте, что вывод отвечает на оба вопроса.')
]
export const speaking = [
  { title:'Part 1 · Daily life', minutes:4,
    prompt:'Do you work or study?\nWhat part of your day requires the most concentration?\nWhere do you usually study?\nHas your routine changed since childhood?\nWhat would you like to change about it?',
    hint:'Отвечайте на каждый вопрос отдельно. Добавьте причину или короткий личный пример.' },
  { title:'Part 2 · A skill', minutes:2, preparation:60,
    prompt:'Describe a skill you learned outside school.\n\nYou should say\n• what the skill was\n• who helped you\n• how you practised\n\nand explain why this skill matters to you.',
    hint:'За минуту запишите несколько ключевых слов. Говорите одну-две минуты. В конце объясните, как навык пригодился вам на практике.' },
  { title:'Part 3 · Education', minutes:5,
    prompt:'Which skills are best learned in groups?\nHow should universities respond to changes in the labour market?\nShould employers pay for retraining?\nHow might technology affect access to education in rural areas?',
    hint:'Обоснуйте позицию, приведите пример и рассмотрите случай, когда ваш аргумент может не сработать.' }
]
function recorder() {
  const record = document.querySelector('#record')
  const status = document.querySelector('#status')
  const audio = document.querySelector('audio')
  const download = document.querySelector('#download')
  let active
  let stream
  const release = () => stream?.getTracks().forEach(track=>track.stop())
  window.addEventListener('pagehide', release)
  record.onclick = async () => {
    if (active?.state === 'recording') {
      active.stop()
      release()
      return
    }
    record.disabled = true
    try {
      if (!window.MediaRecorder) throw Error()
      stream = await navigator.mediaDevices.getUserMedia({audio:true})
      active = new MediaRecorder(stream)
      const chunks = []
      active.ondataavailable = event => chunks.push(event.data)
      active.onstop = () => {
        release()
        if (audio.src) URL.revokeObjectURL(audio.src)
        const type = active.mimeType
        audio.src = download.href = URL.createObjectURL(new Blob(chunks,{type}))
        download.download = 'speaking.' + type.split(';')[0].split('/')[1]
        download.hidden = false
        record.textContent = 'Записать заново'
        status.textContent = 'Скачайте запись до выхода или новой попытки.'
      }
      active.start()
      status.textContent = 'Идёт запись'
      record.textContent = 'Остановить запись'
    } catch {
      release()
      status.textContent = 'Микрофон недоступен. Проверьте разрешение и подключение через HTTPS или localhost.'
    } finally {
      record.disabled = false
    }
  }
}

export function productive(main,lesson,state,save) {
  const spoken = !lesson.minimum
  const criteria = [
    spoken ? 'Говорю связно, без долгих пауз' : lesson.minimum === 150 ? 'Есть общий обзор и ключевые сравнения' : 'Ответил на все вопросы и обосновал позицию',
    spoken ? 'Речь понятна, ударения и интонация естественны' : 'Абзацы связаны, у каждого есть основная мысль',
    'Использую точные слова и естественные сочетания',
    'Сочетаю простые и сложные конструкции, проверил грамматику'
  ]
  main.insertAdjacentHTML('beforeend',`
    <div class="grid"><section lang="en"><article>${lesson.prompt}</article>${lesson.visual || ''}</section>
    <section>
    ${lesson.preparation ? '<button id="prepare">Подготовка · 60 с</button>' : ''}
    <label>${spoken ? 'Заметки' : 'Ответ на английском'}<textarea lang="en" rows="${spoken ? 4 : 15}"></textarea></label>
    ${spoken ? '<button id="record">Записать ответ</button><audio controls></audio><a hidden id="download">Скачать запись</a>' : ''}
    <output id="status" aria-live="polite"></output></section></div>
    <details><summary>Самопроверка по четырём критериям</summary><p>${lesson.hint}</p>
    ${lesson.plan ? `<h3>План ответа (English)</h3><p lang="en">${lesson.plan}</p>` : ''}
    ${criteria.map(c=>'<label><input type="checkbox">'+c+'</label>').join('')}
    <output id="review"></output></details>`)
  if (lesson.preparation) {
    const prepare = document.querySelector('#prepare')
    prepare.onclick = () => {
      prepare.disabled = true
      let seconds = lesson.preparation
      const interval = setInterval(() => {
        prepare.textContent = 'Осталось ' + --seconds + ' с'
        if (!seconds) {
          clearInterval(interval)
          prepare.textContent = 'Начинайте говорить'
          document.querySelector('#start').click()
        }
      },1000)
    }
  }
  if (spoken) recorder()
  const area = document.querySelector('textarea')
  const boxes = [...document.querySelectorAll('input')]
  area.value = state.answers?.[0] || ''
  boxes.forEach((box,i)=>box.checked = !!state.checks?.[i])
  function update() {
    const count = area.value.match(/[a-z0-9]+(?:[’'-][a-z0-9]+)*/gi)?.length || 0
    if (!spoken) document.querySelector('#status').textContent = count + ' слов · минимум ' + lesson.minimum
    const checked = boxes.filter(box=>box.checked).length
    document.querySelector('#review').textContent = 'Отмечено критериев: ' + checked + ' из 4'
    return checked === 4 && (spoken || count >= lesson.minimum)
  }
  update()
  main.oninput = () => {
    state.answers = [area.value]
    state.checks = boxes.map(box=>box.checked)
    state.result = update() ? 'Самопроверка пройдена' : 'В работе'
    save()
  }
}

// The labels and coordinates are derived from the same data.
const rail = [20,45,35,70,80]
const railPoints = rail.map((value,i)=>[44+i*87,220-value*2])
const lineChart = `<figure><figcaption>Annual rail journeys (millions)</figcaption>
  <svg class="line-chart" viewBox="0 0 420 260" role="img" aria-label="Rail journeys in millions: 2020, 20; 2021, 45; 2022, 35; 2023, 70; 2024, 80">
    ${[0,20,40,60,80,100].map(value=>{
      const y = 220-value*2
      return `<line class="chart-grid" x1="44" y1="${y}" x2="392" y2="${y}"/><text x="34" y="${y+4}" text-anchor="end">${value}</text>`
    }).join('')}
    <polyline class="series" points="${railPoints.map(point=>point.join(',')).join(' ')}"/>
    ${railPoints.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="5"/><text x="${x}" y="${y-12}" text-anchor="middle">${rail[i]}</text><text x="${x}" y="242" text-anchor="middle">${2020+i}</text>`).join('')}
  </svg></figure>`

const electricity = [ ['Coal',35], ['Gas',25], ['Wind',22], ['Solar',18] ]
const shares = electricity.map(([label,value]) =>
  `<div>${label} · ${value}%<div class="bar" style="width:${value*2}%"></div></div>`
).join('')
writing.push(
  report('Electricity generation',
    'The bar chart shows the share of electricity produced by four sources in a region in 2025.',
    '<figure>'+shares+'</figure>',
    'Сопоставьте совокупные доли ископаемых и возобновляемых источников. Укажите самый большой и самый маленький вклад.'),
  report('Household spending',
    'The pie charts show how households distributed their budget in two years.',
    `<figure><div class="pie" style="--rent:40%;--food:70%"></div>
     <figcaption>2005 · Rent 40%, food 30%, other 30%</figcaption></figure>
     <figure><div class="pie" style="--rent:55%;--food:75%"></div>
     <figcaption>2025 · Rent 55%, food 20%, other 25%</figcaption></figure>`,
    'В 2025 году доля аренды превысила половину бюджета. Не делайте выводов об абсолютных суммах.'),
  report('Rail travel',
    'The line graph shows annual rail journeys in millions in a metropolitan area.',
    lineChart,
    'Число поездок выросло в четыре раза, хотя в 2022 году наблюдался временный спад. Найдите период самого быстрого роста.')
)
