import test from 'node:test'
import assert from 'node:assert/strict'
import { reading, listening } from './practice/receptive.js'
import { writing, speaking } from './practice/productive.js'

for (const unit of [...reading,...listening]) {
  test(unit.title, () => {
    assert.ok(unit.text && unit.minutes && unit.questions.length)
    for (const [prompt,answers,reason,choices] of unit.questions) {
      assert.ok(prompt && answers.length && reason)
      for (const answer of answers) {
        assert.ok(answer.trim())
        if (choices) assert.ok(choices.includes(answer), prompt)
      }
    }
  })
}
test('Academic prompts', () => {
  for (const unit of [...writing,...speaking]) assert.ok(unit.prompt && unit.hint)
  assert.ok(writing.some(unit => unit.minimum === 150 && unit.visual))
  assert.ok(writing.some(unit => unit.minimum === 250))
  assert.equal(speaking[1].preparation,60)
})
test('Reading and Listening question counts', () => {
  assert.deepEqual(reading.map(unit=>unit.questions.length),[13,13,14])
  assert.deepEqual(listening.map(unit=>unit.questions.length),[10,10,10,10])
})

import { reading2 } from './practice/content/reading-2.js'
import { listening2 } from './practice/content/listening-2.js'
import { courses } from './practice/content/catalog.js'
import { isCorrect } from './practice/grading.js'
import { prepareSpeech } from './practice/audio.js'

for (const unit of [...reading2,...listening2]) {
  test(unit.title, () => {
    assert.ok(unit.text.length > 500 && unit.minutes)
    for (const question of unit.questions) {
      const [prompt,answers,reason,choices,multiple] = question
      assert.ok(prompt && answers.length && reason)
      assert.ok(new Set(answers).size === answers.length)
      if (choices) for (const answer of answers) assert.ok(choices.includes(answer),prompt)
      assert.ok(isCorrect(question,multiple ? answers : answers[0]),prompt)
      assert.equal(isCorrect(question,multiple ? [] : ''),false,prompt)
    }
  })
}
test('Second set has 40 questions in each receptive skill', () => {
  assert.deepEqual(reading2.map(unit=>unit.questions.length),[13,13,14])
  assert.deepEqual(listening2.map(unit=>unit.questions.length),[10,10,10,10])
  assert.equal(courses.Reading[3].questions.length,40)
  assert.equal(courses.Listening[4].questions.length,40)
  assert.equal(courses.Reading[7].questions.length,40)
  assert.equal(courses.Listening[9].questions.length,40)
})
test('Existing progress keys and exercise counts', () => {
  assert.equal(courses.Reading[0].title,reading[0].title)
  assert.equal(courses.Listening[2].title,listening[2].title)
  assert.equal(courses.Writing[10].title,writing[10].title)
  assert.equal(courses.Speaking[2].title,speaking[2].title)
  assert.deepEqual(Object.values(courses).map(items=>items.length),[8,10,31,30])
})
test('Multiple answers support order independence and reject extra choices', () => {
  const question = ['Select two',['A','B'],'reason',['A','B','C'],true]
  assert.equal(isCorrect(question,['B','A']),true)
  assert.equal(isCorrect(question,['A','B','C']),false)
  assert.equal(isCorrect(question,['A']),false)
  assert.equal(isCorrect(question,'A'),false)
  assert.equal(isCorrect(['word',['  example ']],'Example'),true)
})
test('Listening speakers are consistent when a turn contains several sentences', () => {
  const segments = prepareSpeech({title:'Part 1 · Dialogue',text:'Good morning. How can I help?\nI need a ticket. To London, please.'})
  assert.deepEqual(segments.map(part=>part.speaker),[0,0,1,1])
  assert.deepEqual(prepareSpeech({title:'Part 4 · Lecture',text:'A sentence.\nAnother sentence.'}).map(part=>part.speaker),[0,0])
})

import { handbook } from './practice/content/handbook.js'
test('Guide and six linked themes',()=>{
  assert.equal(handbook.match(/<summary>/g).length,6)
  for(let i=0;i<6;i++){
    const [report,essay]=courses.Writing.slice(19+i*2)
    assert.equal(report.visual.match(/<td>/g).length,9)
    assert.equal(essay.minimum,250)
    const parts=courses.Speaking.slice(12+i*3,15+i*3)
    assert.equal(parts[1].preparation,60)
    for(const item of [report,essay,...parts]) {
      assert.ok(item.prompt && item.hint)
      assert.equal(item.title.split(' · ')[1],report.title.split(' · ')[1])
    }
  }
})
