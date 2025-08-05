import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Form = () => {
    const navigate = useNavigate();
    const handleSubmit = (e)=>{
        e.preventDefault();
        console.log("Current User:",userName,password);
        setUserName("");
        setPassword('');
        navigate('/');
    }

    const [userName,setUserName] = useState("");
    const [password,setPassword] = useState("");

  return (
    <div>
        <form onSubmit={(e)=>handleSubmit(e)}>
            <label htmlFor="name">Name:</label>
            <input type="text" name="" id="input-name" value={userName} onChange={(e)=>setUserName(e.target.value)} />
            <label htmlFor="pass">Password:</label>
            <input type="password" name="" id="input-pass" value={password} onChange={(e)=>setPassword(e.target.value)} />
            <button type="submit">Submit</button>
        </form>
    </div>
  )
}

export default Form;