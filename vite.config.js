import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  plugins: [react()],
  define: { __YEAR__: JSON.stringify(new Date().getFullYear()) },
})
