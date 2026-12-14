import React, {useState} from 'react'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import { Routes, Route, Navigate, Link} from 'react-router'

const App = () => {
  const [toggle, setToggle] = useState("home");

  return (
    <div className='h-screen p-2'>
      <nav className='flex items-center justify-between mb-4'>
        <h1>logo</h1>
        <div className='flex items-center justify-between gap-8'>
        <Link to='/home'>Home</Link>
        <Link to='/contact'>Contact</Link>
        <Link to='/about'>About</Link>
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
