import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './components/Home'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Pricing from './components/Pricing'
import About from './components/About'
import Extension from './components/Extension'
import Tools from './components/Tools'
import Blogs from './components/Blogs'
function App() {

  return (
    <>
    <BrowserRouter>
    <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path='/extension' element={<Extension/>} />
          <Route path='/tools' element={<Tools/>} />
          <Route path='/blogs' element={<Blogs/>} />
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
