import { Navigate, useNavigate} from "react-router-dom";
import { useState,useEffect } from "react";
import { handleDelete } from "./api";
import AddFoodForm from "./addFoodForm";
function Dashboard({user})
{

const [logs,setLogs]=useState([])
const [totals, setTotals]=useState(null)
const [loading, setLoading]=useState(true)
const [error, setError]=useState(null)
const [refresh, setRefresh]=useState(0)
useEffect(()=>{
    if(!user) return
    async function load()
    {
        try{
            const today=new Date().toLocaleDateString('en-CA')

            const res=await fetch(`http://localhost:3000/api/logs?user_id=${user.id}&log_date=${today}`)
            if(!res.ok) throw new Error('Failed to fetch logs')
        
            const data=await res.json()
            setLogs(data)



            const resTotals=await fetch(`http://localhost:3000/api/logs/totals?user_id=${user.id}&log_date=${today}`)
            if(!resTotals.ok) throw new Error('Failed to fetch totals')
            const dataTotals=await resTotals.json()
            setTotals(dataTotals)

        }catch(err)
        {
            setError(err.message)
        }
        finally{
            setLoading(false)
        }
    }
load()
},[user,refresh])
if(!user){
    return <Navigate to="/login" />
}

return(
    <div>
<h2>Dashboard</h2>
<AddFoodForm user={user} onAddLog={()=>setRefresh((prev)=>prev+1)}/>
{loading && <p>Loading...</p>}
{error && <p>{error}</p>}
{totals && (
    <div>
        <h3>Totals</h3>
        <p>Total Calories: {totals.calories}</p>
        <p>Total Protein: {totals.protein}</p>
        <p>Total Carbs: {totals.carbs}</p>
        <p>Total Fat: {totals.fat}</p>
        <p>Total Sugar: {totals.sugar}</p>
    </div>
)}
{logs.length>0 ? (
    <div>
        <h3>Logs</h3>
        <ul>
            {logs.map((log) => (
                <li key={log.log_id}>({log.meal_type})-({log.food_name}) 
                    <p>Calories: {log.calories}</p>
                    <p>Protein: {log.protein}</p>
                    <p>Carbs: {log.carbs}</p>
                    <p>Fat: {log.fat}</p>
                    <p>Sugar: {log.sugar}</p>
                    <button onClick={async () => {
                        try {
                            await handleDelete(log.log_id)
                            setRefresh((prev) => prev + 1)
                        } catch (err) {
                            setError(err.message)
                        }
                    }}>
                        Delete
                    </button>
                </li>
            ))}
        </ul>
    </div>
) : (
    <p>No logs available.</p>
   
)}
 </div>)
}
export default Dashboard