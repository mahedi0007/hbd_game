# Birthday Wishes Game Backend

A FastAPI backend for the Birthday Wishes catching game with MySQL database and Jinja2 templates.

## Features

- FastAPI backend with MySQL database
- Jinja2 templating
- REST API for scores and leaderboard
- Static file serving for CSS/JS
- Railway deployment ready

## Local Development Setup

1. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Set up MySQL database:**
   - Open MySQL Workbench and connect to your MySQL server
   - Create a new database named `birthday_game`:
     ```sql
     CREATE DATABASE birthday_game;
     ```
   - Update the DATABASE_URL in `database.py` or set environment variable:
     ```
     DATABASE_URL=mysql+pymysql://username:password@localhost/birthday_game
     ```
     Replace `username` and `password` with your MySQL credentials.

3. **Test the database connection (optional):**
   ```bash
   python test_db.py
   ```

4. **Run the application:**
   ```bash
   python main.py
   ```

5. **Open your browser:**
   Navigate to `http://localhost:8000`

## Railway Deployment

This project is configured for easy deployment on Railway:

1. **Connect to Railway:**
   - Push this code to a Git repository
   - Connect your repository to Railway

2. **Database Setup:**
   - Add a MySQL database service in Railway
   - Railway will automatically set the `DATABASE_URL` environment variable
   - The app automatically detects and converts Railway's MySQL URLs to use pymysql driver

3. **Deploy:**
   - Railway will automatically detect the Python app and deploy it
   - The `railway.json` file configures the build and deployment settings

4. **Environment Variables:**
   Railway automatically provides:
   - `DATABASE_URL` - PostgreSQL connection string
   - `PORT` - Port for the web server

## API Endpoints

- `GET /` - Main game page
- `POST /api/scores` - Save a score
- `GET /api/scores` - Get leaderboard (top 10 scores)

## API Endpoints

- `GET /` - Main game page
- `POST /api/scores` - Save a score (expects JSON: `{"name": "string", "score": number}`)
- `GET /api/scores` - Get leaderboard (returns top 10 scores)

## Database Schema

The `scores` table contains:
- `id` (Primary Key, AUTO_INCREMENT)
- `name` (VARCHAR(100), Player name)
- `score` (INT, Game score)
- `created_at` (DATETIME, Auto-generated)
