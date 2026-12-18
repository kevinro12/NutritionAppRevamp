import { Navigate} from "react-router-dom";
import { useState,useEffect } from "react";
import { handleDelete } from "./api";
import AddFoodForm from "./AddFoodForm";
import NutrientRow from "./NutrientRow";
import SettingsForm from "./SettingsForm";
function Dashboard({user, onUserUpdate})
{

const [logs,setLogs]=useState([])
const [totals, setTotals]=useState(null)
const [loading, setLoading]=useState(true)
const [error, setError]=useState(null)
const [refresh, setRefresh]=useState(0)
const [date, setDate]=useState(new Date().toLocaleDateString('en-CA'))

useEffect(()=>{
    if(!user) return
    async function load()
    {
        try{
            const today=date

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
},[user,refresh, date])
if(!user){
    return <Navigate to="/login" />
}
const nutrients = [{
    label: 'Calories', field: 'calories'
}, {
    label: 'Protein', field: 'protein'
}, {
    label: 'Carbs', field: 'carbs'
}, {
    label: 'Fat', field: 'fat'
}, {
    label: 'Sugar', field: 'sugar'
}]

return(
    <div className="page-container">
<h2>Dashboard</h2>
<input type="date" value={date} onChange={(e)=>setDate(e.target.value)} />
<div className="rows">
{nutrients.map((nutrient) => (
    <NutrientRow
        key={nutrient.field}
        label={nutrient.label}
        value={totals?.[nutrient.field]}
        limit={user?.[`${nutrient.field}_limit`]}
    />
))}
</div>

<AddFoodForm user={user} date={date} onAddLog={()=>setRefresh((prev)=>prev+1)}/>
<SettingsForm user={user} onUpdateLimits={(limits)=>onUserUpdate({...user, ...limits})}/>
{loading && <p>Loading...</p>}
{error && <p className="error">{error}</p>}
{logs.length>0 ? (
    <div className="card">
        <h3>Logs</h3>
        <ul className="log-list">
            {logs.map((log) => (
                <li className="log-item" key={log.log_id}>({log.meal_type})-({log.food_name}) 
                <div className="macros">
                    <span>Calories: {log.calories}</span>
                    <span>Protein: {log.protein}</span>
                    <span>Carbs: {log.carbs}</span>
                    <span>Fat: {log.fat}</span>
                    <span>Sugar: {log.sugar}</span>
                </div>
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