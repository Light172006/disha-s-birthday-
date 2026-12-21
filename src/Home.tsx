import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useSpring } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { birthday, cover, home, name, pages } from '../data/config'

function Heart() {
  return <svg aria-hidden="true" className="heart" viewBox="0 0 100 96" fill="none">
    <motion.path d="M41 86C30 72 3 39 9 17C14-2 37 6 45 41C54 23 79 5 89 18C105 40 58 68 39 88L35 92"
      stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"
      initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
      transition={{ duration: useReducedMotion() ? 0 : 0.48, delay: 0.12 }} />
  </svg>
}

export function NextLink({ index }: { index: number }) {
  const x = useSpring(0, { stiffness: 240, damping: 17 })
  const y = useSpring(0, { stiffness: 240, damping: 17 })
  const reduce = useReducedMotion()
  const page = pages[(index + 1) % pages.length]
  return <motion.div style={{ x, y }} className="w-fit"
    onPointerMove={e => {
      if (reduce || e.pointerType !== 'mouse') return
      const box = e.currentTarget.getBoundingClientRect()
      x.set((e.clientX - box.left - box.width / 2) / 12)
      y.set((e.clientY - box.top - box.height / 2) / 8)
    }} onPointerLeave={() => { x.set(0); y.set(0) }}>
    <Link className="next-link inline-flex items-center rounded-full gap-6" to={page.path}>
      {index === 0 ? home.start : page.label} <ArrowRight size={20} strokeWidth={1.6}/>
    </Link>
  </motion.div>
}

function Stack() {
  const [frame, setFrame] = useState(0)
  const [direction, setDirection] = useState(1)
  const reduce = useReducedMotion()
  const x = useSpring(0, { stiffness: 80, damping: 18 })
  const y = useSpring(0, { stiffness: 80, damping: 18 })
  const at = (delta: number) => cover[(frame + delta) % cover.length]
  function change(step: number) {
    setDirection(step)
    setFrame(current => (current + step + cover.length) % cover.length)
  }
  return <section aria-label="Gallery preview" className="preview relative"
    onPointerMove={e => {
      if (reduce || e.pointerType !== 'mouse') return
      const rect = e.currentTarget.getBoundingClientRect()
      x.set((e.clientX - rect.left - rect.width / 2) / 32)
      y.set((e.clientY - rect.top - rect.height / 2) / 32)
    }} onPointerLeave={() => { x.set(0); y.set(0) }}>
    <motion.div style={{ x, y }} className="stack relative">
      {[2, 1].map(n => <motion.div aria-hidden="true" key={n} className={'print back back-' + n}
        initial={{ rotate: 0 }} animate={{ rotate: n === 1 ? -9 : 12 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}>
        <img src={at(n).src} alt="" draggable="false"/>
      </motion.div>)}
      <AnimatePresence initial={false} custom={direction}>
        <motion.button className="print front" key={frame} aria-label={'Next photo. Showing ' + at(0).alt}
          onClick={() => change(1)} initial={{ rotate: -5, scale: 0.97, opacity: 0 }}
          animate={{ rotate: 5.5, scale: 1, opacity: 1 }}
          variants={{ leave: (d: number) => ({ x: d * -95, rotate: d * -14, opacity: 0, zIndex: 3, pointerEvents: 'none' }) }}
          exit="leave" transition={{ duration: reduce ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
          onPanEnd={(_, info) => { if (Math.abs(info.offset.x) > 40) change(info.offset.x < 0 ? 1 : -1) }}>
          <img src={at(0).src} alt={at(0).alt} draggable="false" fetchPriority="high"/>
          <span className="hand flex justify-center items-center">{at(0).caption}</span>
          <span className="tape" aria-hidden="true" />
        </motion.button>
      </AnimatePresence>
      <svg aria-hidden="true" className="rays" viewBox="0 0 71 68" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round">
        <path d="M6 33Q10 17 16 4M23 44Q35 30 54 20M32 60Q50 56 67 57"/>
      </svg>
      <svg aria-hidden="true" className="arrow" viewBox="0 0 180 96" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.4">
        <path d="M5 67C39 93 109 78 97 46C86 17 40 68 86 76C120 82 150 49 166 12M139 26Q158 19 167 8L170 37" />
      </svg>
    </motion.div>
    <div className="controls flex items-center justify-center gap-5">
      <button onClick={() => change(-1)} aria-label="Previous photo"><ArrowLeft /></button>
      <span className="count" aria-live="polite" aria-atomic="true">
        {String(frame + 1).padStart(2, '0')}<span>/</span>{String(cover.length).padStart(2, '0')}
      </span>
      <button onClick={() => change(1)} aria-label="Next photo"><ArrowRight /></button>
    </div>
  </section>
}

export function Home() {
  const reduce = useReducedMotion()
  return <div className="home">
    <motion.div className="intro" initial="hidden" animate="shown" transition={{ staggerChildren: reduce ? 0 : 0.08 }}>
      {[
        <p className="greeting eyebrow flex items-center gap-4">{home.greeting}</p>,
        <h1 className="relative w-fit">{name}<Heart /></h1>,
        <p className="line">{home.line}</p>,
        <NextLink index={0} />,
      ].map((element, i) => <motion.div key={i} variants={{ hidden: { opacity: 0, y: 16 }, shown: { opacity: 1, y: 0 } }}
        transition={{ duration: reduce ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}>{element}</motion.div>)}
      {birthday && <p className="eyebrow mt-5">{birthday}</p>}
    </motion.div>
    <Stack />
  </div>
}
