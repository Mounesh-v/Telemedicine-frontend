import React from 'react'

const Signup = () => {
  return (
    <div className='bg-blue-200 flex flex-col items-center justify-center py-20 text-gray-700'>
      <img src="/assets/doctor.jpg" alt="Signup" className='h-96 w-xl rounded-lg shadow-md mt-10 mb-20' />
      <div>
      <button className='mt-6 bg-blue-500 text-white px-6 py-3 rounded-full hover:bg-blue-600 mb-10 mr-10'>Doctor Sign Up</button>
      <button className='mt-6 bg-blue-500 text-white px-6 py-3 rounded-full hover:bg-blue-600 mb-10'>Doctor Log In</button></div>
      <img src="/assets/patient.jpg" alt="Signup Form" className='h-96 w-xl rounded-lg shadow-md mt-10 mb-20' />
      <div>
      <button className='mt-6 bg-blue-500 text-white px-6 py-3 rounded-full hover:bg-blue-600 mb-10 mr-10'>Patient Sign Up</button>
      <button className='mt-6 bg-blue-500 text-white px-6 py-3 rounded-full hover:bg-blue-600 mb-10'>Patient Log In</button></div>
    </div>
  )
}

export default Signup
