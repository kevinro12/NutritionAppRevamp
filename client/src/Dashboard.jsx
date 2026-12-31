import { Navigate} from "react-router-dom";
import { useState,useEffect } from "react";
import { handleDelete, fetchLogs, fetchTotals } from "./api";
import { Menu, Plus } from "lucide-react";
import SettingsForm from "./SettingsForm";
import Ring from "./Ring";
import Modal from "./Modal";
import MealSection from "./MealSection";
import { MEALS } from "./meals";
import AddFoodModal from "./AddFoodModal";

function Dashboard({user, onUserUpdate})
{

const [logs,setLogs]=useState([])
const [totals, setTotals]=useState(null)
const [loading, setLoading]=useState(true)
const [error, setError]=useState(null)
const [refresh, setRefresh]=useState(0)
const [date, setDate]=useState(new Date().toLocaleDateString('en-CA'))

const [showSettings, setShowSettings]= useState(false)
const [showAddFood, setShowAddFood]= useState(false)

async function handleDeleteLog(log_id)
{
    try {
        await handleDelete(log_id)
        setRefresh((prev) => prev + 1)
    } catch (err) {
        setError(err.message)
    }
}

useEffect(()=>{
    if(!user) return
    async function load()
    {
        setError(null)
        try{
            setLogs(await fetchLogs(date))
            setTotals(await fetchTotals(date))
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
<div className="dash-header">
<h2>Dashboard</h2>

<div className="dash-actions">
    <input type="date" value={date} onChange={(e)=>setDate(e.target.value)} />
    <button type="button" className="btn-primary with-icon" onClick={()=>setShowAddFood(true)}><Plus size={18} /> Add food</button>
    <button type="button" className="icon-btn" aria-label="Settings" onClick={()=>setShowSettings(true)}><Menu size={22} /></button>
 </div>   


</div>
<div className="rings">
<Ring 
    half
    label="Calories"
    value={totals?.calories}
    limit={user?.calories_limit}
    unit="kcal"
    />
    <div className="macro-rings">
    {nutrients.filter((n)=>n.field!=='calories')
    .map((n)=>(<Ring
        key={n.field}
        label={n.label}
        value={totals?.[n.field]}
        limit={user?.[`${n.field}_limit`]}
        unit={n.field==='calories' ? 'kcal' : 'g'}
        />
    ))}
    </div>
</div>

{showSettings && (
     <Modal title="Daily limits" onClose={() => setShowSettings(false)}>
        <SettingsForm
            user={user}
            onUpdateLimits={(limits) => {
                onUserUpdate({ ...user, ...limits })
                setShowSettings(false)
            }}
        />
    </Modal>
)}
{showAddFood && (
    <AddFoodModal
        date={date}
        onClose={() => setShowAddFood(false)}
        onAdded={() => setRefresh((prev) => prev + 1)}
    />
)}
{loading && <p>Loading...</p>}
{error && <p className="error">{error}</p>}
<div className="meals">
    {MEALS.map((meal) => (
        <MealSection
            key={meal.key}
            title={meal.label}
            icon={meal.icon}
            logs={logs.filter((log) => log.meal_type === meal.key)}
            onDelete={handleDeleteLog}
        />
    ))}
</div>
 </div>)
}
export default Dashboard