// Keep a speaker consistent across sentences within each part.
export function prepareSpeech(lesson) {
  return (lesson.parts || [lesson]).flatMap(part => {
    const dialogue = part.dialogue ?? /Part [13]\b/.test(part.title)
    return part.text.split('\n').filter(line=>line.trim()).flatMap((line,i) => {
      const speaker = dialogue ? i % 2 : 0
      const sentences = line.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g) || [line]
      return sentences.map(text => ({text:text.trim(), speaker}))
    })
  })
}

export function audioLesson(lesson) {
  const play = document.querySelector('#play')
  const stop = document.querySelector('#stop')
  const message = document.querySelector('#audioStatus')
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
    play.disabled = true
    message.textContent = 'Озвучка недоступна. Откройте текст записи.'
    return
  }
  const synthesizer = window.speechSynthesis
  let generation = 0
  stop.disabled = true
  function finish(status) {
    play.disabled = false
    stop.disabled = true
    message.textContent = status
  }
  function cancel() {
    generation++
    synthesizer.cancel()
    finish('Воспроизведение остановлено.')
  }
  play.onclick = () => {
    const current = ++generation
    synthesizer.cancel()
    const voices = synthesizer.getVoices().filter(voice=>voice.lang.toLowerCase().startsWith('en'))
    const first = voices.find(voice=>voice.lang.toLowerCase()==='en-gb') || voices[0]
    const second = voices.find(voice=>voice !== first && voice.lang.toLowerCase()==='en-us') ||
      voices.find(voice=>voice !== first) || first
    const segments = prepareSpeech(lesson)
    let index = 0
    play.disabled = true
    stop.disabled = false
    message.textContent = 'Воспроизведение…'
    function next() {
      if (current !== generation) return
      if (index >= segments.length) {
        finish('Запись завершена.')
        return
      }
      const {text,speaker} = segments[index++]
      const speech = new SpeechSynthesisUtterance(text)
      const voice = speaker ? second : first
      speech.lang = voice?.lang || 'en-GB'
      if (voice) speech.voice = voice
      speech.onend = next
      speech.onerror = () => {
        if (current === generation) finish('Не удалось воспроизвести запись. Проверьте английские голоса в системе.')
      }
      synthesizer.speak(speech)
    }
    next()
  }
  stop.onclick = cancel
  window.addEventListener('pagehide', cancel)
}
