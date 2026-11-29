// import React, { useState } from 'react'

const App = () => {



  sessionStorage.clear()
  localStorage.clear()

  // const data = [
  //   {
  //     user : 'Nithya',
  //     age : 20, 
  //     branch : 'CSE',
  //     clg : 'SASTRA'
  //   },
  //   {
  //     user : 'Nithin',
  //     age : 22, 
  //     branch : 'CSE',
  //     clg : 'BVRIT'
  //   },
  //   {
  //     user : 'Charan',
  //     age : 23, 
  //     branch : 'CSE',
  //     clg : 'VNR'
  //   },
  //   {
  //     user : 'Yashwanth',
  //     age : 25, 
  //     branch : 'CSE',
  //     clg : 'VNR'
  //   }
  // ]
  // localStorage.clear()


  // {data.map(()=>{
  //   localStorage.setItem('obj', JSON.stringify(data))
  // })}


  localStorage.setItem('name','Nithya')
  localStorage.setItem('age','19')
  const name = localStorage.getItem('name')
  localStorage.removeItem('name')

  console.log(name);


  const user = {
    name : 'Nithin',
    age : 22,
    city : 'Mumbai'
  }

  console.log(user)

  localStorage.setItem('user',JSON.stringify(user))

  const copy = localStorage.getItem('user')

  console.log(JSON.parse(copy))
  


  return (
    <div>
      <h1>Local Storage</h1>
    </div>
  )
}

export default App
