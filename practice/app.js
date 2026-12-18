import { writing, speaking, productive } from './productive.js'
import { reading, listening } from './receptive.js'
const main = document.querySelector('main')
const home = document.querySelector('#home')
const url = new URL(location.href)
const exercise = url.searchParams.get('exercise') || ''
url.searchParams.delete('exercise')
home.href = url.href
const skills = ['Reading', 'Listening', 'Writing', 'Speaking']
const descriptions = [
  'Три академических текста · 40 вопросов · 60 минут',
  'Четыре записи · 40 вопросов · около 30 минут',
  'Описание данных и эссе · 60 минут',
  'Интервью, монолог и обсуждение · 11–14 минут'
]

const courses = { Reading: reading, Listening: listening, Writing: writing, Speaking: speaking }
for (const name of ['Reading','Listening']) {
  const parts = courses[name].slice()
  courses[name] = [...parts,{
    title: name + ' · 40 вопросов',
    minutes: name === 'Reading' ? 60 : 30,
    text: parts.map((part,i)=>'Part '+(i+1)+'.\n'+part.text).join('\n\n'),
    diagram: parts.find(part=>part.diagram)?.diagram,
    questions: parts.flatMap(part=>part.questions),
    parts
  }]
}
const profile = new URLSearchParams(location.search).get('profile') || 'default'
const prefix = 'ielts.v1.' + encodeURIComponent(profile) + '.'
const [skill,index] = exercise.split('/')
const lesson = Object.hasOwn(courses, skill) && /^\d+$/.test(index) && courses[skill][index]
const key = (name,i) => prefix + name + '.' + i
function load(name,i) {
  try {
    return JSON.parse(localStorage.getItem(key(name,i)) || '{}') || {}
  } catch {
    return {}
  }
}
const state = lesson ? load(skill,index) : {}
function save() {
  try {
    localStorage.setItem(key(skill,index),JSON.stringify(state))
  } catch {
    document.querySelector('footer').textContent = 'Браузер не сохранил прогресс. Скопируйте ответ перед выходом.'
  }
}

function dashboard() {
  main.innerHTML = '<h1>IELTS Academic</h1><p>Формат экзамена и короткие тренировки</p><div class="grid">' +
    skills.map((name,i) => {
      const links = (courses[name] || []).map((item,j) => {
        const progress = load(name,j)
        return `<p><a href="${location.pathname}?profile=${encodeURIComponent(profile)}&theme=${document.documentElement.dataset.theme || "system"}&exercise=${name}/${j}">${item.title}</a> · ${progress.result || (progress.answers ? 'В работе' : item.minutes + ' мин')}</p>`
      })
      return `<section><h2>${name}</h2><p>${descriptions[i]}</p>${links.join('')}</section>`
    }).join('') + '</div>'
}
function clock(seconds) {
  const timer = document.querySelector('time')
  const start = document.querySelector('#start')
  let interval
  function display(left) {
    timer.textContent = Math.floor(left/60) + ':' + String(left%60).padStart(2,'0')
  }
  display(seconds)
  start.onclick = () => {
    const end = state.deadline || Date.now() + seconds*1000
    state.deadline = end
    save()
    start.disabled = true
    interval = setInterval(() => {
      const left = Math.max(0,Math.ceil((end-Date.now())/1000))
      display(left)
      if (!left) {
        clearInterval(interval)
        timer.textContent = 'Время вышло'
        delete state.deadline
        save()
        start.disabled = false
      }
    },250)
  }
  if (state.deadline) start.click()
  return () => {
    clearInterval(interval)
    delete state.deadline
    start.disabled = false
  }
}
function audioLesson() {
  const play = document.querySelector('#play')
  const message = document.querySelector('#audioStatus')
  if (!window.speechSynthesis) {
    play.disabled = true
    message.textContent = 'Озвучка недоступна. Откройте текст записи.'
    return
  }
  play.onclick = () => {
    speechSynthesis.cancel()
    const voices = speechSynthesis.getVoices().filter(v => v.lang.startsWith('en'))
    if (lesson.parts) play.disabled = true
    lesson.text.split('\n').filter(Boolean).forEach((line,i) => {
      const speech = new SpeechSynthesisUtterance(line)
      speech.lang = 'en-GB'
      if (voices.length) speech.voice = voices[i % Math.min(2,voices.length)]
      speech.onerror = e => {
        if (!['canceled','interrupted'].includes(e.error)) {
          play.disabled = false
          message.textContent = 'Проверьте наличие английского голоса в системе.'
        }
      }
      speechSynthesis.speak(speech)
    })
  }
  document.querySelector('#stop').onclick = () => speechSynthesis.cancel()
  window.addEventListener('pagehide', () => speechSynthesis.cancel())
}
function receptive(stopClock) {
  const audio = skill === 'Listening'
  const sections = new Map()
  let offset = 0
  for (const part of lesson.parts || []) {
    sections.set(offset,part.title)
    offset += part.questions.length
  }
  main.insertAdjacentHTML('beforeend', `<div class="grid"><div class="passage">
    ${audio ? '<section><p>Синтез речи · Прослушайте один раз. После остановки полной тренировки повтор доступен после проверки.</p><button id="play">▶ Слушать</button> <button id="stop">Стоп</button><output id="audioStatus"></output></section>' : ''}
    ${lesson.diagram ? '<pre>'+lesson.diagram+'</pre>' : ''}
    ${audio ? '<details><summary>Текст записи</summary>' : ''}
    <article lang="en">${lesson.text}</article>${audio ? '</details>' : ''}</div>
    <form><section>${lesson.questions.map(([prompt,,,options,multiple],i) =>
      `${sections.has(i) ? '<h2>'+sections.get(i)+'</h2>' : ''}<label lang="en">${i+1}. ${prompt}
      ${options ? (multiple ? '<select multiple size="4">' : '<select><option value="">Выберите ответ</option>')+options.map(o=>'<option>'+o+'</option>').join('')+'</select>' : '<input autocomplete="off">'}</label><output></output>`
    ).join('')}<button>Проверить</button><output id="score" aria-live="polite"></output></section></form></div>`)
  if (audio) audioLesson()
  const form = document.querySelector('form')
  const fields = [...form.querySelectorAll('input,select')]
  const feedback = [...form.querySelectorAll('output')]
  function response(field) {
    return field.multiple ? Array.from(field.selectedOptions,option=>option.value) : field.value
  }
  fields.forEach((field,i) => {
    const saved = state.answers?.[i]
    if (field.multiple) {
      for (const option of field.options) option.selected = Array.isArray(saved) && saved.includes(option.value)
      field.onmousedown = event => {
        if (event.target.tagName !== 'OPTION') return
        event.preventDefault()
        event.target.selected = !event.target.selected
        field.dispatchEvent(new Event('input',{bubbles:true}))
      }
    } else field.value = saved || ''
  })
  form.oninput = () => {
    state.answers = fields.map(response)
    delete state.result
    feedback.forEach(out=>out.textContent = '')
    save()
  }
  form.onsubmit = event => {
    event.preventDefault()
    stopClock()
    if (audio) document.querySelector('#play').disabled = false
    let score = 0
    const normalize = value => value.trim().toLowerCase().replace(/\s+/g,' ')
    fields.forEach((field,i) => {
      const [,answers,reason] = lesson.questions[i]
      const selected = response(field)
      const correct = field.multiple
        ? selected.length === answers.length && answers.every(a=>selected.includes(a))
        : answers.some(a=>normalize(a) === normalize(selected))
      if (correct) score++
      feedback[i].textContent = (correct ? '✓ Верно. ' : 'Ответ — '+answers.join(field.multiple ? ' + ' : ' / ')+'. ') + reason
    })
    state.answers = fields.map(response)
    state.result = score + ' / ' + fields.length
    feedback.at(-1).textContent = 'Результат · ' + state.result
    save()
  }
}
if (!lesson) dashboard()
else {
  main.innerHTML = `<h1>${lesson.title}</h1><nav><a href="${home.href}">‹ Все задания</a><time></time><button id="start">Запустить таймер</button></nav>`
  const stopClock = clock(lesson.minutes*60)
  if (lesson.questions) receptive(stopClock)
  else productive(main,lesson,state,save)
}
