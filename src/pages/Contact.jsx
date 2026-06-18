import React, { useState } from 'react'

const Contact = () => {
  const [name, setName] = useState('')
  const [hours, setHours] = useState(1)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name) {
      alert("Please enter your name to secure a slot.")
      return
    }
    setSubmitted(true)
  }

  return (
    <div className='max-w-xl mx-auto space-y-12 py-4'>
      <div className='text-center space-y-3'>
        <h2 className='text-3xl font-serif font-bold text-stone-900'>Book a Slot of Silence</h2>
        <p className='text-stone-400 text-sm max-w-sm mx-auto font-sans'>
          Submit a request to temporarily unplug from all operational communication channels. We will generate an official custom status for your team.
        </p>
      </div>

      {!submitted ? (
        <form onSubmit={handleSubmit} className='p-8 bg-white border border-stone-100/80 rounded-3xl shadow-sm space-y-6'>
          
          <div className='space-y-2'>
            <label className='text-[10px] font-bold font-mono tracking-widest text-stone-400 uppercase block pl-1'>
              Your Name / Alias
            </label>
            <input 
              type="text" 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Constantine"
              className='w-full px-4 py-3.5 rounded-2xl bg-stone-50 border border-stone-100 focus:outline-none focus:border-amber-500 focus:bg-white text-sm transition-all font-medium'
            />
          </div>

          <div className='space-y-2'>
            <label className='text-[10px] font-bold font-mono tracking-widest text-stone-400 uppercase block pl-1'>
              How many detox hours do you need? ({hours} hrs)
            </label>
            <input 
              type="range" 
              min="1" 
              max="24"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              className='w-full accent-amber-800 bg-stone-100 h-2 rounded-lg cursor-pointer'
            />
            <div className='flex justify-between text-[10px] text-stone-400 font-mono pt-1 px-1'>
              <span>1 hour</span>
              <span>12 hours</span>
              <span>24 hours</span>
            </div>
          </div>

          <button 
            type="submit"
            className='w-full py-4 bg-amber-900 hover:bg-amber-950 text-white font-medium rounded-2xl transition-all shadow-md text-sm active:scale-[0.98]'
          >
            Generate Offline Slot 💤
          </button>
        </form>
      ) : (
        <div className='p-8 bg-white border border-amber-200 rounded-3xl text-center space-y-4 shadow-sm'>
          <div className='w-12 h-12 bg-amber-50 text-amber-800 text-xl flex items-center justify-center rounded-full mx-auto border border-amber-100'>
            ✓
          </div>
          <div className='space-y-2'>
            <h3 className='text-lg font-serif font-bold text-stone-900'>Slot Successfully Activated, {name}!</h3>
            <p className='text-xs text-stone-500 leading-relaxed max-w-xs mx-auto'>
              Your auto-reply configuration is locked for the next <span className='font-bold text-amber-800'>{hours} hours</span>. You can safely close this tab and appreciate the moment.
            </p>
          </div>
          <button 
            onClick={() => setSubmitted(false)}
            className='text-xs text-amber-700 underline font-semibold hover:text-amber-900'
          >
            Edit slot configuration parameters
          </button>
        </div>
      )}

      <div className='p-6 bg-stone-50 rounded-2xl border border-stone-100 text-center text-xs font-mono text-stone-400'>
        Deceleration Headquarters Coordinates: <br />
        <span className='text-stone-500 font-semibold'>41.3111° N, 69.2797° E — Tashkent, Garden of Silence.</span>
      </div>
    </div>
  )
}

export default Contact