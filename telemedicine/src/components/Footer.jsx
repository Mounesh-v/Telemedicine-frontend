import React from 'react'

const Footer = () => {
  return (
    <div>
      <div className=' bg-auto min-h-screen px-20'>
      <h1 className='text-white text-6xl font-bold text-center pt-20'>Get in touch</h1>
      <div className='flex p-20'>
        <div className='text-white space-y-4 w-120 '>
        <h1 className='text-white text-4xl font-semibold pt-10'>Lets talk</h1>
      <p className='text-white mt-8 text-s'>I'm currently avaliable to take on new projects, so feel free to send me a message about anything that you want me to work on. You can contact anytime. Feel free to reach out to me for any inquiries, collaborations, or just to say hello!</p>
      </div>
      <div className='text-white w-120 mt-10 pl-10'>
      <h3>Your name</h3>
      <input placeholder='Enter your user name' className='bg-gray-700 mt-3 h-15 w-125 rounded p-5 mb-3'></input>
      <h3 >Your email</h3>
      <input placeholder='Enter your email' className='bg-gray-700 mt-3 h-15 w-125 rounded p-5 mb-3'></input>
      <h3 >Write your message here</h3>
      <input placeholder='Enter your queries or message' className='bg-gray-700 pb-40 mt-3 h-50 w-125 rounded p-5 mb-3'></input>
      <button className='px-5 py-3 h-15 bg-gradient-to-r from-indigo-700 via-blue-500 to-cyan-300 rounded-full'>Submit Now</button>

      </div>
      </div>
    </div>
    </div>
  )
}

export default Footer
