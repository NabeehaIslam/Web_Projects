
import './App.css'
import Navbar from "../src/components/Navbar/Navbar"
import Hero from "../src/components/HeroSection/Hero"
import About from "../src/components/About/About"
import Experience from './components/Experience/Experience'
import Projects from './components/Projects/Projects'
import Contact from './components/Contact/Contact'
function App() {
 

  return (
    <>
    <Navbar/>
    <Hero/>
    <About/>
    <Experience/>
   <Projects/>
   <Contact/>
    </>
  )
}

export default App
