# NutritionAppRevamp

A web rebuild of NutriSnap, a food and calorie tracker that was originally a team-built Java Swing desktop app ([original repo](https://github.com/MauroMal/Nutri-Snap)).

**Status: in progress.** The main flow works from start to finish: register, log in, log food, and track daily totals against your own limits. User and log routes are protected with JWT authentication.

## Tech stack

- **Server:** Node.js, Express, MySQL (`mysql2`), `bcryptjs`, `jsonwebtoken`, OpenAI API (`openai`)
- **Client:** React, React Router, Vite, Lucide icons

## Features so far

- User registration and login with hashed passwords
- JWT authentication: login returns a token that lasts 1 day, and protected routes only return the logged-in user's data
- Duplicate email handling
- Login that persists after a page refresh, with automatic logout when the token expires
- Dashboard with a date picker to view any day
- Add, view, and delete food log entries for the selected day
- Food search with the USDA FoodData Central database: pick a result, enter the grams, and the nutrition values are filled in for you
- Photo recognition: take a photo with your camera or choose an existing one, and the app fills in the food name and estimated grams, then searches the USDA database so you can pick a match
- Daily totals for calories, protein, carbs, fat, and sugar
- Personal daily limits, with progress rings showing how much is left or over budget
- Dark theme with an orchid accent color (to change it, edit `--accent` and `--accent-bg` in `client/src/index.css`, in both the light and dark mode blocks)

## Getting started

You need Node.js 22 or newer and a running MySQL server.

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

Then open `server/.env` and set `DB_USER` and `DB_PASSWORD` to your MySQL login. Set `JWT_SECRET` to a long random string. One way to make one:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

For food search, set `FDA_API_KEY` to a free USDA FoodData Central key. You can get one at https://fdc.nal.usda.gov/api-key-signup.

For photo recognition, set `OPENAI_API_KEY` to your OpenAI API key and `OPENAI_MODEL` to a model that accepts images, such as `gpt-4.1-mini`. These are optional: without them, the rest of the app still works and photo analysis returns 503. Each photo is sent to OpenAI and uses paid API credits.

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

Logging in returns the user and a `token`. Routes marked **Yes** need that token in an `Authorization: Bearer <token>` header, and return 401 if it is missing or expired. The server takes the user's id from the token, so log routes don't take a `user_id`. The `:id` routes return 403 if the id isn't the logged-in user's.

| Method | Endpoint | Token | Description |
| --- | --- | --- | --- |
| GET | `/api/health` | No | Health check |
| POST | `/api/users` | No | Register (`firstname`, `lastname`, `email`, `password`) |
| POST | `/api/users/login` | No | Log in (`email`, `password`) |
| GET | `/api/users/:id` | Yes | Get your user, including your limits |
| PUT | `/api/users/:id/limits` | Yes | Set your daily limits |
| POST | `/api/logs` | Yes | Add a food log |
| GET | `/api/logs?log_date=` | Yes | Get a day's logs |
| GET | `/api/logs/totals?log_date=` | Yes | Get a day's totals |
| DELETE | `/api/logs/:log_id` | Yes | Delete one of your logs |
| GET | `/api/food/search?query=` | Yes | Search USDA foods |
| POST | `/api/vision/analyze` | Yes | Identify the food in a photo (`dataUrl`) |

A food log requires `food_name`, `meal_type` (`breakfast`, `lunch`, `dinner`, or `snack`), and `log_date` (`YYYY-MM-DD`). `calories`, `protein`, `carbs`, `fat`, and `sugar` are optional.

Setting limits requires all five values, each 0 or more: `calories_limit`, `protein_limit`, `carbs_limit`, `fat_limit`, and `sugar_limit`.

Food search returns up to 10 Foundation and SR Legacy foods from USDA FoodData Central. Each result has `fdcId`, `description`, `calories`, `protein`, `carbs`, `fat`, and `sugar`. Nutrient values are **per 100 g**, and a nutrient the USDA doesn't list comes back as `0`. A missing or blank `query` returns 400, and a search with no matches returns an empty list.

Photo analysis takes `dataUrl`, a base64 JPEG, PNG, or WebP data URL such as `data:image/jpeg;base64,...`. It returns `food` and `estimated_grams`, for example `{ "food": "apple", "estimated_grams": 180 }`. The weight is a rough estimate. If the food isn't recognized, `food` is `"unknown"`. A missing or invalid `dataUrl` returns 400. Request bodies can be up to 5 MB, and the client shrinks photos before sending them.

## Next steps

- Polish the layout of the React screens
- Add tests
