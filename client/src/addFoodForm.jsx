import { useState } from "react";
import { handleAddLog } from "./api";

function AddFoodForm({user, onAddLog})
{

    const [form, setForm]=useState({
        log_date: new Date().toLocaleDateString('en-CA'),
        meal_type:'breakfast',
        food_name:'',
        calories:'',
        protein:'',
        carbs:'',
        fat:'',
        sugar:''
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
            await handleAddLog({...form, user_id:user.id})
            onAddLog()
            setForm({ ...form, food_name:'', calories:'', protein:'', carbs:'', fat:'', sugar:''})
        }catch(err)
        {
            setError(err.message)
        }


    }

    return(
        <form onSubmit={handleSubmit}>
            <h2>Add Food Log</h2>
            <input type="date" name="log_date" value={form.log_date} onChange={handleChange} required/>
            <select name="meal_type" value={form.meal_type} onChange={handleChange} required>
                <option value="breakfast">Breakfast</option>
                <option value="lunch">Lunch</option>
                <option value="dinner">Dinner</option>
                <option value="snack">Snack</option>
            </select>
            <input type="text" name="food_name" placeholder="Food Name" value={form.food_name} onChange={handleChange} required/>
            <input type="number" name="calories" placeholder="Calories" value={form.calories} onChange={handleChange} required/>
            <input type="number" name="protein" placeholder="Protein (g)" value={form.protein} onChange={handleChange} required/>
            <input type="number" name="carbs" placeholder="Carbs (g)" value={form.carbs} onChange={handleChange} required/>
            <input type="number" name="fat" placeholder="Fat (g)" value={form.fat} onChange={handleChange} required/>
            <input type="number" name="sugar" placeholder="Sugar (g)" value={form.sugar} onChange={handleChange} required/>
            <button type="submit">Add Log</button>
            {error && <p>{error}</p>}
        </form>
    )





}

export default AddFoodForm