import {useState,useEffect} from "react";
import {searchFood} from "./api";

function FoodSearch({onSelectFood, initialQuery=''})
{
    const [query,setQuery]=useState(initialQuery);
    const [results,setResults]=useState([]);
    const [loading,setLoading]=useState(false);
    const [error,setError]=useState(null);
    const [searched,setSearched]=useState(false);
function handleChange(e)
{
    setQuery(e.target.value);
}
    // Search right away when a photo supplied the food name
    useEffect(()=>{
        if(initialQuery) runSearch(initialQuery);
    },[initialQuery]);

    function handleSearch(e)
    {
        e.preventDefault();
        runSearch(query);
    }

    async function runSearch(text)
    {
        if(!text.trim()) return;
        setLoading(true);
        setError(null);
        try
        {
            const data=await searchFood(text);
            setResults(data);
            setSearched(true);
        }
        catch(error)
        {
            setError(error.message);
        }
        finally
        {
            setLoading(false);
        }
    }
    return (
    <div className="card">
        <h3>Search foods</h3>
        <form onSubmit={handleSearch}>
            <input
                value={query}
                onChange={handleChange}
                placeholder="e.g. banana"
            />
            <button type="submit" disabled={loading}>
                {loading ? 'Searching...' : 'Search'}
            </button>
        </form>

        {error && <p className="error">{error}</p>}
        {searched && !loading && results.length === 0 && <p>No results</p>}

        <ul className="log-list">
            {results.map(food => (
                <li key={food.fdcId} className="log-item">
                    <button type="button" onClick={() => onSelectFood(food)}>
                        {food.description} ({food.calories} kcal per 100 g)
                    </button>
                </li>
            ))}
        </ul>
    </div>
);
}


export default FoodSearch;
