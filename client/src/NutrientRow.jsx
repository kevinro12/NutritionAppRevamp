function NutrientRow({ label, value, limit }) {
    if (!label || value === undefined) {
        return null;
    }

    if(limit === undefined || limit === null) {
        return (
            <div className="card">
                <p>{label}: {value}</p>
                <small>No limit set for {label.toLowerCase()}</small>
            </div>
        );
    }

    // DECIMAL columns can come back from the API as strings, so convert first
    const consumed = Number(value) || 0;
    const budget = Number(limit) || 0;
    const remaining = Math.round(budget - consumed);
    const unit = label.toLowerCase();

    return (
        <div className="card">
            <p>
                {remaining >= 0
                    ? `${remaining} ${unit} left`
                    : `${Math.abs(remaining)} ${unit} over budget`}
            </p>
            <progress value={consumed} max={budget}></progress>
            <small> Budget: {budget} {unit}</small>
        </div>
    );
}
export default NutrientRow
