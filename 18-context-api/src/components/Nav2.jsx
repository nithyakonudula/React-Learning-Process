// import React from 'react'
// import {SunIcon} from 'lucide-react'

// const Nav2 = (props) => {
//   return (
//     <div className='flex gap-14 '>
//       <h4 className='text-white font-bold text-lg underline'>Home</h4>
//       <h4 className='text-white font-bold text-lg underline'>About</h4>
//       <h4 className='text-white font-bold text-lg underline'>Contact</h4>
//       <h4 className='text-white font-bold text-lg underline'>Feedback</h4>

//       <h4 className='text-white font-bold text-lg underline'> <button onClick={
//         ()=>{
//             props.setTheme('dark')
//         }
//       }> <SunIcon /> </button></h4>

//     </div>
//   )
// }

// export default Nav2










import React, { useContext } from 'react'
import {SunIcon} from 'lucide-react'
import { ThemeDataContext } from '../Context/ThemeContext'

const Nav2 = () => {

    const [theme, setTheme] = useContext(ThemeDataContext)


  return (
    <div className='flex gap-14'>
      <h4 className='text-white font-bold text-lg underline'>Home</h4>
      <h4 className='text-white font-bold text-lg underline'>About</h4>
      <h4 className='text-white font-bold text-lg underline'>Contact</h4>
      <h4 className='text-white font-bold text-lg underline'>{theme}</h4>
      <h4 className='text-white font-bold text-lg underline'><button><SunIcon /></button></h4>
    </div>
  )
}

export default Nav2
