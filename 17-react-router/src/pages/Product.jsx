import React from 'react'
import { Link, Outlet, Route } from 'react-router-dom'

const Product = () => {
  return (
    <div className='flex justify-center items-center gap-15 py-10'>
      <Link to="/product/men"><h2 className='text-2xl font-bold text-cyan-600'>Men</h2></Link>
      <Link to="/product/women"><h2 className='text-2xl font-bold text-cyan-600'>Women</h2></Link>
      <Link to="/product/kids"><h2 className='text-2xl font-bold text-cyan-600'>Kids</h2></Link>

      <Outlet />
    </div>
  )
}

export default Product