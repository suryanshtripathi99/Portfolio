import Topbar from './components/Topbar'
import { Routes, Route } from "react-router";

import Hero from './sections/Hero'
import Projects from './sections/Projects'
import Contact from './sections/Contact'
import About from './sections/About'

import GridBackground from './components/GridBackground'

function App() {
  return (
    <GridBackground>

      <Topbar />

      <Routes>
        <Route path="/Hero" element={<Hero />} />
        <Route path="/About" element={<About />} />
        <Route path="/Projects" element={<Projects />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>

    </GridBackground>
  );
}

export default App;