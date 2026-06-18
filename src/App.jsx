import React, { lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))

const App = () => {
  return (
    <div className='min-h-screen bg-[#FDFDFB] text-stone-800 font-sans antialiased selection:bg-amber-100 flex flex-col justify-between'>
      <div>
        <Navbar />

        <Suspense fallback={
          <div className='flex flex-col justify-center items-center w-full h-[70vh] gap-4 bg-[#FDFDFB]'>
            <div className='relative w-12 h-12'>
              <div className='absolute inset-0 rounded-full border-2 border-stone-100'></div>
              <div className='absolute inset-0 rounded-full border-2 border-t-amber-700 border-r-transparent animate-spin duration-1000'></div>
            </div>
            <div className='text-center space-y-1'>
              <p className='text-sm font-serif italic text-amber-900 font-medium'>Loading tranquility...</p>
              <p className='text-[10px] text-stone-400 font-mono uppercase tracking-wider'>Synchronizing cyber-space</p>
            </div>
          </div>
        }>
          <main className='max-w-5xl mx-auto px-6 py-12 w-full'>
            <Routes>
              <Route path='/' element={<Home />} />
              <Route path='/about' element={<About />} />
              <Route path='/contact' element={<Contact />} />
            </Routes>
          </main>
        </Suspense>
      </div>

      <Footer />
    </div>
  )
}

export default App