import React from 'react'

const About = () => {
  return (
    <div className='text-gray-700'>
        <div className='flex flex-col bg-[url("/public/assets/ourmission.jpg")] bg-cover pl-20 gap-6 px-4 pt-20 '>
            <h1 className='text-gray-700 font-bold text-7xl text-center'>Our Mission</h1>
                <div className='flex flex-wrap mt-10 '>
                    <p className=' text-lg font-normal pb-20 w-xl pr-10'>At Telecure, our mission is to revolutionize healthcare by providing accessible, convenient, and high-quality telemedicine services. We are committed to connecting patients with experienced medical professionals through innovative technology, ensuring that everyone has the opportunity to receive timely and effective care from the comfort of their own homes. Our goal is to enhance the overall healthcare experience, promote wellness, and improve health outcomes for individuals and communities worldwide. Reach to patients at rural parts of trhe country where medical facilities are not easily available, and make healthcare accessible to all. Everything is done with an aim to make healthcare more efficient, patient-centered, and inclusive in the comfort of your home.
                    </p>
                    <img src="/assets/rural.jpg" alt="Our Vision" className='h-96 w-xl rounded-lg shadow-md mb-30' />


                     <h1 className='text-gray-700 font-bold text-7xl text-center w-full pb-20 '>Our Vision</h1>
                     <img src="/assets/telemed.jpg" alt="Our Values" className='h-96 rounded-lg shadow-md w-xl' />
                     <p className=' text-lg font-normal pb-20 w-xl pl-10'>Our vision at Telecure is to be a global leader in telemedicine, transforming the way healthcare is delivered and experienced. We envision a future where geographical barriers no longer hinder access to quality medical care, and where technology seamlessly integrates with human compassion to create a more inclusive and patient-centered healthcare system. Through continuous innovation, collaboration, and dedication to excellence, we aspire to empower individuals to take control of their health and well-being, ultimately contributing to healthier communities worldwide.</p>
                    

                 <button className='mt-6 bg-blue-500 text-white px-6 py-3 rounded-full hover:bg-blue-600 w-40 ml-20 mb-10'>Read more</button>
                 </div>
      </div>
      <div className='flex flex-col items-center justify-center mb-20 bg-blue-200 pt-30 rounded-b-2xl shadow-md'>
        <h1 className='text-7xl font-semibold'>How it Works</h1>
        <video src="/assets/howitworks.mp4" controls className='h-96 w-2xl rounded-lg shadow-md mt-10 mb-20' />
      </div>
      <div>
        <h1 className='text-7xl font-semibold text-center'>Impact</h1>
      </div>
    </div>
  )
}

export default About
