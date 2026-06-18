import React, { useState } from 'react'

const Home = () => {
  const [activeTab, setActiveTab] = useState('digital')
  const [isMeditating, setIsMeditating] = useState(false)
  const [breatheStatus, setBreatheStatus] = useState('Click the button below to start')

  const tabContent = {
    digital: {
      title: "Digital Quietude",
      desc: "Close all unnecessary tabs in your browser. Yes, even that article you have kept open for three weeks can be safely dismissed.",
      tip: "Recommendation: Place your phone face down in another room for 30 minutes."
    },
    mind: {
      title: "Mental Stillness",
      desc: "Halt the endless internal monologue about future plans, strict deadlines, and uncompleted tasks. The world will not crumble in one hour.",
      tip: "Recommendation: Look out the window at the clouds or trees without any specific purpose."
    },
    body: {
      title: "Physical Siesta",
      desc: "Take your hands off the keyboard and mouse. Relax your shoulders, neck, and jaw (you are likely holding tension in them right now).",
      tip: "Recommendation: Lean back into your chair and close your eyes for a couple of minutes."
    }
  }

  const startBreathing = () => {
    setIsMeditating(true)
    setBreatheStatus('Inhale... (4 seconds)')
    
    setTimeout(() => {
      setBreatheStatus('Hold breath... (4 seconds)')
      setTimeout(() => {
        setBreatheStatus('Exhale... (4 seconds)')
        setTimeout(() => {
          setBreatheStatus('Exercise complete. You are doing wonderful.')
          setIsMeditating(false)
        }, 4000)
      }, 4000)
    }, 4000)
  }

  return (
    <div className='space-y-16 py-4'>
      <div className='text-center space-y-6 max-w-3xl mx-auto'>
        <span className='px-4 py-1.5 text-[10px] font-bold font-mono tracking-widest text-amber-900 bg-amber-50 rounded-full uppercase border border-amber-100/80'>
          Emotional Stability Concept
        </span>
        <h1 className='text-5xl md:text-6xl font-serif font-black text-stone-900 leading-tight tracking-tight'>
          Decelerate your <br />
          <span className='text-amber-800 italic font-light font-serif'>digital rhythm</span>
        </h1>
        <p className='text-stone-500 text-base md:text-lg max-w-xl mx-auto font-serif italic'>
          "In an era of global rush and endless deadlines, choosing to slow down is not a weakness. It is a luxury and a superpower."
        </p>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-8 items-start pt-4'>
        <div className='flex flex-row md:flex-col gap-2 overflow-x-auto pb-2 md:pb-0 font-medium'>
          <button 
            onClick={() => setActiveTab('digital')}
            className={`w-full text-left px-5 py-3.5 rounded-2xl text-sm transition-all whitespace-nowrap ${activeTab === 'digital' ? 'bg-amber-900 text-white shadow-md' : 'bg-stone-50 text-stone-600 hover:bg-stone-100/60'}`}
          >
            💻 Digital Detox
          </button>
          <button 
            onClick={() => setActiveTab('mind')}
            className={`w-full text-left px-5 py-3.5 rounded-2xl text-sm transition-all whitespace-nowrap ${activeTab === 'mind' ? 'bg-amber-900 text-white shadow-md' : 'bg-stone-50 text-stone-600 hover:bg-stone-100/60'}`}
          >
            🧠 Mental Calm
          </button>
          <button 
            onClick={() => setActiveTab('body')}
            className={`w-full text-left px-5 py-3.5 rounded-2xl text-sm transition-all whitespace-nowrap ${activeTab === 'body' ? 'bg-amber-900 text-white shadow-md' : 'bg-stone-50 text-stone-600 hover:bg-stone-100/60'}`}
          >
            🛏️ Physical Rest
          </button>
        </div>

        <div className='md:col-span-2 bg-white border border-stone-100/80 p-8 rounded-3xl shadow-sm min-h-[220px] flex flex-col justify-between space-y-4'>
          <div className='space-y-3'>
            <h3 className='text-xl font-bold font-serif text-stone-900'>{tabContent[activeTab].title}</h3>
            <p className='text-sm text-stone-500 leading-relaxed'>{tabContent[activeTab].desc}</p>
          </div>
          <div className='p-4 bg-amber-50/50 rounded-xl border border-amber-100/40 text-xs font-mono text-amber-900'>
            {tabContent[activeTab].tip}
          </div>
        </div>
      </div>

      <div className='max-w-2xl mx-auto bg-stone-50 rounded-3xl p-8 border border-stone-100 text-center space-y-6'>
        <div className='space-y-1'>
          <h3 className='text-sm font-bold font-mono text-stone-400 uppercase tracking-widest'>A Minute of Mindful Breathing</h3>
          <p className='text-xs text-stone-400 font-medium'>An exercise to immediately lower cortisol levels</p>
        </div>

        <div className='h-24 flex items-center justify-center bg-white rounded-2xl border border-stone-100/80 px-4 shadow-inner'>
          <p className={`text-base md:text-lg font-serif italic text-amber-950 font-semibold ${isMeditating ? 'animate-pulse text-amber-700' : ''}`}>
            {breatheStatus}
          </p>
        </div>

        <button 
          onClick={startBreathing}
          disabled={isMeditating}
          className={`px-8 py-3 rounded-2xl font-medium text-sm transition-all shadow-sm ${isMeditating ? 'bg-stone-200 text-stone-400 cursor-not-allowed' : 'bg-amber-900 hover:bg-amber-950 text-white active:scale-95'}`}
        >
          {isMeditating ? 'Breathe...' : 'Start Breathing Cycle ✨'}
        </button>
      </div>
    </div>
  )
}

export default Home