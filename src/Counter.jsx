import React, { useEffect, useRef, useState } from 'react'
import { Button } from 'react-bootstrap'
Button
function Counter() {
  const[count,setCount]=useState(0)
  const[isRunning,setIsRunning]=useState(true)
  const intervalRef=useRef(null)
  function startCounter(){
    setIsRunning(true)
  }
  function pauseCounter(){
    clearInterval(intervalRef.current)
    setIsRunning(false)
  }
  function resetCounter(){
    clearInterval(intervalRef.current)
    setCount(0)
    setIsRunning(false)
  }
  // useEffect(()=>{
  //   setIsRunning(true)
  // },[])
  useEffect(()=>{
    
    if(isRunning){
      intervalRef.current=setInterval(()=>{
        setCount((prev)=>prev+1)
      },1000)
    }
    
    return ()=>clearInterval(intervalRef.current);
  },[isRunning]);
   return (
<div className='container border' style={{marginTop:"200px"}}>
  
    <div>
      <h1 className='fw-bold text-center'>{count}</h1>
      <div className='text-center m-3 p-6'>
        {!isRunning?(<Button variant="success" className='m-3' onClick={startCounter}>Resume</Button>
):(      <Button variant="warning" className='m-3 text-white' onClick={pauseCounter}>Pause</Button>
                )

        }
              <Button variant="danger" className='m-3'onClick={resetCounter}>Reset</Button>

       
      </div>
      

    </div>

</div>
  )
}

export default Counter
