SQL-Login-Logout
About
This project is a simple login and logout system using React.js (frontend), Node.js (backend), and SQLite (database). It demonstrates user registration, login, session-based authentication, and logout functionality.
Features
Register: Sign up with email and password.

Login: Authenticate using credentials.

Session: Stay logged in via cookies/sessions.

Logout: Securely log out and clear the session.

Password Security: Passwords are hashed using bcrypt.

Protection: Duplicate emails are not allowed during registration.

Setup & Run
1. Clone the Repo
git clone https://github.com/Abilashakuruva/SQL-Login-Logout.git
cd SQL-Login-Logout
2. Install Dependencies
cd backend
npm install
3. Start the Backend Server
   npm run dev
   (port: 4000)

5. Start the Frontend
cd frontend
npm install
npm run dev
(port: 5173)

6. Access the App
Open your browser at http://localhost:5173

Database Notes
User data (email and hashed password) is stored in SQLite database (users.db).

