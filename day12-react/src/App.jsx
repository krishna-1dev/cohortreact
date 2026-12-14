import React, {useState} from 'react'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import { Routes, Route, Navigate, NavLink} from 'react-router'

const App = () => {
  const [toggle, setToggle] = useState("home");

  return (
    <div className='h-screen p-2'>
      <nav className='flex items-center justify-between mb-4'>
        <h1>logo</h1>
        <div className='flex items-center justify-between gap-8'>
        <NavLink to='/home'>Home</NavLink>
        <NavLink to='/contact'>Contact</NavLink>
        <NavLink to='/about'>About</NavLink>
        </div>
        <button>login</button>
      </nav>
      
      <div>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path='/home' element={<Home />}/>
        <Route path='/about' element={<About />}/>
        <Route path='/contact' element={<Contact />}/>
      </Routes>
      </div>
    </div>
  )
}

export default App
