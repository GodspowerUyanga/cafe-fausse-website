# Café Fausse Restaurant Website


Project Overview

Welcome to the Café Fausse Website, a full-stack web application designed for a luxurious fine-dining restaurant. This site offers an elegant user interface for exploring the menu, viewing a photo gallery, learning about the restaurant, highlighting awards and testimonials, signing up for a newsletter, and making table reservations. It fulfills the Quantic MSSE "Web Application & Interface Design" project requirements, featuring a responsive design with premium UX, a React-based frontend, a Flask backend, and PostgreSQL database integration for reservations and customer data.

The application is structured as a monorepo with separate frontend/ (React/Vite) and backend/ (Flask/Python) directories. It includes at least five pages: Home (index), Menu, Reservations, About Us, and Gallery. Additional features encompass form validation, backend storage for newsletter signups and reservations (with capacity checks assuming 30 tables), and AI-assisted development for enhanced efficiency.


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


Key Goals:



Provide a seamless, immersive experience reflecting 2025 fine-dining elegance.



Manage reservations by checking availability, assigning random tables (1-30), and storing in the database.



Offer newsletter signup with basic email validation and database storage.



Ensure responsiveness across mobile, tablet, and desktop devices.

This project was developed individually, with AI tools utilized solely for code arrangement and optimization.


Features


Hero Section & Home Page: Immersive full-viewport hero with overlay text, CTA buttons, and highlights.



Menu Page: Featured menu items with images, descriptions, and integrated pricing.



Gallery Page: Dynamic grid of photos with hover effects.



About Us Page: Restaurant story, owners' highlights, awards list, and testimonials.



Reservations Page: Form for selecting time slots, guests, name, email, phone; backend checks availability and assigns tables.



Newsletter Signup: Email form with validation; stores in DB.



Navigation & Footer: Sticky header with links; elegant footer with contact info.



Backend Integration: Flask API for reservations and signups; PostgreSQL DB with Customers and Reservations tables.



Responsive Design: Utilizes CSS Grid/Flexbox, clamp() for fluid layouts; tested on multiple devices.



Premium Styling: Luxe CSS with gradients, shadows, transitions (optimized via AI tools).


Tech Stack


Frontend: React.js (v18+), Vite (build tool), CSS (custom App.css with responsive media queries).

Backend: Flask (Python 3.12+), psycopg2 (for PostgreSQL).

Database: PostgreSQL (tables: Customers, Reservations).



Other Tools: npm for frontend deps, pip for backend; AI-assisted (Grok/xAI for code arrangement and optimization).



Deployment (Optional): Frontend deployable to Vercel/Netlify; Backend to Render/Heroku; DB to Supabase/Neon.

Prerequisites

Before starting, ensure you have:





Node.js (v18+) and npm (for frontend).



Python 3.12+ and pip (for backend).



PostgreSQL (v14+; install locally or use a cloud service like Supabase).



Git (for cloning).

Installation and Setup

1. Clone the Repository

Clone the private repo to your local machine:

git clone https://github.com/YOUR_USERNAME/cafe-fausse-website.git
cd cafe-fausse-website

Replace YOUR_USERNAME with your GitHub username. If it's private, authenticate with your Personal Access Token (PAT) when prompted.

2. Set Up the Frontend

The frontend is located in the frontend/ directory.





Navigate to frontend:

cd frontend



Install dependencies (regenerates node_modules/):

npm install



(Optional) Create a .env file for frontend (e.g., API URLs):

VITE_API_BASE_URL=http://localhost:5000/api

3. Set Up the Backend

The backend is located in the backend/ directory.




Navigate to backend:

cd ../backend  # From frontend, or directly cd backend from root


Create a virtual environment (recommended):

python -m venv .venv
. .venv/bin/activate  # On Windows: .venv\Scripts\activate

Install dependencies (assumes requirements.txt exists; if not, create with pip freeze > requirements.txt after installing):


pip install -r requirements.txt

Sample requirements.txt (add if missing):

Flask==3.0.3
psycopg2-binary==2.9.9
flask-cors==4.0.1  # For CORS if frontend calls backend



Set up environment variables (create .env in backend/):

DATABASE_URL=postgresql://user:password@localhost:5432/cafe_fausse_db
FLASK_APP=app.py
FLASK_ENV=development
SECRET_KEY=your-secret-key  # For Flask sessions/forms

4. Set Up the Database (PostgreSQL)





Install PostgreSQL locally (or use a cloud provider).



Create the database:

psql -U your_pg_user  # Enter PostgreSQL shell
CREATE DATABASE cafe_fausse_db;
\q



Create tables (run this SQL in psql or pgAdmin; or integrate into backend init):

-- Customers Table
CREATE TABLE Customers (
    CustomerID SERIAL PRIMARY KEY,
    CustomerName VARCHAR(255) NOT NULL,
    CustomerEmail VARCHAR(255) UNIQUE NOT NULL,
    PhoneNumber VARCHAR(50),
    NewsletterSignup BOOLEAN DEFAULT FALSE
);

-- Reservations Table
CREATE TABLE Reservations (
    ReservationID SERIAL PRIMARY KEY,
    CustomerID INTEGER REFERENCES Customers(CustomerID),
    TimeSlot TIMESTAMP NOT NULL,
    TableNumber INTEGER NOT NULL CHECK (TableNumber BETWEEN 1 AND 30)
);



Backend logic: On reservation, insert into Customers (if new), then Reservations (check if time slot has <30 bookings, assign random table 1-30).

Starting the Application

1. Start the Backend

From the root directory:

cd backend
. .venv/bin/activate  # Activate venv if not already
npm start  # Runs Flask app (ensure app.py has app.run() or use flask run)





The backend will run on http://localhost:5000. Test endpoints like /api/reservations (POST for booking).

2. Start the Frontend

In a separate terminal, from the root directory:

cd frontend
npm start





The frontend will run on http://localhost:5173 (Vite default if configured; adjust if using a different start script). Open in your browser.



The frontend communicates with the backend (e.g., via fetch/axios to http://localhost:5000/api for reservations/signup).

3. Explore the App





Open http://localhost:5173 in your browser.



Navigate through the pages, test the reservations form (submits to backend, checks DB), and try the newsletter signup (stores email in Customers with NewsletterSignup=TRUE).

4. Stop the Application





Press Ctrl+C in each terminal to stop the backend and frontend servers.

AI Tools Used





Grok (xAI): Utilized exclusively for code arrangement and optimization, enhancing App.css (responsive styles, gradients, hover effects) and component layout. Core logic, including Flask routes, PostgreSQL queries, and reservation capacity checks, was hand-coded.

Troubleshooting



CORS Errors: Ensure Flask has CORS enabled (from flask_cors import CORS; CORS(app)).


DB Connection Issues: Verify DATABASE_URL in .env; test with psql.



Missing Dependencies: Reinstall with npm install or pip install -r requirements.txt.



Large Files: If push fails, compress images in frontend/public/ or use Git LFS.



Quantic Grader Access: Add "quantic-grader" as a collaborator on GitHub (Settings > Collaborators).



License

© 2025 Godspower Uyanga. All rights reserved. For educational purposes only. 