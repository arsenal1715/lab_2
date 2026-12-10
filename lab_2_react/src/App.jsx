import { useEffect, useState } from 'react'
import { getTheme, readBrowserInfo, getReviews, hasSeenForm, rememberForm } from './common.js'
import { FORM_ENDPOINT } from './config.js'
import Reviews from './components/Reviews.jsx'
import ContactForm from './components/ContactForm.jsx'
import { cv } from './cv.js'
import Header from './components/Header.jsx'
import Education from './components/Education.jsx'
import Experience from './components/Experience.jsx'
import Skills from './components/Skills.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [theme, setTheme] = useState(() => getTheme())
  const [manual, setManual] = useState(false)
  useEffect(() => {
    if (manual) return
    const timer = setInterval(() => setTheme(getTheme()), 1000)
    return () => clearInterval(timer)
  }, [manual])
  function toggleTheme() {
    setManual(true)
    setTheme(current => current === 'dark' ? 'light' : 'dark')
  }
  return (
    <div data-theme={theme} className={`min-h-screen px-4 py-6 sm:px-8 ${theme === 'dark' ? 'bg-slate-950 text-slate-200 [&_section]:bg-slate-800 [&_section]:border-slate-600 [&_main_li]:text-slate-200 [&_main_a]:text-sky-300 [&_footer_a]:text-sky-300' : 'bg-slate-100 text-slate-900'}`}>
      <Header name={cv.name} subtitle={cv.subtitle} navigation={cv.navigation} theme={theme} toggleTheme={toggleTheme} />
      <main className="mx-auto my-5 grid max-w-5xl gap-4 sm:grid-cols-2">
        <Education {...cv.education} />
        <Experience items={cv.experience} />
        <Skills items={cv.skills} />
        <Reviews getReviews={getReviews} />
      </main>
      <Footer readBrowserInfo={readBrowserInfo} />
      <ContactForm endpoint={FORM_ENDPOINT} hasSeenForm={hasSeenForm} rememberForm={rememberForm} />
    </div>
  )
}
