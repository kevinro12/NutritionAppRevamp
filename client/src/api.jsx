const API_BASE_URL = 'http://localhost:3000/api';


export async function handleDelete(log_id) {
    const res = await fetch(`${API_BASE_URL}/logs/${log_id}`, {
        method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete log');
}

export async function handleAddLog(log) {
    const res = await fetch(`${API_BASE_URL}/logs`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(log),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to add log');
    return data;
}


export async function setUserLimits(user_id, limits) {
    const res = await fetch(`${API_BASE_URL}/users/${user_id}/limits`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(limits),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to set user limits');
    return data;
}