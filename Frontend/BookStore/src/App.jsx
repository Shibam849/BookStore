import React from 'react'
import Home from './Pages/Home'
import { Route, Routes } from 'react-router-dom'
import Course from './Pages/Course'
import Contact from './Pages/Contact'
import About from './Pages/About'
import Signup from './Pages/Signup'

function App() {
  return (
    <>
    
    <Routes >
      <Route path='/' element={<Home/>}/>
      <Route path='/course' element={<Course/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path="/signup" element={<Signup/>}/>
    </Routes>
    
    </>
    
  )
}

export default App