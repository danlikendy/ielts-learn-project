export function isCorrect(question, response) {
  const [,answers,,,multiple] = question
  if (multiple) {
    return Array.isArray(response) && response.length === answers.length &&
      answers.every(answer => response.includes(answer))
  }
  const normalize = value => String(value ?? '').trim().toLowerCase().replace(/\s+/g,' ')
  return answers.some(answer => normalize(answer) === normalize(response))
}
