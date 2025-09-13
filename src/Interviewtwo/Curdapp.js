import { useState } from "react"

export const Curdapp =()=>{
    const [state,SetState] =useState({
        move:"",
        Director:"",
        digit:"",
        search:""
    });
    const [totalSum ,setTotalsum]=useState(null)
    const [details,setDeatilas]=useState([]);
    const handleChange =(e)=>{
        const {name,value}=e.target;
        SetState({...state,[name]:value})
    }
    const onADD=()=>{
        let data =[...details];
        data.push(state)
        setDeatilas(data)
        setcolor(true)
    }
    const onRemove =(idx)=>{
        let data =[...details];
        data.splice(idx,1)
        setDeatilas(data); setcolor(false)
    }
    const ADDSum=()=>{
        let data =state.digit.split("").map((item)=>parseInt(item));
        const sum = data.reduce((a,b)=>a+b)
       setTotalsum(sum);
    }
    let [color,setcolor]=useState(false)
let changecolor =color?"green":"red";
const handlesearch =(e)=>{
    SetState({...state,search:e.target.value})
    const filetrdata =details.filter((item)=>(
        item.move.toLowerCase().includes(state.search.toLowerCase())
    ))
    setDeatilas(filetrdata)
 }
    return(<>
   
        <h1 style={{color:`${changecolor}`}}>Contach curd App</h1>
        <table>
            <tr>
                <td>
                    <input name="move" value={state.move} onChange={handleChange}/>
                </td>
                <td>
                    <input name="Director" value={state.Director}onChange={handleChange} />
                </td>
                <td>
                    <button onClick={onADD}>ADD</button>
                </td>
                <td>
                    <input name="" value={state.search} onChange={handlesearch}/>
                </td>
            </tr>
            {
                details.map((item,idx)=>(
                    <tr key={idx}>
                        <td>{item.move}</td>
                        <td>{item.Director}</td>
                        <td><button onClick={()=>onRemove(idx)}>onRemove</button></td>
                    </tr>
                ))
            }
            <hr/>
            <tr>
            <td>
                    <input  value={state.digit}onChange={(e)=>SetState({...state,digit:e.target.value})} />
                </td>
                <td>
                    <button onClick={ADDSum}>Sum:</button>{totalSum}
                </td>
               
            </tr>
        </table>
        <table>
        
        </table>
        </>
    )
}