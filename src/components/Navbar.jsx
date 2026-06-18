import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  const linkStyle = ({ isActive }) => 
    `relative px-5 py-2.5 rounded-2xl text-sm font-medium transition-all duration-500 ease-out ${
      isActive 
        ? 'text-amber-950 bg-amber-100/80 font-bold shadow-sm backdrop-blur-md scale-105' 
        : 'text-stone-500 hover:text-stone-900 hover:bg-stone-100/50'
    }`

  return (
    <nav className='flex justify-between items-center px-12 py-6 bg-white/70 backdrop-blur-xl border-b border-stone-100/80 sticky top-0 z-50 shadow-sm'>
      <div className='flex items-center gap-3 select-none group cursor-pointer'>
        <div className='w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center text-lg shadow-inner group-hover:rotate-12 transition-transform duration-500'>
          ⏳
        </div>
        <span className='text-xl font-serif font-black tracking-widest uppercase bg-gradient-to-r from-amber-900 via-amber-800 to-stone-700 bg-clip-text text-transparent'>
          slow<span className='font-sans font-light text-amber-600/80'>.space</span>
        </span>
      </div>
      <ul className='flex gap-2 items-center'>
        <li>
          <NavLink to='/' className={linkStyle}>Detox Hub</NavLink>
        </li>
        <li>
          <NavLink to='/about' className={linkStyle}>Manifesto</NavLink>
        </li>
        <li>
          <NavLink to='/contact' className={linkStyle}>Request Slot</NavLink>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar