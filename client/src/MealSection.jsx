import { X } from 'lucide-react'
import { getFoodIcon } from './foodIcon'
function MealSection({ title, icon: Icon, logs, onDelete }) {
    const totalCalories=logs.reduce((sum,log)=> sum + Number(log.calories), 0)
    return (
        <section className="card meal">
            <div className="meal-header">
                <h3 className="with-icon"><Icon className="meal-icon" size={22} />{title}</h3>
                <span className="meal-total">{Math.round(totalCalories)} kcal</span>
            </div>

            {logs.length === 0 ? (
                <p className="meal-empty">Nothing logged yet</p>
            ) : (
                <ul className="meal-list">
                    {logs.map((log) => (
                        <li key={log.log_id} className="meal-item">
                            <span className="food-icon">{getFoodIcon(log.food_name)}</span>
                            <div className="meal-info">
                                <span className="food-name">{log.food_name}</span>
                                <span className="food-macros">
                                    P {Number(log.protein)}g · C {Number(log.carbs)}g · F {Number(log.fat)}g
                                </span>
                            </div>
                            <span className="food-cal">{log.calories} kcal</span>
                            <button
                                type="button"
                                className="icon-btn"
                                aria-label={`Delete ${log.food_name}`}
                                onClick={() => onDelete(log.log_id)}
                            >
                                <X size={18} />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}
export default MealSection