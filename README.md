# Commercial DB Frontend

Generated React (Vite) frontend for the `commercial-db-api` backend.

## Quick start

1. Copy or download this repo.
2. Create a `.env` file (or use `.env.example`) and set the backend URL:

```
VITE_API_BASE_URL=http://localhost:3000
```

3. Install dependencies and run:

```
npm install
npm run dev
```

4. Open http://localhost:5173 (or whatever Vite reports).

## Notes

- The frontend expects REST endpoints like `/products`, `/products/:id` etc. If your backend uses different paths or field names, update the files in `src/api` and the form fields in `src/pages`.
- If auth is required, add login and attach tokens in `src/api/client.js`.
