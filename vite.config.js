import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    // GitHub Pages base URL will be configured dynamically in a separate step or manually
    // For now, we assume root or a specific base if known. 
    // Ideally: base: '/<repo-name>/'
    base: './', // Use relative base for easier deployment if repo name is unknown/variable
})
