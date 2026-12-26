import { useState } from "react";
import { handleAddLog, analyzeImage } from "./api";
import { useEffect } from "react";
import { resizeImage } from "./resizeImage";

function AddFoodForm({date,onAddLog, selectedFood, onPhotoFood})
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

const [analyzing,setAnalyzing]=useState(false)

    async function handlePhoto(e)
    {
        const input=e.target
        const file=input.files[0]
        if(!file) return
        setError(null)
        setAnalyzing(true)
        try{
            const result=await analyzeImage(await resizeImage(file))
            if(result.food.toLowerCase()==='unknown')
            {
                setError('Could not recognize the food. Try another photo or type it in.')
                return
            }
            // Clear old nutrients; they are filled in when a search result is picked
            setForm(f=>({...f, food_name:result.food, calories:'', protein:'', carbs:'', fat:'', sugar:''}))
            if(result.estimated_grams>0) setGrams(String(Math.round(result.estimated_grams)))
            onPhotoFood(result.food)
        }catch(err)
        {
            setError(err.message)
        }finally{
            setAnalyzing(false)
            // Lets the same photo be chosen again
            input.value=''
        }
    }

    function handleChange(e)
    {
        setForm({...form, [e.target.name]: e.target.value})
    }

useEffect(()=>{
    if(!selectedFood) return
    const scale=(value)=>value*grams/100
  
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
            
        }catch(err)
        {
            setError(err.message)
        }


    }

    return(
        <form onSubmit={handleSubmit}>
            <h2>Add Food Log</h2>
            <label htmlFor="food-photo">Fill in from a photo</label>
            <input id="food-photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={handlePhoto} disabled={analyzing}/>
            {analyzing && <p>Analyzing photo...</p>}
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
            <button type="submit" disabled={analyzing}>Add Log</button>
            {error && <p className="error">{error}</p>}
        </form>
    )





}

export default AddFoodForm