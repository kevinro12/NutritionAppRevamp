function Ring({label, value,limit, unit='', half=false}) {

    const amount =Number(value) || 0;
    const max = Number(limit) || 0;
    const hasLimit = max > 0;
    const percentage = hasLimit ? Math.min(100, Math.max(0, (amount / max) * 100)) : 0;
    const over=hasLimit && amount > max;
    const Shape = half ? 'path' : 'circle';

    const shapeProps=half
    ?{d: 'M 10 60 A 50 50 0 0 1 110 60'}
    :{cx: 60, cy: 60, r: 50, transform: 'rotate(-90 60 60)'}


    return (
        <div className={`ring ${half ? 'half': 'full'}${over ? ' over': ''}`}>
            <svg viewBox={half ? '0 0 120 70' : '0 0 120 120'}>
                <Shape {...shapeProps} pathLength={100} className="ring-track"/>
                {percentage>0 &&(<Shape
                    {...shapeProps}
                    pathLength={100}
                    strokeDasharray="100"
                    strokeDashoffset={100 - percentage}
                    className="ring-fill"
                    />
                )}
            </svg>
             <div className="ring-text">
                <span className="ring-value">{Math.round(amount)}</span>
                <span className="ring-sub">
                    {hasLimit ? `of ${Math.round(max)} ${unit}` : unit}
                </span>
            </div>
            <div className="ring-label">{label}</div>
        </div>
    )
}

export default Ring;