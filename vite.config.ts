import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import vercel from './vercel.json'

// `vite preview` sendet dieselben Header wie Vercel, damit die CSP lokal geprüft werden kann.
// Nicht im Dev-Server: HMR braucht Inline-Skripte und WebSockets.
const headers = Object.fromEntries(vercel.headers[0].headers.map(h => [h.key, h.value]))

export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  preview: { headers },
})
