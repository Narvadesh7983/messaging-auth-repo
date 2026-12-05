# Messaging App – Frontend

## 1. Project Overview

The frontend is developed using React and TypeScript for a one-to-one messaging application.

Users can:
- Log in using their email and password.
- View their conversations.
- Open a conversation and view message history.
- Send messages to another user.
- View sent, received, and read timestamps.
- Log out of the application.

The application communicates with the backend using REST APIs. WebSockets are not required because this is a non-live messaging application.

## 2. Technology Stack

- React
- TypeScript
- React Router DOM
- Axios
- Create React App
- CSS

## 3. Project Folder Structure

```text
client/
├── public/
├── src/
│   ├── app/
│   ├── components/
│   │   └── shared/
│   ├── features/
│   │   ├── auth/
│   │   └── messaging/
│   ├── pages/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── App.tsx
│   ├── App.css
│   └── index.tsx
├── .env
├── package.json
└── README.md
```

## 4. Prerequisites

Install the following software:

- Node.js (LTS version recommended)
- npm
- Backend server
- MongoDB running locally or through MongoDB Atlas

## 5. Installation

Open the terminal and navigate to the frontend directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

## 6. Environment Configuration

Create a `.env` file inside the `client` directory.

Add the following configuration:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

This URL connects the React frontend to the Express backend.

**Important:** Restart the React development server after changing environment variables.

## 7. Run the Frontend

Start the React application:

```bash
npm start
```

The application will run at:

```text
http://localhost:3000
```

Make sure the backend is running on port 5000.

## 8. Demo Login Credentials

The application contains two seeded demo users.

| User | Email |
|---|---|
| Narvadesh | narvadesh@example.com |
| Rishabh | rishabh@example.com |

**Password for both users:**

```text
demo1234
```

Log in using one account, send a message, then log out and log in using the other account to test the one-to-one conversation.

## 9. Main API Endpoints

The frontend communicates with the following backend endpoints:

| HTTP Method | API Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | User login |
| GET | `/api/conversations` | Retrieve user conversations |
| GET | `/api/conversations/:conversationId/messages` | Retrieve messages |
| POST | `/api/conversations/:conversationId/messages` | Send a message |
| PATCH | `/api/conversations/:conversationId/read` | Mark messages as read |

The frontend sends the JWT token with protected API requests.

## 10. Application Features

### Authentication
- Login using seeded user credentials.
- JWT-based authentication.
- Protected application routes.
- Logout functionality.

### Messaging
- Display one-to-one conversations.
- Retrieve previous messages.
- Send and store messages.
- Display message timestamps.
- Mark incoming messages as read.

### Navigation
- React Router for page navigation.
- Protected routes for authenticated users.
- Separate login and messaging pages.

## 11. Troubleshooting

### Backend connection error

Check that:
- The backend server is running.
- The API URL is correct.
- The `.env` file is inside the `client` directory.

### Login not working

Check that:
- MongoDB is running.
- Demo users have been seeded.
- The email and password are correct.

### Conversation ID is undefined

Check that:
- The conversation API returns a top-level `_id`.
- Conversation links use `conversation._id`.
- The route is `/conversations/:conversationId`.

### Messages are not displayed

Check:
- Browser Console.
- Browser Network tab.
- Backend terminal.
- Valid conversation ID.
- JWT authentication.

## 12. Production Build

To create a production build:

```bash
npm run build
```

The generated production files will be available in the `build/` directory.

## 13. Conclusion

The frontend provides a user-friendly interface for authentication and one-to-one messaging. It connects to the Express backend through REST APIs and displays messages stored in MongoDB.