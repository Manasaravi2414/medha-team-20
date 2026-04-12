# FarmAssist Prototype

A multilingual agriculture support platform for farmers, experts, and an AI assistant.

## Features

- Farmer login via mobile number + OTP placeholder
- Expert login and district tagging
- Farmer problem posting with crop, soil, area, description, and media fields
- Expert assignment based on district and filters
- AI assistant suggestion endpoint with basic rule-based responses
- Multilingual UI support (Hindi / Telugu / English)

## Structure

- `server/` — Express backend API
- `client/` — Vite + React frontend with Tailwind CSS

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   npm install --workspace=server
   npm install --workspace=client
   ```

2. Run the backend:

   ```bash
   npm run server
   ```

3. Run the frontend:

   ```bash
   npm run dev
   ```

4. Open the client at `http://localhost:5173` and the server at `http://localhost:4000`.
