import { useRef, useState } from "react";
import { Camera, ImageUp } from "lucide-react";
import Modal from "./Modal";
import { searchFood, handleAddLog, analyzeImage } from "./api";
import { resizeImage } from "./resizeImage";
import { MEALS } from "./meals";
import CameraCapture from "./CameraCapture";

const DEFAULT_GRAMS = '100'

const NUTRIENT_FIELDS = [
    { key: 'calories', label: 'Calories' },
    { key: 'protein', label: 'Protein (g)' },
    { key: 'carbs', label: 'Carbs (g)' },
    { key: 'fat', label: 'Fat (g)' },
    { key: 'sugar', label: 'Sugar (g)' },
]

const EMPTY_MANUAL = { food_name: '', calories: '', protein: '', carbs: '', fat: '', sugar: '' }

function AddFoodModal({date, onClose, onAdded})
{
    // Which screen is showing: 'search', 'preview' or 'manual'
    const [view, setView] = useState('search')
    const [query, setQuery] = useState('')
    const [results, setResults] = useState([])
    const [searching, setSearching] = useState(false)
    const [searched, setSearched] = useState(false)
    const [analyzing, setAnalyzing] = useState(false)
    const [selected, setSelected] = useState(null)
    const [grams, setGrams] = useState(DEFAULT_GRAMS)
    const [manual, setManual] = useState(EMPTY_MANUAL)
    const [meal, setMeal] = useState(MEALS[0].key)
    const [adding, setAdding] = useState(false)
    const [error, setError] = useState(null)

    const [showCamera, setShowCamera] = useState(false)
    // Food name recognized from the last photo
    const [guess, setGuess] = useState('')
    const fileInputRef = useRef(null)

    const busy = searching || analyzing

    async function runSearch(text)
    {
        setSearching(true)
        setSearched(false)
        setResults([])
        setError(null)
        try {
            setResults(await searchFood(text))
            setSearched(true)
        } catch (err) {
            setError(err.message)
        } finally {
            setSearching(false)
        }
    }

    function handleSearch(e)
    {
        e.preventDefault()
        const text = query.trim()
        if (!text) return
        // Drop the previous photo's weight estimate
        setGrams(DEFAULT_GRAMS)
        setGuess('')
        runSearch(text)
    }

    // Recognizes the food in a photo (uploaded or from the camera), then searches for it
    async function analyzePhoto(file)
    {
        setError(null)
        setGuess('')
        setResults([])
        setSearched(false)
        setAnalyzing(true)
        try {
            const result = await analyzeImage(await resizeImage(file))
            if (result.food.toLowerCase() === 'unknown') {
                setError('Could not recognize the food. Try another photo or type it in.')
                return
            }
            setQuery(result.food)
            setGuess(result.food)
            setGrams(result.estimated_grams > 0 ? String(Math.round(result.estimated_grams)) : DEFAULT_GRAMS)
            await runSearch(result.food)
        } catch (err) {
            setError(err.message)
        } finally {
            setAnalyzing(false)
        }
    }

    function handleFileChange(e)
    {
        const file = e.target.files[0]
        // Lets the same photo be chosen again
        e.target.value = ''
        if (file) analyzePhoto(file)
    }

    function handleCapture(blob)
    {
        setShowCamera(false)
        analyzePhoto(blob)
    }

    function showView(next)
    {
        setError(null)
        setView(next)
    }

    function openManual()
    {
        setManual((prev) => ({ ...prev, food_name: prev.food_name || query.trim() }))
        showView('manual')
    }

    const amount = Number(grams)
    const validAmount = amount > 0
    const scale = (per100) => (validAmount ? (Number(per100) * amount) / 100 : 0)
    const oneDecimal = (per100) => Math.round(scale(per100) * 10) / 10
    const preview = selected && {
        calories: Math.round(scale(selected.calories)),
        protein: oneDecimal(selected.protein),
        carbs: oneDecimal(selected.carbs),
        fat: oneDecimal(selected.fat),
        sugar: oneDecimal(selected.sugar),
    }

    async function addFood(food)
    {
        setAdding(true)
        setError(null)
        try {
            await handleAddLog({ log_date: date, meal_type: meal, ...food })
            onAdded()
            onClose()
        } catch (err) {
            setError(err.message)
            setAdding(false)
        }
    }

    function handleManualSubmit(e)
    {
        e.preventDefault()
        addFood(manual)
    }

    const mealChips = (
        <div className="chips">
            {MEALS.map((m) => (
                <button
                    key={m.key}
                    type="button"
                    className={`chip with-icon ${meal === m.key ? 'active' : ''}`}
                    aria-pressed={meal === m.key}
                    onClick={() => setMeal(m.key)}
                >
                    <m.icon size={16} /> {m.label}
                </button>
            ))}
        </div>
    )

    return (
        <Modal title="Add food" onClose={onClose}>
            {view === 'search' && showCamera && (
                <CameraCapture onCapture={handleCapture} onCancel={() => setShowCamera(false)} />
            )}

            {view === 'search' && !showCamera && (
                <>
                    <form className="search-bar" onSubmit={handleSearch}>
                        <input
                            autoFocus
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search foods, e.g. banana"
                            aria-label="Search foods"
                        />
                        <button type="submit" className="btn-primary" disabled={busy}>
                            {searching ? '...' : 'Search'}
                        </button>
                    </form>

                    <div className="photo-actions">
                        <button
                            type="button"
                            className="btn-secondary with-icon"
                            disabled={busy}
                            onClick={() => { setError(null); setShowCamera(true) }}
                        >
                            <Camera size={18} /> Take photo
                        </button>
                        <button
                            type="button"
                            className="btn-secondary with-icon"
                            disabled={busy}
                            onClick={() => fileInputRef.current.click()}
                        >
                            <ImageUp size={18} /> Upload photo
                        </button>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            hidden
                            onChange={handleFileChange}
                        />
                    </div>
                    {analyzing && !searching && <p className="meal-empty">Analyzing photo...</p>}

                    {error && <p className="error">{error}</p>}
                    {searched && !searching && results.length === 0 && (
                        <p className="meal-empty">No results</p>
                    )}

                    {guess && results.length > 0 && (
                        <p className="hint">Looks like <strong>{guess}</strong>. Pick the closest match:</p>
                    )}

                    <ul className="result-list">
                        {results.map((food) => (
                            <li key={food.fdcId}>
                                <button
                                    type="button"
                                    className="result-item"
                                    onClick={() => { setSelected(food); showView('preview') }}
                                >
                                    <span className="result-name">{food.description}</span>
                                    <span className="result-cal">{Math.round(food.calories)} kcal / 100 g</span>
                                </button>
                            </li>
                        ))}
                    </ul>

                    <button type="button" className="link-btn" disabled={busy} onClick={openManual}>
                        Enter it manually
                    </button>
                </>
            )}

            {view === 'preview' && (
                <div className="food-preview">
                    <h4 className="preview-name">{selected.description}</h4>

                    <label className="field">
                        Amount (grams)
                        <input
                            type="number"
                            min="1"
                            value={grams}
                            onChange={(e) => setGrams(e.target.value)}
                        />
                    </label>

                    <div className="preview-cal"><span>{preview.calories}</span>kcal</div>
                    <div className="preview-macros">
                        <div><strong>{preview.protein}g</strong><span>Protein</span></div>
                        <div><strong>{preview.carbs}g</strong><span>Carbs</span></div>
                        <div><strong>{preview.fat}g</strong><span>Fat</span></div>
                        <div><strong>{preview.sugar}g</strong><span>Sugar</span></div>
                    </div>

                    {mealChips}

                    {error && <p className="error">{error}</p>}

                    <div className="modal-actions">
                        <button type="button" disabled={adding} onClick={() => showView('search')}>Back</button>
                        <button
                            type="button"
                            className="btn-primary"
                            disabled={!validAmount || adding}
                            onClick={() => addFood({ food_name: selected.description, ...preview })}
                        >
                            {adding ? 'Adding...' : 'Add food'}
                        </button>
                    </div>
                </div>
            )}

            {view === 'manual' && (
                <form className="manual-form" onSubmit={handleManualSubmit}>
                    <label className="field">
                        Food name
                        <input
                            autoFocus
                            required
                            value={manual.food_name}
                            onChange={(e) => setManual({ ...manual, food_name: e.target.value })}
                        />
                    </label>

                    <div className="manual-grid">
                        {NUTRIENT_FIELDS.map((n) => (
                            <label key={n.key} className="field">
                                {n.label}
                                <input
                                    type="number"
                                    min="0"
                                    step="any"
                                    required
                                    value={manual[n.key]}
                                    onChange={(e) => setManual({ ...manual, [n.key]: e.target.value })}
                                />
                            </label>
                        ))}
                    </div>

                    {mealChips}

                    {error && <p className="error">{error}</p>}

                    <div className="modal-actions">
                        <button type="button" disabled={adding} onClick={() => showView('search')}>Back</button>
                        <button type="submit" className="btn-primary" disabled={adding}>
                            {adding ? 'Adding...' : 'Add food'}
                        </button>
                    </div>
                </form>
            )}
        </Modal>
    )
}

export default AddFoodModal
