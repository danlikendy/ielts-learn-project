const main = document.querySelector('main')
const home = document.querySelector('#home')
home.href = location.pathname + location.search
const skills = ['Reading', 'Listening', 'Writing', 'Speaking']
const descriptions = [
  'Три академических текста · 40 вопросов · 60 минут',
  'Четыре записи · 40 вопросов · около 30 минут',
  'Описание данных и эссе · 60 минут',
  'Интервью, монолог и обсуждение · 11–14 минут'
]
main.innerHTML = '<h1>IELTS Academic</h1><div class="grid">' + skills.map((skill,i) =>
  `<section><h2>${skill}</h2><p>${descriptions[i]}</p>
  <a href="https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test">Примеры IELTS ↗</a></section>`
).join('') + '</div>'
