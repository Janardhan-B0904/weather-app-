import React, { useMemo, useState } from "react";
import { useCallback } from "react";
import UseCallback from "./UseCallback";
const ArrayMethods = () => {
  const [Array, SetArray] = useState([1,3,4,2,4,5,64,2,3,1,23]);
  const [count,SetCount]= useState(0);
// const [Add,setAdd] = useState(0);
  const handlesum = useMemo(()=>{
    let total =0;
    console.log("usecallback")
    for(let i=0;i<Array.length;i++){
        total+=Array[i]
    }
    return SetArray(total);
  },[count]);
  const handlecount =useCallback(()=>{
    SetCount(count+1);
    console.log("buttonclick",count)
  },[count])
  console.log(Array);

  return (
    <div>
      <h1> ArrayMethods </h1>
      <button onClick={handlesum}>Sum</button>
      <h2>{Array}</h2>
      <h1>checkCallback and memo</h1>
      <UseCallback handleclick={handlecount} />
      {count}
    </div>
  );
};
export default ArrayMethods;
