import {useState} from "react";
import {setUserLimits} from "./api";

function SettingsForm({user, onUpdateLimits})
{
    const [form,setForm]=useState({
        calories_limit:user?.calories_limit || '',
        protein_limit:user?.protein_limit || '',
        carbs_limit:user?.carbs_limit || '',
        fat_limit:user?.fat_limit || '',
        sugar_limit:user?.sugar_limit || ''
    })


    const [error,setError]=useState(null)

    function handlechange(e)
    {
        setForm({...form, [e.target.name]:e.target.value})
    }


    async function handleSubmit(e)
    {
        e.preventDefault()
        setError(null)

        try{
            await setUserLimits(user.id, form)
            onUpdateLimits(form)
            setForm({...form, calories_limit:'', protein_limit:'', carbs_limit:'', fat_limit:'', sugar_limit:''})
        }catch(err)
        {
            setError(err.message)
        }
    }

    return(
        <form onSubmit={handleSubmit}>
            <h2> Settings</h2>
            <input type="number" name="calories_limit" placeholder="Calories Limit" value={form.calories_limit} onChange={handlechange} />
            <input type="number" name="protein_limit" placeholder="Protein Limit" value={form.protein_limit} onChange={handlechange} />
            <input type="number" name="carbs_limit" placeholder="Carbs Limit" value={form.carbs_limit} onChange={handlechange} />
            <input type="number" name="fat_limit" placeholder="Fat Limit" value={form.fat_limit} onChange={handlechange} />
            <input type="number" name="sugar_limit" placeholder="Sugar Limit" value={form.sugar_limit} onChange={handlechange} />
            {error && <p style={{color: 'red'}}>{error}</p>}
            <button type="submit">Update Limits</button>
        </form>
    )
}

export default SettingsForm