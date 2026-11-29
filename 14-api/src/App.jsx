// import React from 'react'
import axios from 'axios'
import { useState } from 'react'


const App = () => {

  async function getData(){

    console.log('hello')

    const data = await fetch('https://jsonplaceholder.typicode.com/todos/10')

    const response = await data.json()
    console.log(response)

  }

  const [data, setData] = useState([])

  const getData2 = async ()=>{
    console.log('hello')
    
    const response = await axios.get('https://picsum.photos/v2/list')
    console.log(response.data)

    setData(response.data)
  }

  return (
    <div>
      <h1>Hello</h1>
      <button onClick={getData}>Fetch</button>

      <button onClick={getData2}>Axios</button>

      <div>
        {data.map((elem, idx)=>{
          return <h3>Hello , {elem.author} {idx} </h3>
        })}
      </div>
    </div>
  )
}

export default App
