import { motion, useReducedMotion } from 'framer-motion'
import { Outlet, useLocation } from 'react-router-dom'
import { ResumeProvider } from '@/components/resume/ResumeProvider'
import { Footer } from './Footer'
import { Nav } from './Nav'
import { ScrollManager } from './ScrollManager'

export function Layout() {
  const { pathname } = useLocation()
  const reduce = useReducedMotion()
  return (
    <ResumeProvider>
      <ScrollManager />
      <Nav />
      <motion.main
        id="main"
        key={pathname}
        {...(reduce ? {} : { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const } })}
      >
        <Outlet />
      </motion.main>
      <Footer />
    </ResumeProvider>
  )
}
