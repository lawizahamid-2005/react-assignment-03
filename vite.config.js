import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => ({
  base: mode === 'vercel' ? '/' : '/react-assignment-03/',
  plugins: [react(), tailwindcss()],
}))