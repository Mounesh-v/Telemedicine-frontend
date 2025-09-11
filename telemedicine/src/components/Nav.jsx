import React from 'react'
import { Link } from 'react-router-dom'
const Nav = () => {
  return (
    <div>
      <nav className='bg-blue-400 border-b flex justify-around h-20 text-xl text-white font-medium' >
        <div className='flex flex-col items-center justify-center'>
        <img src="/assets/logo4.svg" alt="Logo" className='h-15 w-15 ' />
        <h3 className='text-xs'>Care Meets Convenience</h3>
        </div>
        <ul className='flex gap-10 list-none items-center'>
          <li><Link to='/' smooth={true}>Home</Link></li>
            <li><Link to='/about' smooth={true}>About</Link></li>
            <li><Link to='/services' smooth={true}>Services</Link></li>
            <li><Link to ='/signup' smooth={true}>Sign up</Link></li>
        </ul>
        <img src="/assets/user3.svg" alt="Menu" className='bg-gray-200 h-16 w-16 rounded-full mt-2' />
      </nav>
    </div>
  )
}

export default Nav
