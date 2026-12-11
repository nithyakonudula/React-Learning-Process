import React from 'react'
import { Link } from 'react-router-dom'
// import { Link } from 'react-router-dom'

const Nav2 = () => {
  return (
    <div className='flex gap-20'>
      <Link to="/"><h3 className='text-2xl font-semibold'>Home</h3></Link>
      <Link to="/about"><h3 className='text-2xl font-semibold'>About</h3></Link>
      <Link to="/courses"><h3 className='text-2xl font-semibold'>Courses</h3></Link>
      <Link to="/product"><h3 className='text-2xl font-semibold'>Product</h3></Link>
    </div>
  ) 
}

export default Nav2
