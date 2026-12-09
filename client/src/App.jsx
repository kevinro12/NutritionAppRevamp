import { useState, useEffect } from 'react'
import './App.css'
import Register from './Register'
import Login from './Login'


function App() {
  const [health, setHealth]=useState (null)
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



  return (
  <div>
    <h1>NutriSnap</h1>
    {error && <p>Error: {error}</p>}
    {health && <p>Status: {health.status}</p>}
    {!health && !error && <p>Loading...</p>}
    <Register/>
    <Login/>
  </div>
 
)
}

export default App
