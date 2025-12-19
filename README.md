# Birthday Wishes Game Backend

A FastAPI backend for the Birthday Wishes catching game with MySQL database and Jinja2 templates.

## Features

- FastAPI backend with MySQL database
- Jinja2 templating
- REST API for scores and leaderboard
- Static file serving for CSS/JS

## Setup

1. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Set up MySQL database:**
   - Create a database named `birthday_game`
   - Update the DATABASE_URL in `database.py` or set environment variable:
     ```
     DATABASE_URL=mysql+pymysql://username:password@localhost/birthday_game
     ```

3. **Run the application:**
   ```bash
   python main.py
   ```

4. **Open your browser:**
   Navigate to `http://localhost:8000`

## API Endpoints

- `GET /` - Main game page
- `POST /api/scores` - Save a score
- `GET /api/scores` - Get leaderboard (top 10 scores)

## Database Schema

The `scores` table contains:
- `id` (Primary Key)
- `name` (Player name)
- `score` (Game score)
- `created_at` (Timestamp)
