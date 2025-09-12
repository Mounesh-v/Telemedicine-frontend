import React from 'react'
import Card from '../components/Card'

const Services = () => {
  return (
    <div className='text-gray-700 bg-blue-100 py-20'>
        <h1 className='text-7xl font-bold text-center'>Our Services</h1>
        <div className='grid grid-cols-3 gap-20 justify-items-center pt-20 px-25 '>
            <Card id="01" svg="/public/assets/video.svg" service="TELE-CONSULTATION"/>
            <Card id="02" svg="/public/assets/prescription.svg" service="e-PRESCRIPTION"/>
            <Card id="03" svg="/public/assets/report.svg" service="REPORTS"/>
            <Card id="04" svg="/public/assets/ai.svg" service="AI SYMPTOM CHECKER"/>
            <Card id="05" svg="/public/assets/medicine.svg" service="BUY MEDICINE"/>
            <Card id="06" svg="/public/assets/" service="Service-06"/>
      </div>
    </div>
  )
}

export default Services
