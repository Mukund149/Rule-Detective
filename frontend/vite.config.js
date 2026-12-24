import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The backend's CORS and Clerk settings only allow http://localhost:5174.
export default defineConfig({
  plugins: [react()],
  server: { port: 5174, strictPort: true },
})
