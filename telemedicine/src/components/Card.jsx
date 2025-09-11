import React from 'react'

const Card = (props) => {
  return (
    <div className='flex flex-col items-center justify-center bg-white rounded-2xl shadow-md border-2 border-black hover:scale-110 transition-transform duration-300 hover:bg-gradient-to-tr from-indigo-700 via-blue-500 to-cyan-400 text-black font-semibold hover:shadow-[0_0_50px_5px_rgba(147,51,234,0.9)] h-95 w-80'>
        <h1 className='text-5xl font-semibold text-center'>{props.id}</h1>
        <img src={props.svg} alt={props.service} className='h-40 w-40 mt-4'/>
        <h2 className='text-2xl font-semibold mt-4'>{props.service}</h2>
    </div>
  )
}

export default Card
