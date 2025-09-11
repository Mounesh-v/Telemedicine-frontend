import React from 'react'
import Footer from '../components/Footer'
import Faq from '../components/Faq'

const Home = () => {
  return (
    <div className='h-screen w-full bg-WHITE text-gray-500'> 
      <div className='flex flex-col bg-[url("/public/assets/banner-image.jpg")] bg-cover pl-20 h-full w-full gap-6 p-4'>
        <h1 className='text-7xl font-bold text-gray-700 pt-30 w-3xl'>Welcome to Our Telecure Platform</h1>
        <p className='mt-4 text-lg text-gray-700 w-2xl'>Connecting you to quality healthcare from the comfort of your home. Experience seamless virtual consultations with Our expert medical professionals. Your health, our priority. Join us today and take the first step towards convenient and accessible healthcare</p>
        <button className='mt-6 bg-blue-500 text-white px-6 py-3 rounded-full hover:bg-blue-600 w-40'>Get Started</button>
        

      </div>
      <div className=' bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent'></div>
      <h1 className='text-7xl font-semibold text-center pb-10'>Frequently Asked Questions</h1>
      <Faq />
      <div>
        <footer className='bg-blue-400 text-white text-center p-4'>
            <Footer />
          <p>&copy; 2024 Telecure. All rights reserved.</p>
        </footer>
      </div>
    </div>
  )
}

export default Home
