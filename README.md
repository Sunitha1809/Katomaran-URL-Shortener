## Setup Instructions

### Prerequisites

- Node.js v18 or later
- MongoDB installed and running locally
- Git installed
- Ports 3000 and 5000 available

### 1. Clone the Repository

```bash
git clone https://github.com/Sunitha1809/Katomaran-URL-Shortener.git
cd Katomaran-URL-Shortener
```

### 2. Start the Backend

Open a terminal and run:

```bash
cd backend
npm install
node server.js
```

The backend should run on port 5000, provided the application is configured to use that port.

### 3. Start the Frontend

Open a second terminal from the project root and run:

```bash
cd frontend
npm install
npm start
```

The frontend should be accessible at `http://localhost:3000`, provided the application is configured to use that port.

### 4. Start MongoDB

Ensure MongoDB is running locally on port 27017 and that the backend is configured with the correct MongoDB connection string.

### 5. Open the Application

Visit `http://localhost:3000` in your browser and register or log in to explore the application.
