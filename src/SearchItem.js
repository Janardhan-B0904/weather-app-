import React, { useEffect, useState } from 'react'

const SearchItem = () => {
    const [state ,setState]=useState(["USA","Uganda","UK","Uruguya","United", "unionarban"]);
    const [data , setData] = useState(["jana","vishnu", "sasi","sravani","ramakrishna" , "neelamma"])
    const[search,setSearch] = useState("")
    console.log(state);
const handlechange =(e)=>{
   
    setSearch(e.target.value)

}
useEffect(()=>{
    handlesearch();
},[handlechange])


const handlesearch =()=>{
    const filterarray =state.filter(item=>item.toLocaleLowerCase().includes(search.toLocaleLowerCase()));
    setState(filterarray)
}
const datasearch =()=>{
    const filetrdata = data.filter(item=>item.toLocaleLowerCase().includes(search.toLocaleLowerCase()));
    setData(filetrdata);

}
const deleteitem =(id)=>{
  const deletedata =[...data];
  deletedata.splice(id ,1   )
  setData(deletedata)
}

  return (
    <div>SearchItem
        <input type='text' value={search} onChange={handlechange}/> 
        {
            state.map((item)=>(
                <div>
                    <h2>{item}</h2>
                </div>
            ))
        }
        <hr/>
        <input type='text' value={search} onChange={(e)=>
            setSearch(e.target.value)} /><button onClick={datasearch}>search</button>
        {
            data.map((item,id)=>(
                <div key={id}>
                    <h3>{item}</h3>
                    <button onClick={()=>deleteitem(id)}>delete</button>
                </div>
            ))
        }
    </div>

  )
}

export default SearchItem