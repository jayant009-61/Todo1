import React, { useState } from 'react'

const Inpu = ({add}) => {

        const[task,setTask]=useState("")
        const[time,setTime]=useState("")
  return (
    <div>
       <input type="text" placeholder='enter task' onChange={(e)=>setTask(e.target.value)}/>
       <input type="text" placeholder='enter time' onChange={(e)=>setTime(e.target.value)}/>
       <button onClick={()=>{add(task,time)}}>Add</button> 
    </div>
  )
}
export default Inpu;