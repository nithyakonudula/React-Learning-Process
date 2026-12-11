import React from 'react'
import { useParams } from 'react-router-dom'

const CourseDetails = () => {

    const params = useParams();



  return (
    <div>
      <h1 className='absolute text-3xl text-white flex justify-center items-center font-bold underline top-[45%] right-[45%]'>{params.id} Course Details</h1>
    </div>
  )
}

export default CourseDetails
