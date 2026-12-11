import { useState, useEffect } from 'react'
import { Route,Routes, Link, Navigate} from 'react-router-dom'
import './App.css'
import Register from './Register'
import Login from './Login'
import Dashboard from './Dashboard'


function App() {
  const [health, setHealth]=useState (null)
  const [user, setUser]=useState(()=>
  {
    try{
    const saved=localStorage.getItem('user')
    return saved ? JSON.parse(saved) : null
    }catch(err)
    {
      setError(message)
      return null
    }
  })
  const [error, setError]=useState(null)

  useEffect(()=>{
    async function load() {
      
    try{
      const res= await fetch("http://localhost:3000/api/health")
      if (!res.ok) throw new Error("Request failed: "+ res.status)
        setHealth(await res.json())
    }catch (err)
    {
      setError(err.message)
    }
  }
  load()
  }, [])

  useEffect(()=>{
    if(user)
    {
    try{
  localStorage.setItem('user', JSON.stringify(user))
    }catch(err)
    {
      setError(err.message)
    }
  }else{
    try{
    localStorage.removeItem('user')
    }catch(err){
  setError(err.message)
    }
  }
  }, [user])



  return (
  <div>
    <h1>NutriSnap</h1>
    {error && <p>Error: {error}</p>}
    {health && <p>Status: {health.status}</p>}
    {!health && !error && <p>Loading...</p>}
  <nav>
    {user?(
      <>
      <span>
        Hi, {user.firstname}|{' '} </span>
        <button onClick={()=>setUser(null)}>Logout</button>
        </>
        ) : (
          <>
          <Link to ="/login">Login</Link>|<Link to="/register">Register</Link>
      </>
    )}
  </nav>

  <Routes>
    <Route path="/" element={<Navigate to={user ? '/dashboard' : '/login'}/>}/>
<Route path="/login" element={<Login onLogin={setUser} />} />
<Route path="/register" element={<Register />} />
<Route path="/dashboard" element={<Dashboard user={user}/>}/>
  </Routes>
  </div>
 
)
}

export default App
