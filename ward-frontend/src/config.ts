// App configuration
// When running locally with a backend at localhost:3000, the Vite proxy handles /api requests.
// For production, set these to your deployed backend URL.

export const CHAIN_ID = 11155111; // Sepolia

// Base URL for API calls. Local dev talks to the backend on port 3000. A build
// calls its own address unless VITE_API_BASE_URL says where the backend is.
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? 'http://localhost:3000' : '');
