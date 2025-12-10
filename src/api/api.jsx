import axios from "axios";


const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/',
    timeout: 10000,
});



// helper to generate idempotency keys
export const generateIdempotencyKey = () => {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export default api;