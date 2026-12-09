import { useState } from "react";
function Register()
{
    const [form, setForm]= useState({
        firstname: '',
        lastname: '',
        email: '',
        password:''
    })

    const [error, setError]= useState(null)

    const [success, setSuccess]=useState(false)

    function handleChange(e)
    {
        setForm({...form,[e.target.name]: e.target.value })
    }


    async function handleSubmit(e)
    {
        e.preventDefault()
        setError(null)
        setSuccess(false)

        try{
            const res =await fetch('http://localhost:3000/api/users',
                {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify(form),
                })
        const data =await res.json()
        if(!res.ok) throw new Error(data.error)
            setSuccess(true)
            setForm({firstname: '', lastname: '', email: '', password: ''})
            
        } catch(err)
        {
            setError(err.message)
        }
    }

    return(
        <form onSubmit={handleSubmit}>
            <h2>Register</h2>
            <input name="firstname" placeholder= "First Name" value={form.firstname} onChange={handleChange} required />
             <input name="lastname" placeholder= "Last Name" value={form.lastname} onChange={handleChange} required />
              <input type="email" name="email" placeholder= "Email" value={form.email} onChange={handleChange} required />
              <input type="password" name="password" placeholder= "Password" value={form.password} onChange={handleChange} required />
              <button type="submit">Create Account</button>
              {error && <p>{error}</p>}
              {success && <p>Account Created!</p>}
        </form>
    )
}

export default Register