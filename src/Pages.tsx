import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, LockKeyhole, RotateCcw, X } from 'lucide-react'
import { archive, letter, memories, name, pages, vault } from '../data/config'
import { NextLink } from './Home'

function Chapter({ index, children }: { index: number; children: ReactNode }) {
  return <section className={'chapter chapter-' + index}>
    <div className="text-center">
      <p className="eyebrow">0{index + 1} &nbsp; / &nbsp; 0{pages.length}</p>
      <h1>{pages[index].heading}</h1>
    </div>
    {children}
    <div className="next flex justify-center"><NextLink index={index} /></div>
  </section>
}

function Modal({ children, label, close, step }: {
  children: ReactNode; label: string; close: () => void; step?: (by: number) => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const el = ref.current!
    el.showModal()
    return () => el.close()
  }, [])
  return <motion.dialog ref={ref} aria-label={label}
    onCancel={e => { e.preventDefault(); close() }}
    onKeyDown={e => {
      if (e.key === 'ArrowLeft') step?.(-1)
      if (e.key === 'ArrowRight') step?.(1)
    }}
    onClick={e => { if (e.target === ref.current) close() }}
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    transition={{ duration: 0.18 }}>
    <motion.div className="modal-body" initial={{ scale: 0.96, y: 10 }} animate={{ scale: 1, y: 0 }}>
      <button className="icon close" aria-label="Close" onClick={close}><X/></button>
      {children}
      {step && <div className="flex justify-center gap-8 pb-4">
        <button className="icon" aria-label="Previous photo" onClick={() => step(-1)}><ArrowLeft/></button>
        <button className="icon" aria-label="Next photo" onClick={() => step(1)}><ArrowRight/></button>
      </div>}
    </motion.div>
  </motion.dialog>
}

function useReveal() {
  const reduce = useReducedMotion()
  return {
    initial: reduce ? false as const : { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '0px 0px -20px' },
    transition: { duration: 0.45 },
  }
}

export function Memories() {
  const [active, setActive] = useState<typeof memories[number]>()
  const reveal = useReveal()
  return <Chapter index={1}>
    <div className="memories grid">
      {memories.map((memory, i) =>
        <motion.button key={memory.title} {...reveal} onClick={() => setActive(memory)}
          className="relative overflow-hidden text-left">
          <img src={memory.photo.src} alt={memory.photo.alt} />
          <span className="memory-title absolute inset-0 flex items-end justify-between gap-2">
            <span><small className="eyebrow block mb-2">0{i + 1}</small>{memory.title}</span>
            <ArrowUpRight className="shrink-0" />
          </span>
        </motion.button>)}
    </div>
    <AnimatePresence>
      {active && <Modal label={active.title} close={() => setActive(undefined)}>
        <article className="memory-detail">
          <img src={active.photo.src} alt={active.photo.alt} />
          <div className="p-7 sm:p-10">
            <h2>{active.title}</h2>
            <p className="leading-relaxed mt-4">{active.text}</p>
          </div>
        </article>
      </Modal>}
    </AnimatePresence>
  </Chapter>
}

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null)
  const active = index === null ? undefined : archive[index]
  const reveal = useReveal()
  return <Chapter index={2}>
    <div className="masonry columns-2 md:columns-3">
      {archive.map((photo, i) =>
        <motion.button {...reveal} key={photo.src} onClick={() => setIndex(i)}
          className="break-inside-avoid w-full">
          <span className="block overflow-hidden"><img src={photo.src} alt={photo.alt} loading="lazy" /></span>
          <span className="hand block">{photo.caption}</span>
        </motion.button>)}
    </div>
    <AnimatePresence>
      {active && index !== null &&
        <Modal label="Photo viewer" close={() => setIndex(null)}
          step={delta => setIndex((index + delta + archive.length) % archive.length)}>
          <motion.figure className="lightbox" key={index} aria-live="polite"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <img src={active.src} alt={active.alt} />
            <figcaption className="text-center p-4">
              <span className="hand block">{active.caption}</span>{active.aside}
            </figcaption>
          </motion.figure>
        </Modal>}
    </AnimatePresence>
  </Chapter>
}

export function Note() {
  const { scrollYProgress } = useScroll()
  const reveal = useReveal()
  return <Chapter index={3}>
    <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
    <article className="letter">
      <p className="hand">{letter.greeting}</p>
      {letter.paragraphs.map(p => <motion.p {...reveal} key={p}>{p}</motion.p>)}
      <p><strong>{letter.closing}</strong></p>
      <p className="hand">{letter.signature}</p>
    </article>
  </Chapter>
}

export function Vault() {
  const [unlocked, setUnlocked] = useState(false)
  const [holding, setHolding] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const duration = 1200
  function start() {
    if (timer.current !== undefined) return
    setHolding(true)
    timer.current = window.setTimeout(() => {
      stop()
      setUnlocked(true)
    }, duration)
  }
  function stop() {
    clearTimeout(timer.current)
    timer.current = undefined
    setHolding(false)
  }
  useEffect(() => () => clearTimeout(timer.current), [])
  return <Chapter index={4}>
    <div className="vault text-center">
      <AnimatePresence mode="wait">
        {!unlocked ?
          <motion.div key="locked" exit={{ opacity: 0, scale: 0.97 }}>
            <div className="envelope" aria-hidden="true">
              <span><LockKeyhole size={23} strokeWidth={1.5}/></span>
            </div>
            <p>{vault.intro}</p>
            <button className="hold" onPointerDown={e => {
              if (e.button !== 0) return
              e.currentTarget.setPointerCapture(e.pointerId)
              start()
            }} onPointerUp={stop} onPointerCancel={stop} onLostPointerCapture={stop}
              onContextMenu={e => e.preventDefault()}
              onKeyDown={e => {
                if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); start() }
              }} onKeyUp={stop} onBlur={stop}
              onClick={e => { if (e.detail === 0 && !holding) setUnlocked(true) }}>
              <motion.span className="absolute inset-0 origin-left" initial={false}
                animate={{ scaleX: holding ? 1 : 0 }} transition={{ ease: 'linear', duration: holding ? duration / 1000 : 0.15 }} />
              <span className="relative">{vault.hold}</span>
            </button>
          </motion.div> :
          <motion.div key="open" initial={{ opacity: 0, rotate: -3, y: 10 }} animate={{ opacity: 1, rotate: 0, y: 0 }}>
            <article className="coupon" role="status">
              <p className="eyebrow">For {name}</p>
              <h2>{vault.title}</h2>
              <p>{vault.detail}</p>
              <small>{vault.finePrint}</small>
            </article>
            <button onClick={() => setUnlocked(false)} className="inline-flex items-center gap-2 mt-5 p-2">
              <RotateCcw size={16}/> Lock again
            </button>
          </motion.div>}
      </AnimatePresence>
    </div>
  </Chapter>
}
