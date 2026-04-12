# Fakturera SOW

Small invoicing mini app with login and pricelist.

## Stack

- Frontend: React 18.2 + Vite 5.4
- Backend: Node.js + Express 4
- Database: PostgreSQL
- Auth: JWT
- Styling: Vanilla CSS
- Language: JavaScript (ES2020)

## Setup

1. Create a PostgreSQL database
2. Copy `server/.env.example` to `server/.env` and fill in your db credentials
3. Install dependencies:

```
cd client && npm install
cd ../server && npm install
```

4. Run the seed script:
```
cd server && node seed.js
```

5. Start the server:
```
cd server && node index.js
```

6. Start the frontend:
```
cd client && npm run dev
```

## Test credentials

- Email: admin@test.com
- Password: admin123

## Features

- Login with JWT authentication
- Language switch (English / Swedish)
- Responsive design (mobile, tablet, desktop)
- Pricelist with inline editing
- Data persisted to PostgreSQL
