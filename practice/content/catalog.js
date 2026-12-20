import { reports, interviews } from './themes.js'
import { reading, listening } from '../receptive.js'
import { writing, speaking } from '../productive.js'
import { reading2 } from './reading-2.js'
import { listening2 } from './listening-2.js'
import { writing2, speaking2 } from './productive-2.js'

// Preserve the original URL indices and localStorage keys, including set 1 exams.
function receptiveSet(skill, parts, set) {
  return [
    ...parts.map(part => ({...part, set})),
    {
      title: skill + ' · Комплект ' + set + ' · 40 вопросов',
      set,
      minutes: skill === 'Reading' ? 60 : 30,
      parts,
      questions: parts.flatMap(part => part.questions)
    }
  ]
}

export const courses = {
  Reading: [...receptiveSet('Reading',reading,1), ...receptiveSet('Reading',reading2,2)],
  Listening: [...receptiveSet('Listening',listening,1), ...receptiveSet('Listening',listening2,2)],
  Writing: [...writing, ...writing2, ...reports],
  Speaking: [...speaking, ...speaking2, ...interviews]
}
