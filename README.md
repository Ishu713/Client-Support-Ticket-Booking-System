# Client Support Ticket Booking System

A full-stack web application for managing client support tickets. Clients can submit tickets with optional image attachments, and support staff can view and manage all tickets.

## Tech Stack

- **Frontend:** React, Basic CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **File Upload:** Multer

## Project Structure

```
support-ticket-system/
├── backend/
│   ├── server.js
│   ├── models/
│   │   └── Ticket.js
│   ├── routes/
│   │   └── tickets.js
│   ├── middleware/
│   │   └── upload.js
│   ├── uploads/
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js
│   │   ├── index.js
│   │   ├── components/
│   │   │   ├── ClientForm.js
│   │   │   ├── ClientTickets.js
│   │   │   ├── StaffDashboard.js
│   │   │   └── TicketCard.js
│   │   └── styles/
│   │       └── App.css
│   └── package.json
└── README.md
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas connection string)
- npm or yarn

## MongoDB Setup

### Option 1: MongoDB Atlas (Cloud - Recommended for Quick Start)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free account
2. Create a new cluster (free tier is fine)
3. Create a database user (remember username and password)
4. Add your IP address to the whitelist (or use 0.0.0.0/0 for all IPs - development only)
5. Click "Connect" → "Connect your application"
6. Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)
7. Update your `.env` file:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/supporttickets
   PORT=5000
   ```
   Replace `username`, `password`, and `cluster` with your actual values

### Option 2: Local MongoDB Installation (Windows)

1. **Download MongoDB:**
   - Visit [MongoDB Download Center](https://www.mongodb.com/try/download/community)
   - Download MongoDB Community Server for Windows
   - Run the installer

2. **Install MongoDB:**
   - Choose "Complete" installation
   - Install MongoDB as a Windows Service (recommended)
   - Install MongoDB Compass (optional GUI tool)

3. **Start MongoDB Service:**
   - MongoDB should start automatically as a Windows service
   - To verify, open PowerShell as Administrator and run:
     ```powershell
     Get-Service MongoDB
     ```
   - If it's not running, start it:
     ```powershell
     Start-Service MongoDB
     ```

4. **Verify MongoDB is Running:**
   - Open a new terminal/PowerShell
   - Run: `mongosh` or `mongo` (depending on your MongoDB version)
   - If you see a MongoDB shell prompt, it's working!

5. **Your `.env` file should be:**
   ```
   MONGODB_URI=mongodb://localhost:27017/supporttickets
   PORT=5000
   ```

### Quick Test

To test if MongoDB is running, you can run this command in PowerShell:
```powershell
mongosh --eval "db.version()"
```

If MongoDB is running, you'll see the version number. If not, you'll get a connection error.

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory (optional, defaults are provided):
   ```
   MONGODB_URI=mongodb://localhost:27017/supporttickets
   PORT=5000
   ```

4. Make sure MongoDB is running on your system. If using MongoDB Atlas, update the `MONGODB_URI` in `.env` file.

5. Start the backend server:
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

   The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

   The frontend will run on `http://localhost:3000` and automatically open in your browser.

## API Endpoints

- `POST /api/tickets` - Create a new ticket (with optional image upload)
- `GET /api/tickets` - Get all tickets
- `PUT /api/tickets/:id` - Update ticket status

## Features

### Client View
- Create support tickets with title, description, client name, and optional image
- View all submitted tickets with their status
- Filter tickets by client name
- See confirmation message after ticket submission

### Staff Dashboard
- View all tickets in a dashboard
- See statistics (Total, Open, In Progress, Closed)
- Filter tickets by status
- Update ticket status using dropdown
- View attached images
- Auto-refresh every 5 seconds

## Database Model

**Ticket Schema:**
- ticketName (String, required)
- title (String, required)
- description (String, required)
- clientName (String, required)
- status (Enum: 'Open', 'In Progress', 'Closed', default: 'Open')
- image (String, optional - stores filename)
- createdAt (Date, auto-generated)

## Notes

- Image uploads are stored in `backend/uploads/` directory
- Maximum image file size: 5MB
- Only image files are allowed for upload
- The system does not include authentication (simplified for assessment)

## Troubleshooting

1. **MongoDB Connection Error:**
   - Ensure MongoDB is running locally, or
   - Update the `MONGODB_URI` in `.env` file with your MongoDB Atlas connection string

2. **Port Already in Use:**
   - Change the PORT in `.env` file or stop the process using the port

3. **Image Upload Fails:**
   - Ensure the `uploads` directory exists in the backend folder
   - Check file size (max 5MB)
   - Verify file is an image format

4. **CORS Errors:**
   - Ensure backend is running on port 5000
   - Check that frontend is making requests to `http://localhost:5000`

## Running Tests

### Backend Tests

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies (if not already done):
   ```bash
   npm install
   ```

3. Run tests:
   ```bash
   npm test
   ```

4. Run tests in watch mode:
   ```bash
   npm run test:watch
   ```

**Note:** Backend tests use a separate test database (`supporttickets_test`). Make sure MongoDB is running.

### Frontend Tests

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies (if not already done):
   ```bash
   npm install
   ```

3. Run tests:
   ```bash
   npm test
   ```

   This will run tests in watch mode. Press `a` to run all tests, or `q` to quit.

See `TEST_CASES.md` for detailed test case documentation.

