import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ['.ngrok-free.app'], // Or specific ngrok domains: ['your-subdomain.ngrok-free.app']
  }
});
