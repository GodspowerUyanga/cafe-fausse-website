# Café Fausse Restaurant Website

## Overview
This is a full-stack web application for Café Fausse, a fine-dining restaurant. It includes a React frontend with five pages, a Flask backend with API endpoints, and a PostgreSQL database for data persistence, meeting all project requirements.

## Project Structure
- docs/: Contains README.md and AI_summary.txt.
- backend/: Houses Flask application files.
- frontend/: Contains React application files.

## Prerequisites
- Node.js v18+[](https://nodejs.org)
- Python 3.10+[](https://python.org)
- PostgreSQL 15+[](https://postgresql.org/download) with superuser 'postgres'

## Database Setup (PostgreSQL)
1. Install and start PostgreSQL:
   - Windows: Install via installer, start via Services.
   - Mac: `brew install postgresql; brew services start postgresql`.
   - Linux: `sudo apt install postgresql; sudo service postgresql start`.
2. Create database and tables:
   - Open terminal, run: `psql -U postgres`
   - Execute: