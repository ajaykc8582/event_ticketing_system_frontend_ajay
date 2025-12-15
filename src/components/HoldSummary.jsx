import React, { useEffect, useState } from "react";


export default function HoldSummary({hold, onConfirm, onRefresh}) {
    const [ttl, setTtl] = useState(null);

    useEffect(() => {
        if (!hold) return;

        const calc = () => {
            const now = Date.now();
            const expiry = new Date(hold.expiresAt).getTime();
            console.log("time", expiry);
            const diff = Math.max(0, Math.floor((expiry - now) / 1000));
            setTtl(diff);
        }

        calc();

        const t = setInterval(calc, 1000);
        return () => clearInterval(t);
    }, [hold]);

    if(!hold) return null;

    return (
        <div className="hold-summary">
            <h3>Hold Created</h3>
            <div>
                <strong>Seats: {hold.seatCodes.join(", ")}</strong>
            </div>
            <div>
                <strong>Expires in {ttl !== null ? `${ttl}s` : "_ _"}</strong>
            </div>

            <div className="hold-actions">
                <button onClick={() => onConfirm(hold)} disabled={ttl === 0}>
                    Confirm Booking
                </button>
                <button onClick={onRefresh} style={{marginLeft: 12}}>
                    Refresh Availability
                </button>
            </div>
        </div>
    )
}