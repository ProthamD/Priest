import React from 'react'

export default function Main() {
  return (
    <div className='h-screen bg-cover bg-center flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16' style={{ backgroundImage: "url('/main.jpg')" }}>
      <div className='text-center max-w-4xl mx-auto'>
        <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 text-white leading-tight' style={{ textShadow: '2px 2px 4px purple' }}>
          Welcome to the Main Section
        </h1>
        <p className='text-lg sm:text-xl md:text-2xl text-white/90 max-w-2xl mx-auto px-4'>
          Your productivity journey starts here
        </p>
      </div>
    </div>
  )
}
