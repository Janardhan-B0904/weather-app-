import React, { useState } from 'react'
import "./ClickBox.css"

const ClickBox = () => {
    const [border,SetBorder] = useState([])
    const handleborder =()=>{
SetBorder([...border,"2px solid red"])
    }
  return (
    <div className='Box' style={{border:`${border}`}} onClick={handleborder}></div>
  )
}

export default ClickBox