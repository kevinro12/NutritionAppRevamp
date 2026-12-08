# NutritionAppRevamp

A web rebuild of NutriSnap, a food and calorie tracker that was originally a team-built Java Swing desktop app ([original repo](https://github.com/MauroMal/Nutri-Snap)).

**Status: in progress.** The backend API handles users and food logs. The React client is set up, but its screens are not built yet.

## Tech stack

- **Server:** Node.js, Express, MySQL (`mysql2`), `bcryptjs`
- **Client:** React, Vite

## Features so far

- User registration and login with hashed passwords
- Duplicate email handling
- Add, view, and delete food log entries by date
- Daily totals for calories, protein, carbs, fat, and sugar

## Getting started

You need Node.js and a running MySQL server.

### 1. Create the database

From the project root:

```bash
mysql -u root -p -e "source server/schema.sql"
```

### 2. Configure the server

Create `server/.env`:

```
DB_HOST=localhost
DB_USER=your_mysql_user
DB_PASSWORD=your_mysql_password
DB_NAME=food_tracker
PORT=3000
```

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

## API

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| POST | `/api/users` | Register (`firstname`, `lastname`, `email`, `password`) |
| POST | `/api/users/login` | Log in (`email`, `password`) |
| GET | `/api/users/:id` | Get a user |
| POST | `/api/logs` | Add a food log |
| GET | `/api/logs?user_id=&log_date=` | Get a day's logs |
| GET | `/api/logs/totals?user_id=&log_date=` | Get a day's totals |
| DELETE | `/api/logs/:log_id` | Delete a log |

A food log requires `user_id`, `food_name`, `meal_type` (`breakfast`, `lunch`, `dinner`, or `snack`), and `log_date` (`YYYY-MM-DD`). `calories`, `protein`, `carbs`, `fat`, and `sugar` are optional.

## Next steps

- Build the React screens
- Add token-based authentication to protect user and log routes
- Add food search with the USDA Food Database API
- Add tests
