import React, { useState } from 'react'

const LoginForm = () => {
  const [state, setState] = useState({
    firstname:"",
    lastname:""
  });
  const {firstname, lastname} = state;
  const handlechage =(e)=>{
    const {name,value} = e.target;

    // state[name]=value;
    setState({...state, [name]:value})
  }
  const submitform =(e)=>{
    e.preventDefault();
    console.log(state);

  }
  return (
    <div>
      <form onSubmit={submitform}>
      <input type="text" value={firstname} name="firstname"  onChange={handlechage}/>
       
        <input type="text" value={lastname} name="lastname"  onChange={handlechage}/>
        <input type='submit' value="submit" />
      </form>
    </div>
  )
}

export default LoginForm