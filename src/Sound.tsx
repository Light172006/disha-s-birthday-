import { useEffect, useRef, useState } from 'react'

// A soft, original arpeggio. Schedule a bar ahead on the audio clock.
function startMusic() {
  const audio = new AudioContext()
  const master = audio.createGain()
  master.gain.value = 0.07
  master.connect(audio.destination)
  const bars = [
    [48, 55, 64, 71, 67, 64, 62, 55],
    [45, 52, 60, 67, 71, 67, 64, 60],
    [41, 48, 57, 64, 69, 67, 64, 60],
    [43, 50, 59, 62, 69, 67, 62, 59],
  ]
  let next = audio.currentTime
  let bar = 0
  const queue = () => {
    if (next > audio.currentTime + 0.7) return
    next = Math.max(next, audio.currentTime)
    bars[bar].forEach((note, i) => {
      const start = next + i * 0.43
      const tone = audio.createOscillator()
      const volume = audio.createGain()
      tone.frequency.value = 440 * 2 ** ((note - 69) / 12)
      volume.gain.setValueAtTime(0, start)
      volume.gain.linearRampToValueAtTime(i % 2 ? 0.45 : 0.7, start + 0.035)
      volume.gain.exponentialRampToValueAtTime(0.0001, start + 3.6)
      tone.connect(volume).connect(master)
      tone.start(start)
      tone.stop(start + 3.7)
    })
    next += 8 * 0.43
    bar = (bar + 1) % bars.length
  }
  queue()
  const timer = window.setInterval(queue, 300)
  return () => {
    clearInterval(timer)
    master.gain.setTargetAtTime(0, audio.currentTime, 0.04)
    setTimeout(() => audio.close(), 250)
  }
}

export function Sound() {
  const [on, setOn] = useState(false)
  const stop = useRef<() => void>(undefined)
  useEffect(() => () => stop.current?.(), [])
  return <button className="sound flex items-center gap-2.5 rounded-full" aria-pressed={on}
    aria-label="Background music"
    onClick={() => {
      if (on) stop.current?.()
      else stop.current = startMusic()
      setOn(!on)
    }}>
    <span className="flex items-center gap-[3px] h-5" aria-hidden="true">
      {[6, 13, 18, 10, 15, 6].map((height, i) =>
        <i key={i} style={{ height, animationDelay: -i * 0.18 + 's' }} />)}
    </span>
    Sound {on ? 'on' : 'off'}
  </button>
}
