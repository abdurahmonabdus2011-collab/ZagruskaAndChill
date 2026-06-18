import React from 'react'

const About = () => {
  return (
    <div className='max-w-3xl mx-auto space-y-12 py-4'>
      <div className='border-l-4 border-amber-700 pl-6 space-y-2'>
        <h2 className='text-3xl md:text-4xl font-serif font-bold text-stone-900'>The Digital Resistance Manifesto</h2>
        <p className='text-stone-500 italic text-sm md:text-base'>Why reacting instantly to everything around us fractures our focus.</p>
      </div>

      <div className='p-8 bg-white border border-stone-100 rounded-3xl space-y-6 shadow-sm text-stone-600 text-sm md:text-base leading-relaxed font-light'>
        <p>
          The modern web is intentionally engineered around triggers: push notifications, live badges, endless newsfeeds, and immediate response expectations. The architecture of 
          <strong className='font-semibold text-stone-900'> Slow Living </strong> proposes an alternative path.
        </p>
        <p>
          We construct interfaces that do not demand your attention second by second. Our codebase is optimized under an "On Demand" philosophy — data components resolve exclusively when the user is fully ready to process them.
        </p>

        <blockquote className='border-l-4 border-amber-500 pl-5 italic text-amber-950 bg-amber-50/40 p-5 rounded-r-2xl font-serif'>
          "No notification in the world is worth interrupting a deep state of concentration or genuine human connection with the people next to you."
          <span className='text-xs font-bold text-stone-400 font-sans block mt-2 tracking-widest uppercase font-mono'>
            — SLOW.SPACE Engineering Team
          </span>
        </blockquote>
      </div>

      <div className='space-y-4'>
        <h3 className='text-lg font-bold font-serif text-stone-900 px-2'>3 Pillars of Cyber-Detoxification</h3>
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs'>
          <div className='p-5 bg-stone-50 border border-stone-100 rounded-2xl space-y-2'>
            <div className='text-amber-800 font-bold text-sm'>01. Asynchrony</div>
            <p className='text-stone-400 leading-normal font-sans text-[11px]'>
              Respond to work messages only after completing your current priority task, rather than the split-second it arrives.
            </p>
          </div>
          <div className='p-5 bg-stone-50 border border-stone-100 rounded-2xl space-y-2'>
            <div className='text-amber-800 font-bold text-sm'>02. Single-Tasking</div>
            <p className='text-stone-400 leading-normal font-sans text-[11px]'>
              One block of time — one explicit goal. Multitasking is an efficiency illusion that heavily overburdens cognitive limits.
            </p>
          </div>
          <div className='p-5 bg-stone-50 border border-stone-100 rounded-2xl space-y-2'>
            <div className='text-amber-800 font-bold text-sm'>03. Info-Diet</div>
            <p className='text-stone-400 leading-normal font-sans text-[11px]'>
              Strict filtering of incoming media channels. Ruthlessly trim cluttering feeds and counterproductive subscriptions.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About