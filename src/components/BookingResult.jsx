import React from "react";


export default function BookingResult({booking, error}) {
     if(!booking && !error) return null;

     if(error) {
         return (
             <div className="card error">
                 <h3>Booking Failed</h3>
                 <div>
                     <strong>{error}</strong>
                 </div>
             </div>
         );
     }

     return (
        <div className="card success">
            <h3>Booking Confirmed</h3>
            <div><strong>Booking ID: {booking._id}</strong></div>
            <div><strong>Seats: {booking.seatCodes.join(", ")}</strong></div>
            <div><strong>Total: ${booking.total}</strong></div>
        </div>
     )
}