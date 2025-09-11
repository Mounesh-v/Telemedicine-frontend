import React from 'react'
import Nav from './components/Nav'
import { Route,Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Signup from './pages/Signup'

const App = () => {
  return (
    <div>
        <Nav />
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/signup" element={<Signup />} />
       </Routes>
    </div>
  )
}

export default App
