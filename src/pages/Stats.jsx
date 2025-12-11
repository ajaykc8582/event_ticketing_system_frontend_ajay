import React, { useEffect, useState } from 'react'
import api from '../api/api';


const EVENT_ID = import.meta.env.VITE_EVENT_ID;

export default function Stats() {
   const [stats, setStats] = useState(null);
   const [error, setError] = useState(null);

   const fetchStats = async () => {
    try {
        const res = await api.get(`/stats/event/${EVENT_ID}`);
        setStats(res.data);
    } catch (error) {
        setError("Failed to fetch stats.");
    }
   }

   useEffect(() => {
    fetchStats();
   }, [])

    return (
        <div className='container'>
            <h2>Event Summary</h2>
            <div className='stats card'>
               <div><strong>Total Seats:</strong>{stats?.totalSeats || 0}</div>
               <div><strong>Booked:</strong>{stats?.booked || 0}</div>
               <div><strong>Held:</strong>{stats?.held || 0}</div>
               <div><strong>Available:</strong>{stats?.available || 0}</div>
               <div><strong>Revenue:</strong>{stats?.revenue || 0}</div>
            </div>
        </div>
    )
}