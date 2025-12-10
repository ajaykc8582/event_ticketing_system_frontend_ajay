import React, { useEffect, useState } from "react";
import api, {generateIdempotencyKey} from "../api/api";
import HoldSummary from "../components/HoldSummary";
import SeatGrid from "../components/SeatGrid";
import BookingResult from "../components/BookingResult";


export default function Home() {
    const [availableSeats, setAvailableSeats] = useState([]);
    const [selected, setSelected] = useState([]);
    const [hold, setHold] = useState(null);
    const [booking, setBooking] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchSeats = async () => {
        try {
            setError(null);
            const res = await api.get(`/events/${EVENT_ID}/seats`);
            setAvailableSeats(res.data.available || []);
        } catch (error) {
           setError("Failed to fetch available seats.");
        }
    }

    useEffect(() => {
        fetchSeats();

        const t = setInterval(fetchSeats, 10000);
        return () => clearInterval(t);
    }, []);


    const toggleSeat = (seat) =>{
        if(selected.includes(seat)){
            setSelected(selected.filter(s => s !== seat));
        } else{
            setSelected([...selected, seat]);
        }
    }

    const createHold = async () => {
        if(selected.length === 0) return setError("Select some seats first");
        setLoading(true);
        try {
            const res = await api.post("/holds",{
                eventId: EVENT_ID,
                userId: "user-1",  //when auth is added, this will come from there
                seatCodes: selected
            });

            setHold(res.data);
            setBooking(null);
            setError(null);
            setAvailableSeats((prev) => prev.filter(s => !selected.includes(s)));
            setSelected([]);
        } catch (error) {
            if(error.response && error.response.status === 409){
                setError("Some seats are already blocked or booked. Please refresh and try again.");
                await fetchSeats();
            } else{
                setError("Failed to create hold. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    }

    const confirmBooking = async (holdObj) => {
        setLoading(true);
        setError(null);
        try {
            const idempotencyKey = generateIdempotencyKey();
            const res = await api.post(`/holds/${holdObj._id}/confirm`, null, {
                headers: {
                    "Idempotency-Key": idempotencyKey
                }
            });
            setBooking(res.data);
            setHold(null);
            setError(null);
            await fetchSeats();
        } catch (error) {
             if(error.response && error.response.status === 400){
                setError("Hold expired before confirmation");
            } else{
                setError("Failed to confirm booking. ");
            }
        } finally {
            setLoading(false);
        }
    }
    
    
    return (
        <div className="container">
           <h1>Event Booking</h1>

           <section className="panel">
            <h2>Available Seats</h2>
            <SeatGrid seats={availableSeats} selected={selected} onSelect={toggleSeat} />
            <div style={{marginTop: 12}}>
                <button onClick={createHold} disabled={selected.length === 0 || loading}>
                    {loading ? 'Processing...' : `Hold ${selected.length} Seat(s)`}
                </button>
                <button onClick={fetchSeats} style={{marginLeft: 10}} disabled={loading}>
                    Refresh Seats
                </button>
            </div>
            {error && <p className="error-box">{error}</p>}
           </section>

           <section className="panel">
            <HoldSummary hold={hold} onConfirm={confirmBooking} onRefresh={fetchSeats} />
            <BookingResult booking={booking}  error={error} />
           </section>
        </div>
    )
}