const API_BASE_URL = 'http://localhost:3000/api';


export async function handleDelete(log_id) {
    try {
        const res = await fetch(`${API_BASE_URL}/logs/${log_id}`, {
            method: 'DELETE',
        });
        if (!res.ok) throw new Error('Failed to delete log');
        setRefresh((prev) => prev + 1);
    } catch (err) {
        setError(err.message);
    }
}

export async function handleAddLog(user_id, log_date, meal_type, food_name, calories, protein, carbs, fat, sugar) {
    try {
        const res = await fetch(`${API_BASE_URL}/logs`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                user_id,
                log_date,
                meal_type,
                food_name,
                calories,
                protein,
                carbs,
                fat,
                sugar
            }),
        });
        if (!res.ok) throw new Error('Failed to add log');
        setRefresh((prev) => prev + 1);
    } catch (err) {
        setError(err.message);
    }
}