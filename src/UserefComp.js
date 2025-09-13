import React, { useRef, useState } from 'react'

const UserefComp = () => {
    const [input,Setinput]= useState("");
    const [count,Setcount] = useState(0)
    const ref = useRef();
    const handleclick =()=>{
        Setinput("");
        ref.current=count
    };
    const handleinc =()=>{
  
  


    }
  return (
    <div>
        <input type='text' value={input} onChange={(e)=>Setinput(e.target.value)} ref={ref}/>
        <button onClick={handleclick}>submit</button>

<br>
<button onClick={handleclick}>INC</button>
previous count ={ref.current}
 {count}
</br>
    </div>
  )
}

export default UserefComp