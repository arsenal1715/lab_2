import { cv } from './cv.js'
import Header from './components/Header.jsx'
import Education from './components/Education.jsx'
import Experience from './components/Experience.jsx'
import Skills from './components/Skills.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Header name={cv.name} subtitle={cv.subtitle} navigation={cv.navigation} />
      <main>
        <Education {...cv.education} />
        <Experience items={cv.experience} />
        <Skills items={cv.skills} />
      </main>
      <Footer />
    </>
  )
}
