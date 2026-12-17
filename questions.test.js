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
