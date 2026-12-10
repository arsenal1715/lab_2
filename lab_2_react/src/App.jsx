import { cv } from './cv.js'
import Header from './components/Header.jsx'
import Education from './components/Education.jsx'
import Experience from './components/Experience.jsx'
import Skills from './components/Skills.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-100 px-4 py-6 text-slate-900 sm:px-8">
      <Header name={cv.name} subtitle={cv.subtitle} navigation={cv.navigation} />
      <main className="mx-auto my-5 grid max-w-5xl gap-4 sm:grid-cols-2">
        <Education {...cv.education} />
        <Experience items={cv.experience} />
        <Skills items={cv.skills} />
      </main>
      <Footer />
    </div>
  )
}
