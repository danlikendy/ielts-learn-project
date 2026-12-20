import { productive } from './productive.js'
import { receptive } from './receptive-ui.js'
import { courses } from './content/catalog.js'
import { resources, research, guides } from './content/resources.js'
import { escapeHtml as html } from './html.js'

const main = document.querySelector('main')
const home = document.querySelector('#home')
const url = new URL(location.href)
const exercise = url.searchParams.get('exercise') || ''
url.searchParams.delete('exercise')
home.href = url.href
const skills = ['Reading', 'Listening', 'Writing', 'Speaking']
const descriptions = [
  '3 текста · 40 вопросов · 60 минут',
  '4 записи · 40 вопросов · около 30 минут',
  'Task 1 и Task 2 · 60 минут',
  'Интервью, монолог и обсуждение · 11–14 минут'
]
const profile = url.searchParams.get('profile') || 'default'
const prefix = 'ielts.v1.' + encodeURIComponent(profile) + '.'
const [skill,index] = exercise.split('/')
const lesson = Object.hasOwn(courses,skill) && /^\d+$/.test(index) && courses[skill][index]
const key = (name,i) => prefix + name + '.' + i

function load(name,i) {
  try {
    const saved = JSON.parse(localStorage.getItem(key(name,i)) || '{}')
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {}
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
function exerciseUrl(name,i) {
  const link = new URL(url)
  link.searchParams.set('profile',profile)
  link.searchParams.set('exercise',name+'/'+i)
  return html(link.href)
}
function lessonLink(name,item,i) {
  const progress = load(name,i)
  const result = progress.result || (progress.answers ? 'В работе' : item.minutes+' мин')
  return `<li><a class="lesson-link" href="${exerciseUrl(name,i)}">${html(item.title)}</a><span class="lesson-status">${html(result)}</span></li>`
}
function group(title,links,open=false) {
  return `<details class="lesson-group"${open ? ' open' : ''}><summary>${title}</summary><ul class="lesson-list">${links.join('')}</ul></details>`
}
function resourceList(items) {
  return '<ul class="resource-list">'+items.map(item=>
    '<li><a href="'+html(item.href)+'" target="_blank" rel="noopener noreferrer">'+html(item.title)+'</a><p>'+html(item.description)+'</p></li>'
  ).join('')+'</ul>'
}

import { handbook } from './content/handbook.js'

function dashboard() {
  main.innerHTML = '<h1>IELTS Academic</h1><p class="intro">Выберите тренировку по отдельному навыку или выполните полный комплект вопросов.</p><section id="guide" class="skill-card"><h2>Как подготовиться к IELTS Academic</h2><p>Около 2 часов 45 минут. Для поступления проверьте требования программы к общему баллу и каждому навыку.</p>'+handbook+' </section><div class="grid dashboard">' +
    skills.map((name,i) => {
      const items = courses[name]
      const attempted = items.filter((_,j)=>{
        const result = load(name,j).result
        return result && result !== 'В работе'
      }).length
      const linkItems = items.map((item,j)=>({item,link:lessonLink(name,item,j)}))
      let groups
      if (i < 2) {
        groups = [1,2].map(set => group('Комплект '+set,linkItems.filter(({item})=>item.set===set).map(({link})=>link),set===1))
      } else {
        const titles = i === 2 ? ['Task 1','Task 2'] : ['Part 1','Part 2','Part 3']
        groups = titles.map(title=>group(title,linkItems.filter(({item})=>item.title.startsWith(title)).map(({link})=>link),true))
      }
      return `<section class="skill-card"><h2>${name}</h2><p class="skill-description">${descriptions[i]}</p>
      <div class="progress-line"><progress value="${attempted}" max="${items.length}" aria-label="Проверенные попытки"></progress><small>${attempted} / ${items.length}</small></div>
      ${groups.join('')}
      <details class="lesson-group study-guide"><summary>Формат и стратегия</summary>
      ${guides[name].steps.map(step=>'<p>'+html(step)+'</p>').join('')}
      <a href="${html(guides[name].href)}" target="_blank" rel="noopener noreferrer">Официальный формат IELTS</a></details></section>`
    }).join('') + '</div><section class="resources"><h2>Официальные материалы</h2>'+resourceList(resources)+
    '<details class="lesson-group"><summary>Исследования и источники новых текстов</summary><p>Учебные сценарии и вымышленные примеры созданы для проекта. Научный контекст взят из следующих работ.</p>'+resourceList(research)+'</details></section>'
}

function clock(seconds) {
  const timer = document.querySelector('time')
  const start = document.querySelector('#start')
  let interval
  function display(left) {
    timer.textContent = Math.floor(left/60)+':'+String(left%60).padStart(2,'0')
  }
  function stopClock() {
    clearInterval(interval)
    delete state.deadline
    start.disabled = false
  }
  function tick() {
    const left = Math.max(0,Math.ceil((state.deadline-Date.now())/1000))
    display(left)
    if (!left) {
      stopClock()
      timer.textContent = 'Время вышло'
      save()
    }
  }
  display(seconds)
  start.onclick = () => {
    clearInterval(interval)
    state.deadline = state.deadline || Date.now()+seconds*1000
    start.disabled = true
    save()
    interval = setInterval(tick,250)
    tick()
  }
  if (state.deadline) start.click()
  return stopClock
}

if (!lesson) dashboard()
else {
  const plan = lesson.parts ? '<p class="intro">Комплект из 40 авторских вопросов. Используется для тренировки; тексты и записи короче экзаменационных.</p>' : ''
  main.innerHTML = `<h1>${html(lesson.title)}</h1>${plan}<nav><a href="${html(home.href)}">‹ Все задания</a><time></time><button id="start">Запустить таймер</button></nav>`
  const stopClock = clock(lesson.minutes*60)
  if (lesson.questions) receptive(main,lesson,skill,state,save,stopClock)
  else productive(main,lesson,state,save)
}
