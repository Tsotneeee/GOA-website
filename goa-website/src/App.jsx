import { useState } from 'react'
import './App.css'
import { Link } from 'react-router'
import NavBar from './components/navBar.jsx'

function App() {
  return (
    <>
      <header className='flex justify-between'> {/* icon img */}
        <img className='shadow-[#050806] shadow-2xl w-40 h-40' src="/goa_img1.jpg"
         alt="there is a problem in loading the image" />
        
        <div className=' mt-15 '> {/* Titles */}
          <h1 className='text-[#0de781] text-5xl font-bold'>Goal Oriented Academy</h1>
          <br />
          <h2 className=' text-[#0ed277e1] text-3xl font-normal text-center'>join GOA become a chad</h2>
        </div>
          
        {/* navbar components */}
        <NavBar />
      </header>
    </>
  )
}

export default App
