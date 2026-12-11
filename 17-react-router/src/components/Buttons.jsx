import React from 'react'
import { useNavigate } from 'react-router-dom'

const Buttons = () => {

    const navigate = useNavigate()

  return (
    <div className='flex gap-10 p-5'>
      <button className='bg-cyan-900 text-white text-lg rounded font-bold px-5 py-1' onClick={()=>{
        navigate('./')
      }}>Return to Home</button>

      <button className='bg-cyan-900 text-white text-lg rounded font-bold px-5 py-1' onClick={()=>{
        navigate(-1)
      }}>Prev</button>

      <button className='bg-cyan-900 text-white text-lg rounded font-bold px-5 py-1' onClick={()=>{
        navigate(+1)
      }}>Next</button>
    </div>
  )
}

export default Buttons
