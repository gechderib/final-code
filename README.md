# 🧪 Vite React Event Dashboard

This is a starter template for a take-home assignment. It is intentionally incomplete to allow candidates to demonstrate decision-making and problem-solving skills.

## ⚙️ Setup Instructions


```bash
git clone [repo-url]
cd vite-react-event-dashboard
npm install
npm run dev        # Start frontend
npm run serve:api  # If you prefer to use json-server Start mock API (json-server on port 3001)
```

## 🐳 Docker Usage

To run both the frontend and mock API using Docker Compose:

```bash
docker compose up --build
```

This will start the frontend on port 5173 and the mock API on port 3001.

## 💡 Notes

- React Router is used but have issue - fix
- Tailwind is set up, but untested
- API endpoint `/api/orders` will 404 unless you run `json-server` or MSW
- All pages to be implemented
- Form validation, error states, filtering, stats panel: not implemented

## 🎯 Tasks

- [ ] Fix and complete routing
- [ ] TypeScript: Ensure strong type safety.
- [ ] Setup working API and error handling, you can use public API’s (https://dummyjson.com/) or setup custom json-server
- [ ] Setup tailwindcss for the project
- [ ] Add form and validation to create event
- [ ] Implement event details page
- [ ] Add filtering and persist the result on the URL, statistics, and loading states
- [ ] Write at least 2 meaningful tests

##

for form and validation use zod
for fetching and api request use react-query(tanstack)
for styling use tailwind css
use a custom hook
create db.json and add the required data, like to use a json-server
the code has to be modular and easy to understand 