import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className='bg-white border-t border-stone-100 mt-20 font-sans shadow-inner'>
      <div className='max-w-5xl mx-auto px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8'>
        
        <div className='space-y-4'>
          <div className='flex items-center gap-2'>
            <span className='text-xl font-serif font-black uppercase tracking-wider text-amber-900'>
              slow<span className='font-sans font-light text-amber-600'>.space</span>
            </span>
          </div>
          <p className='text-xs text-stone-400 leading-relaxed max-w-xs'>
            A platform for intentional deceleration. We protect your nervous system from burnout, frantic deadlines, and endless digital noise.
          </p>
        </div>

        <div className='space-y-3'>
          <h4 className='text-xs font-bold font-mono tracking-widest text-stone-400 uppercase'>Leisurely Navigation</h4>
          <ul className='space-y-2 text-sm text-stone-500 font-medium'>
            <li><Link to="/" className='hover:text-amber-700 transition-colors'>Main Rest Module</Link></li>
            <li><Link to="/about" className='hover:text-amber-700 transition-colors'>Slow Living Philosophy</Link></li>
            <li><Link to="/contact" className='hover:text-amber-700 transition-colors'>Center of Silence</Link></li>
          </ul>
        </div>

        <div className='space-y-3'>
          <h4 className='text-xs font-bold font-mono tracking-widest text-stone-400 uppercase'>Ecosystem Status</h4>
          <div className='p-4 bg-stone-50 rounded-2xl border border-stone-100/60 space-y-2'>
            <div className='flex items-center gap-2 text-xs font-semibold text-stone-600'>
              <span className='w-2 h-2 rounded-full bg-emerald-500 animate-ping'></span>
              <span>Server: Chilling</span>
            </div>
            <p className='text-[11px] text-stone-400 font-mono'>
              Current network stress index: <span className='text-amber-700 font-bold'>0.0%</span>
            </p>
          </div>
        </div>

      </div>

      <div className='max-w-5xl mx-auto px-8 py-6 border-t border-stone-50 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] font-mono text-stone-400'>
        <span>© 2026 Slow Living Laboratory. Crafted in a state of absolute peace.</span>
        <div className='flex gap-4'>
          <span className='cursor-help hover:text-stone-600'>Delay Policy</span>
          <span className='cursor-help hover:text-stone-600'>License to Idle</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer