# NutritionAppRevamp

A web rebuild of NutriSnap, a food and calorie tracker that was originally a team-built Java Swing desktop app ([original repo](https://github.com/MauroMal/Nutri-Snap)).

**Status: in progress.** The main flow works from start to finish: register, log in, log food, and track daily totals against your own limits. The API does not have token-based authentication yet, so it is for local use only.

## Tech stack

- **Server:** Node.js, Express, MySQL (`mysql2`), `bcryptjs`
- **Client:** React, React Router, Vite

## Features so far

- User registration and login with hashed passwords
- Duplicate email handling
- Login that persists after a page refresh
- Dashboard with a date picker to view any day
- Add, view, and delete food log entries for the selected day
- Daily totals for calories, protein, carbs, fat, and sugar
- Personal daily limits, with progress bars showing how much is left or over budget

## Getting started

You need Node.js and a running MySQL server.

### 1. Create the database

From the project root:

```bash
mysql -u root -p -e "source server/schema.sql"
```

### 2. Configure the server

From the project root, copy the example file:

```bash
cp server/.env.example server/.env
```

Then open `server/.env` and set `DB_USER` and `DB_PASSWORD` to your MySQL login.

### 3. Run the server

```bash
cd server
npm install
npm run dev
```

### 4. Run the client

In a second terminal:

```bash
cd client
npm install
npm run dev
```

Open the URL that Vite prints. The client expects the API at `http://localhost:3000`, so keep `PORT=3000`.

## API

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| POST | `/api/users` | Register (`firstname`, `lastname`, `email`, `password`) |
| POST | `/api/users/login` | Log in (`email`, `password`) |
| GET | `/api/users/:id` | Get a user |
| PUT | `/api/users/:id/limits` | Set a user's daily limits |
| POST | `/api/logs` | Add a food log |
| GET | `/api/logs?user_id=&log_date=` | Get a day's logs |
| GET | `/api/logs/totals?user_id=&log_date=` | Get a day's totals |
| DELETE | `/api/logs/:log_id` | Delete a log |

A food log requires `user_id`, `food_name`, `meal_type` (`breakfast`, `lunch`, `dinner`, or `snack`), and `log_date` (`YYYY-MM-DD`). `calories`, `protein`, `carbs`, `fat`, and `sugar` are optional.

Setting limits requires all five values, each 0 or more: `calories_limit`, `protein_limit`, `carbs_limit`, `fat_limit`, and `sugar_limit`.

## Next steps

- Style the React screens
- Add token-based authentication to protect user and log routes
- Add food search with the USDA Food Database API
- Add tests
