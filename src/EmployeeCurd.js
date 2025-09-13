//     import { Button } from "@material-ui/core";
// import axios from "axios";
//     import { useEffect, useState } from "react";

//     const EmployeeCurd = () => {
//     const [state, setState] = useState({
//         name: "",
//         role: "",
//     });
//     const [color,Setcolor]= useState(true)
//     const [serach,SetSearch]= useState("")
//     const [emp,SetEmp]= useState([]);
//     const { name, role } = state;
//     const handlechange = (e) => {
//         const { name, value } = e.target;
//         setState({ ...state, [name]: value });
//     };
//     const handleADD=()=>{
//         let cloneEmp=[...emp];
//         cloneEmp.push(state);
//         SetEmp(cloneEmp);
//     }
//     const handledelete =(id)=>{
//         let deleteemp =[...emp];
//         deleteemp.splice(id,1)
//         SetEmp(deleteemp);
//     }
//       const handleSearch =()=>{
//         const filterEmp = emp.filter((emp)=>{
//             return emp.name.toLowerCase().includes(serach.toLowerCase())});
//         SetEmp(filterEmp);
//       };
//       const selectvalue =[
//         {label:"madanapalli"},{label:"punganur"},{label:"bangalore"}]
//     // const handleSearch = () => {
//     //     const filterEmp = emp.filter((emp) => {
//     //     //   if (typeof emp.name !== "string") return false;
//     //       return emp.name.toLowerCase().includes(serach.toLowerCase());
//     //     });
//     //     SetEmp(filterEmp);
//     //   }
      
//     const handleColor =()=>{
// Setcolor(!color);

//     }
//    let textcolor = color ? "red" :"green";
//    let textcolor1 = color ? "green" :"red";
//    const [cmpcolor,setcmpcolor]= useState("")
//    const getcolorcmp =(color)=>{

// setcmpcolor(color);
//    }
//    const [value,setvalue]= useState("");
//    console.log(value);
//    const getweather = async(city)=>{
// const res = await axios.get(
//     `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIKEY}`
    
// );
// setState(res.data)
// useEffect(()=>{
//     getweather(value)
// },[])

//    }
//     return (
//         <>
//         <h1 style={{background:textcolor ,color:textcolor1}} onClick={handleColor}>Employee Curd app</h1>

//         <table>
//             <thead>
//             <tr>
//             <th>
//                 <td>
//                 <input
//                     type="text"
//                     value={name}
//                     name="name"
//                     onChange={handlechange}
//                 />
//                 </td>
//                 <td>
//                 <input
//                     type="text"
//                     value={role}
//                     name="role"
//                     onChange={handlechange}
//                 />
//                 </td>
//                 <td>
//                 <Button onClick={handleADD}>ADD</Button>
//                 </td>
//                 <td>
//                     <input type="text" value={serach} onChange={(e)=>SetSearch(e.target.value)} /><button onClick={handleSearch}>serach</button>
//                 </td>
//             </th>
//             </tr>
//             </thead>

//             <tbody>
//             <tr>
//                 <td>Employee</td>
//                 <td>Nmae</td>
//                 <td>role</td>
//             </tr>
//             {
//                 emp.map((emp,idx)=>(
//                     <tr key={idx}>
//                         <td>{emp.name}</td>
//                         <td>{emp.role}</td>
//                         <td><button onClick={()=>handledelete(idx)}>Delete</button></td>

//                     </tr>
//                 ))
//             }
//             </tbody>
//         </table>
//         <div style={{width:"400px",height:"400px",border:"1px solid " ,background:`${cmpcolor}`}}>
//             <ChildCmp getcolor={getcolorcmp} />
// div
//         </div>
//         <select value={value} onChange={(e)=>setvalue(e.target.value)} >
//             {selectvalue.map((item)=>(
//                 <option>{item.label}</option>
//             ))}
//         </select>
//         </>
//     );
//     };
//     export default EmployeeCurd;

//    export const ChildCmp =({getcolor})=>{

//         const [color,Setcolr]= useState("");
//         const handleCMP =(e)=>{
//             let newcolor =e.target.value
//             Setcolr(newcolor);
//             getcolor(newcolor)
//         }
//         return(
//             <input type="text" value={color} onChange={handleCMP}/>
//         )
//     }
import React, { useState } from 'react'

const EmployeeCurd = () => {
    const [state ,setState]= useState({
        name:"",
        role:""

    })
    const [data,SetData]= useState([])
    const {name,role}=state;
    const handlechange =(e)=>{
        const { name, value } = e.target;
             setState({ ...state, [name]: value });
             };
    const handleADD =()=>{
        const emp =[...data];
        emp.push(state)
        SetData(emp)
        console.log(state,"state") }
   
  return ( 
    <div>
        <table>
            <thead>
                <tr>
                    <td>
                        <input type='text' name='name' value={name} onChange={handlechange}/>
                    </td>
                    <td>
                        <input type='text' name='role' value={role} handlechange={handlechange}/>
                    </td>
                    <td>
                        <button onClick={handleADD} >ADD</button>
                    </td>
                </tr>
                <tr>
                
                </tr>
            </thead>
        </table>
    </div>
  )
}

export default EmployeeCurd