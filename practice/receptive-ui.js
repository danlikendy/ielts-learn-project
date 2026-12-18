import { audioLesson } from './audio.js'
import { escapeHtml as html } from './html.js'
import { isCorrect } from './grading.js'

function material(part, audio, number) {
  return `<section class="reading-material">
    ${number ? '<h2>'+number+'. '+html(part.title)+'</h2>' : ''}
    ${part.map ? '<figure class="map-plan"><figcaption lang="en">North ↑</figcaption><table aria-label="Building plan" lang="en">'+
      part.map.map(row=>'<tr>'+row.map(cell=>'<td>'+html(cell)+'</td>').join('')+'</tr>').join('')+
      '</table><small lang="en">South</small></figure>' : ''}
    ${audio ? '<details><summary>Текст записи</summary>' : ''}
    <article lang="en">${html(part.text)}</article>${audio ? '</details>' : ''}
  </section>`
}

function questionMarkup(question,index) {
  const [prompt,,,options,multiple] = question
  const id = 'q'+index
  const label = (index+1)+'. '+html(prompt)
  const feedback = '<output class="feedback" aria-live="polite"></output>'
  if (multiple) {
    return `<fieldset class="question"><legend lang="en">${label}</legend>
      <div class="choices">${options.map(option=>
        '<label lang="en"><input type="checkbox" name="'+id+'" value="'+html(option)+'"><span>'+html(option)+'</span></label>'
      ).join('')}</div>${feedback}</fieldset>`
  }
  const control = options
    ? '<select id="'+id+'"><option value="">Выберите ответ</option>'+options.map(option=>'<option>'+html(option)+'</option>').join('')+'</select>'
    : '<input id="'+id+'" type="text" autocomplete="off">'
  return `<div class="question"><label lang="en" for="${id}">${label}${control}</label>${feedback}</div>`
}

export function receptive(main,lesson,skill,state,save,stopClock) {
  const audio = skill === 'Listening'
  const sections = new Map()
  let offset = 0
  for (const part of lesson.parts || []) {
    sections.set(offset,part.title)
    offset += part.questions.length
  }
  main.insertAdjacentHTML('beforeend', `<div class="grid exercise-grid"><div class="passage">
    ${audio ? '<section><p>Синтез речи. Для пробной попытки прослушайте запись один раз.</p><button id="play">▶ Слушать</button> <button id="stop">Стоп</button><output id="audioStatus" aria-live="polite"></output></section>' : ''}
    ${(lesson.parts || [lesson]).map((part,i)=>material(part,audio,lesson.parts ? i+1 : 0)).join('')}
    </div>
    <form><section>${lesson.questions.map((question,i) =>
      (sections.has(i) ? '<h2>'+html(sections.get(i))+'</h2>' : '') + questionMarkup(question,i)
    ).join('')}<button type="submit">Проверить</button>
    <output id="score" aria-live="polite"></output>
    <label class="review-filter" hidden><input type="checkbox" id="review-errors">Показать только ошибки</label>
    </section></form></div>`)
  if (audio) audioLesson(lesson)
  const form = main.querySelector('form')
  const fields = Array.from(form.querySelectorAll('.question'))
  const filter = form.querySelector('#review-errors')
  const filterLabel = filter.closest('label')
  const score = form.querySelector('#score')
  function response(field) {
    const checks = Array.from(field.querySelectorAll('input[type=checkbox]'))
    if (checks.length) return checks.filter(check=>check.checked).map(check=>check.value)
    return field.querySelector('input,select').value
  }
  fields.forEach((field,i) => {
    const saved = state.answers?.[i]
    const checks = field.querySelectorAll('input[type=checkbox]')
    if (checks.length) {
      for (const check of checks) check.checked = Array.isArray(saved) && saved.includes(check.value)
    } else field.querySelector('input,select').value = typeof saved === 'string' ? saved : ''
  })
  function showErrorsOnly(active) {
    fields.forEach(field => field.hidden = active && field.dataset.correct === 'true')
  }
  filter.oninput = () => showErrorsOnly(filter.checked)
  function grade() {
    let total = 0
    fields.forEach((field,i) => {
      const question = lesson.questions[i]
      const [,answers,reason,,multiple] = question
      const correct = isCorrect(question,response(field))
      total += Number(correct)
      field.dataset.correct = String(correct)
      const feedback = field.querySelector('output')
      feedback.textContent = (correct ? '✓ Верно. ' : 'Ответ — '+answers.join(multiple ? ' + ' : ' / ')+'. ') + reason
    })
    score.textContent = 'Результат · '+total+' / '+fields.length
    filterLabel.hidden = total === fields.length
    return total+' / '+fields.length
  }
  // Restore feedback after a reload without changing the stored attempt.
  if (state.result && Array.isArray(state.answers)) grade()
  form.oninput = event => {
    if (event.target === filter) return
    state.answers = fields.map(response)
    delete state.result
    for (const field of fields) {
      field.querySelector('output').textContent = ''
      delete field.dataset.correct
    }
    filter.checked = false
    filterLabel.hidden = true
    showErrorsOnly(false)
    score.textContent = ''
    save()
  }
  form.onsubmit = event => {
    event.preventDefault()
    stopClock()
    state.answers = fields.map(response)
    state.result = grade()
    showErrorsOnly(filter.checked)
    save()
  }
}
