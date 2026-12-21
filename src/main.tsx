import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion'
import { BrowserRouter, Link, NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { age, name, pages } from '../data/config'
import { Sound } from './Sound'
import { Home } from './Home'
import { Gallery, Memories, Note, Vault } from './Pages'
import './styles.css'

const screens = [Home, Memories, Gallery, Note, Vault]
function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])

  return <header onKeyDown={e => {
    if (open && e.key === 'Escape') {
      setOpen(false)
      toggle.current?.focus()
    }
  }} onBlur={e => {
    if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
  }}>
    <div className="header-inner flex items-center justify-between">
      <Link to="/" aria-label="Home" className="logo" onClick={() => setOpen(false)}>
        <img src="/cake.svg" alt="" width="54" height="51" />
      </Link>
      <nav aria-label="Main" className="desktop-nav flex items-center">
        {pages.map(({ label, path }) =>
          <NavLink key={path} to={path} className="relative py-3">
            {({ isActive }) => <>{label}{isActive &&
              <motion.svg layoutId="current" aria-hidden="true" className="underline" viewBox="0 0 64 10" preserveAspectRatio="none"
                transition={{ type: 'spring', stiffness: 370, damping: 32 }}>
                <path d="M2 7Q25 1 61 5Q40 4 19 8" stroke="currentColor" fill="none" strokeWidth="1.7" strokeLinecap="round"/>
              </motion.svg>}</>}
          </NavLink>)}
      </nav>
      <div className="flex items-center gap-4">
        <Sound />
        <button className="menu-button" ref={toggle} aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </div>
    <AnimatePresence>
      {open && <motion.nav aria-label="Mobile" className="mobile-nav" initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }}>
        {pages.map(({ label, path }, i) =>
          <NavLink to={path} key={path} onClick={() => setOpen(false)}>
            <span className="eyebrow">0{i + 1}</span>{label}
          </NavLink>)}
      </motion.nav>}
    </AnimatePresence>
  </header>
}

function App() {
  const location = useLocation()
  const reduce = useReducedMotion()
  useEffect(() => {
    const page = pages.find(p => p.path === location.pathname)
    document.title = [page?.label, name + ' at ' + age].join(' · ')
  }, [location.pathname])
  return <MotionConfig reducedMotion="user">
    <a href="#content" className="skip">Skip to content</a>
    <Header />
    <AnimatePresence mode="wait" onExitComplete={() => {
      window.scrollTo(0, 0)
      requestAnimationFrame(() => document.getElementById('content')?.focus({ preventScroll: true }))
    }}>
      <motion.main id="content" tabIndex={-1} key={location.pathname}
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
        transition={{ duration: reduce ? 0 : 0.22, ease: 'easeOut' }}>
        <Routes location={location}>
          {pages.map((page, i) => <Route key={page.path} path={page.path} Component={screens[i]} />)}
          <Route path="*" element={<Navigate replace to="/" />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  </MotionConfig>
}

createRoot(document.getElementById('root')!).render(<BrowserRouter><App /></BrowserRouter>)
