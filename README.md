# URL Shortener - Katomaran Hackathon 2026

A full-stack URL Shortener application where users can create short links for long URLs and track basic analytics such as click count, creation date, and recent visits.

## Tech Stack
- Frontend: React.js
- Backend: Node.js + Express
- Database: MongoDB (Local)
- Authentication: JWT

## Setup Instructions

### Prerequisites
- Node.js v18+ installed
- MongoDB installed locally
- Ports 3000 and 5000 available

### Backend Setup
cd backend
npm install
node server.js

### Frontend Setup
cd frontend
npm install
npm start

## Features
- User signup and login with JWT authentication
- Shorten long URLs with unique short codes
- Custom alias for short URLs
- Click short URL to redirect to original URL
- Dashboard to view and manage all URLs
- Analytics with total click count and visit history
- QR code generation for each URL
- Expiry date for links
- Edit destination URL
- Charts for daily click trends
- Copy short URL to clipboard
- Delete URLs

## Assumptions
- MongoDB is installed and running locally on port 27017
- No external URL shortening service is used
- Passwords are hashed using bcryptjs
- JWT tokens expire in 7 days

## Architecture
- Frontend (React) runs on port 3000
- Backend (Express) runs on port 5000
- MongoDB runs on port 27017
- Short URLs follow the pattern: http://localhost:5000/r/:code

## Video Demo
[https://drive.google.com/file/d/1jRoLGjwhNwPmT-Ksj6o34YSDs9z4oJjR/view?usp=drive_link]

This project is a part of a hackathon run by https://katomaran.com
