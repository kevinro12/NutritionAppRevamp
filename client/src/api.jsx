const API_BASE_URL = 'http://localhost:3000/api';


export async function handleDelete(log_id) {
    return fetchHelper(`${API_BASE_URL}/logs/${log_id}`, {
        method: 'DELETE',
    });
}

export async function handleAddLog(log) {
    return fetchHelper(`${API_BASE_URL}/logs`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(log),
    });
}


export async function setUserLimits(user_id, limits) {
    return fetchHelper(`${API_BASE_URL}/users/${user_id}/limits`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(limits),
    });
}

export async function fetchTotals(date) {
    return fetchHelper(`${API_BASE_URL}/logs/totals?log_date=${date}`);
}

export async function fetchLogs(date) {
    return fetchHelper(`${API_BASE_URL}/logs?log_date=${date}`);
}
export async function fetchHelper(url, options = {}) {
    const saved=localStorage.getItem('user');
    const token = saved ? JSON.parse(saved).token : null;
    if (!token) { window.location.href = '/login'; throw new Error('No token found. Please log in.'); }
    const res = await fetch(url, {...options, headers: { ...options.headers, Authorization: `Bearer ${token}` }});
    if(res.status === 401 && token) {
        localStorage.removeItem('user');
        window.location.href = '/login';
        throw new Error('Session expired. Please log in again.');
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Request failed');
    return data;
}

export async function analyzeImage(dataUrl) {
    return fetchHelper(`${API_BASE_URL}/vision/analyze`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ dataUrl }),
    });
}

export async function searchFood(query) {
    return fetchHelper(`${API_BASE_URL}/food/search?query=${encodeURIComponent(query)}`);
}