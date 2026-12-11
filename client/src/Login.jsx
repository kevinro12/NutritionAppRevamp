import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
function Login({ onLogin })
{
    const navigate=useNavigate()
    const [form, setForm]=useState({
        email: '',
        password:''
    })


    const [error,setError]=useState(null)


    function handleChange(e)
    {
        setForm({...form, [e.target.name]: e.target.value})
    }



    async function handleSubmit(e)
    {
        e.preventDefault()
        setError(null)
        
     


        try{
            const res =await fetch('http://localhost:3000/api/users/login',
                {
                    method: 'Post',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify(form),
                })
                const data=await res.json()
                if(!res.ok) throw new Error(data.error)
                    onLogin(data)
                    navigate('/dashboard')
                    setForm({email: '', password: ''})
                   
            }catch(err)
            {
                setError(err.message)
            }
    }

    return(
        <form onSubmit={handleSubmit}>
            <h2>Login</h2>
            <input type="email" name="email" placeholder="Please Enter Email to Login" value={form.email} onChange={handleChange} required/>
            <input type="password" name="password" placeholder="Please Enter Password to Login" value={form.password} onChange={handleChange} required/>
            <button type="submit">Login</button>
            {error && <p>{error}</p>}
         
        </form>
    )
}

export default Login