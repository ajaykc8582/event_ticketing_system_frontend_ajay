import React from "react";



export default function SeatGrid({seats = [], selected = [], onSelect}) {
    return (
        <div className="seat-grid">
            {seats.map((seat) => {
                const isSelected = selected.includes(seat.id);
                return (
                    <button 
                      key={seat}
                      className={`seat ${isSelected ? 'selected' : ""}`}
                      onClick={() => onSelect(seat)}
                    >
                        {seat}
                    </button>
                );
            })}
        </div>
    );
}