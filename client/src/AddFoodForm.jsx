import { useState } from "react";
import { handleAddLog } from "./api";
import { useEffect } from "react";

function AddFoodForm({user, date,onAddLog, selectedFood})
{

    const [form, setForm]=useState({
        log_date: date,
        meal_type:'breakfast',
        food_name:'',
        calories:'',
        protein:'',
        carbs:'',
        fat:'',
        sugar:''
    })

const [grams, setGrams]=useState('100') 

const [error,setError]=useState(null)


    function handleChange(e)
    {
        setForm({...form, [e.target.name]: e.target.value})
    }

useEffect(()=>{
    if(!selectedFood) return
    // USDA values are per 100 g, so scale them to the grams entered
    const scale=(value)=>value*grams/100
    // Round to 1 decimal place: 2.345 -> 23.45 -> 23 -> 2.3
    const oneDecimal=(value)=>Math.round(scale(value)*10)/10
    setForm(f=>({...f,
        food_name:selectedFood.description,
        calories:Math.round(scale(selectedFood.calories)),
        protein:oneDecimal(selectedFood.protein),
        carbs:oneDecimal(selectedFood.carbs),
        fat:oneDecimal(selectedFood.fat),
        sugar:oneDecimal(selectedFood.sugar),
    }))
},[selectedFood, grams])
    async function handleSubmit(e)
    {
        e.preventDefault()
        setError(null)
        try{
            await handleAddLog({...form, log_date:date})
            onAddLog()
            setForm({ ...form, food_name:'', calories:'', protein:'', carbs:'', fat:'', sugar:''})
            setGrams('100')
            setSelectedFood(null)
        }catch(err)
        {
            setError(err.message)
        }


    }

    return(
        <form onSubmit={handleSubmit}>
            <h2>Add Food Log</h2>
            <select name="meal_type" value={form.meal_type} onChange={handleChange} required>
                <option value="breakfast">Breakfast</option>
                <option value="lunch">Lunch</option>
                <option value="dinner">Dinner</option>
                <option value="snack">Snack</option>
            </select>
            <input type="text" name="food_name" placeholder="Food Name" value={form.food_name} onChange={handleChange} required/>
            <input type="number" name="grams" placeholder="Grams" value={grams} onChange={(e)=>setGrams(e.target.value)} />
            <input type="number" name="calories" placeholder="Calories" value={form.calories} onChange={handleChange} required/>
            <input type="number" name="protein" placeholder="Protein (g)" value={form.protein} onChange={handleChange} required/>
            <input type="number" name="carbs" placeholder="Carbs (g)" value={form.carbs} onChange={handleChange} required/>
            <input type="number" name="fat" placeholder="Fat (g)" value={form.fat} onChange={handleChange} required/>
            <input type="number" name="sugar" placeholder="Sugar (g)" value={form.sugar} onChange={handleChange} required/>
            <button type="submit">Add Log</button>
            {error && <p className="error">{error}</p>}
        </form>
    )





}

export default AddFoodForm