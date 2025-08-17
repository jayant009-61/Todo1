import React, { useState } from 'react'
import Head from './Head'
import  Inpu  from './Inpu'
import List from './List'

 const App = () => {

  
  const[todo,setTodo]=useState([])
  
  function add(task,time){
    const a=[{task,time},...todo] 
    setTodo(a)
  }
  return (
    <>
    <div className="su1">
       <Head/>
    </div>
    <div className='su2' >
      <div className="su2a">
        <Inpu add={add}/>
        <List todo={todo}/>
      </div>
    </div>
    </>
  )
}
export default App;