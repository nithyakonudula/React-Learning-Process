// import React from 'react'
// import Nav2 from './Nav2'

// const Navbar = (props) => {
//   return (
//     <div className='flex justify-between items-center bg-cyan-950 py-3 px-8'>
//       <h2 className='text-white font-bold text-2xl'>Sheriyans</h2>
//       <Nav2 theme = {props.theme} setTheme={props.setTheme}/>
//     </div>
//   )
// }

// export default Navbar









import React, { useContext } from 'react'
import Nav2 from './Nav2'
import { ThemeDataContext } from '../Context/ThemeContext'

const Navbar = (props) => {

    const data = useContext(ThemeDataContext)

  return (
    <div className='flex justify-between items-center bg-cyan-950 py-3 px-8'>
      <h2 className='text-white font-bold text-2xl'>{data[0]}</h2>
      <Nav2 />
    </div>
  )
}

export default Navbar


