import React from 'react'

export default function Hero({ onGetStarted }) {
  return (
    <div className='h-screen bg-cover bg-center flex items-center justify-center' style={{ backgroundImage: "url('/hero.jpg')" }}>
      <div className='text-center text-white px-4'>
        <h1 className='text-5xl md:text-6xl font-bold mb-6 ' style={{ textShadow: '2px 2px 4px purple' }}>
          Boost Your Productivity 
        </h1>
        <p className='text-xl md:text-2xl mb-8 max-w-2xl mx-auto'>
          Transform your daily workflow with our powerful productivity tools and stay organized like never before.
        </p>
        <div className='space-x-4 flex justify-center items-center gap-2'>
          <button 
            className='relative w-32 h-12 bg-white text-green-600 px-12 py-6 rounded-lg font-semibold hover:bg-gray-100 overflow-hidden group cursor-pointer'
            onClick={onGetStarted}
          >
            <span className='absolute inset-0 bg-black translate-x-[-100%] group-hover:translate-x-0 rounded-lg transition-transform duration-300 '></span>
            <span className='absolute inset-0 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-full py-6'>Get Started</span>
            <span className='absolute inset-0 flex items-center justify-center -translate-x-full transition-transform duration-300 group-hover:translate-x-0 opacity-100 py-6'>→</span>
          </button>
          <button className='border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 hover:text-black hover:border-0 transition duration-300 overflow-hidden'>
            Learn More
          </button>
        </div>
      </div>
    </div>
  )
}
