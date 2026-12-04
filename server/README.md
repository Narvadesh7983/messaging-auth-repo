# Messaging App – Backend

## 1. Project Overview

The backend is developed using Node.js, Express.js, and MongoDB for a one-to-one messaging application.

It provides REST APIs for authentication, conversations, and messaging.

The backend supports:

- User login and authentication.
- Password hashing using bcrypt.
- JWT-based authorization.
- One-to-one conversations.
- Sending and retrieving messages.
- Storing messages in MongoDB.
- Tracking sent, received, and read timestamps.
- Restricting access to conversations based on user participation.

This is a non-live messaging application. WebSockets are not required.

## 2. Technology Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- dotenv
- cors

## 3. Project Folder Structure

```text
server/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   └── conversationController.js
├── middleware/
│   └── authMiddleware.js
├── models/
│   ├── User.js
│   ├── Conversation.js
│   └── Message.js
├── routes/
│   ├── authRoutes.js
│   └── conversationRoutes.js
├── .env
├── seed.js
├── seedConversation.js
├── server.js
├── package.json
└── README.md
```

## 4. Prerequisites

Install the following software:

- Node.js (LTS version recommended)
- npm
- MongoDB Community Server or MongoDB Atlas
- MongoDB Compass (optional, for database visualization)

**Note:** MongoDB Compass is a database management tool. The MongoDB server must also be running.

## 5. Installation

Open the terminal and navigate to the backend directory:

```bash
cd server
```

Install the required dependencies:

```bash
npm install
```

## 6. Environment Configuration

Create a `.env` file inside the `server` directory.

Add the following configuration:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/messaging_poc
JWT_SECRET=replace_this_with_a_long_random_secret
JWT_EXPIRES_IN=1h
CLIENT_URL=http://localhost:3000
```

### Environment Variables Explanation

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret key used for JWT signing |
| JWT_EXPIRES_IN | JWT token expiration time |
| CLIENT_URL | Frontend application URL |

**Important:**
- Keep `.env` inside the `server` directory.
- Do not upload `.env` to GitHub.
- Use a strong secret for JWT.
- If using MongoDB Atlas, replace the local MongoDB URI with your Atlas connection string.

## 7. Database Configuration

The application uses MongoDB as its database.

Default database name:

```text
messaging_poc
```

The application uses three main models:

### User Model

Stores user information such as:

- Name
- Email
- Password hash

Passwords are stored as bcrypt hashes.

### Conversation Model

Stores:

- Conversation participants
- Unique pair key
- Created and updated timestamps

### Message Model

Stores:

- Conversation reference
- Sender reference
- Message content
- Sent timestamp
- Received timestamp
- Read timestamp

## 8. Seed Demo Users

The application contains two demo users.

| User | Email |
|---|---|
| Narvadesh | narvadesh@example.com |
| Rishabh | rishabh@example.com |

Password for both users:

```text
demo1234
```

Run the user seed script:

```bash
npm run seed:users
```

This creates the two demo user accounts in MongoDB.

## 9. Seed One-to-One Conversation

After creating the demo users, create the conversation between them.

Run:

```bash
npm run seed:conversation
```

This creates or updates a one-to-one conversation between Narvadesh and Rishabh.

The script also generates a conversation ID.

**Important:** Run the user seed script before the conversation seed script.

## 10. Run the Backend Server

Start the backend development server:

```bash
npm run dev
```

If nodemon is not configured, use:

```bash
node server.js
```

The backend will run at:

```text
http://localhost:5000
```

A basic health-check endpoint may be available at:

```text
http://localhost:5000/
```

Expected terminal output:

```text
MongoDB connected successfully
Server running on http://localhost:5000
```

## 11. API Endpoints

### Authentication API

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | Authenticate user and generate JWT |

### Conversation API

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/conversations` | Retrieve logged-in user's conversations |

### Messaging API

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/conversations/:conversationId/messages` | Retrieve conversation messages |
| POST | `/api/conversations/:conversationId/messages` | Send a new message |
| PATCH | `/api/conversations/:conversationId/read` | Mark incoming messages as read |

All conversation and messaging endpoints require JWT authentication.

## 12. Send Message Request Example

Endpoint:

```text
POST /api/conversations/:conversationId/messages
```

Request body:

```json
{
  "content": "Hello! How are you?"
}
```

The backend:
1. Validates the JWT token.
2. Checks whether the user belongs to the conversation.
3. Validates the message content.
4. Saves the message in MongoDB.
5. Updates the conversation timestamp.
6. Returns the saved message.

## 13. Message Timestamp Management

The application tracks three important timestamps.

| Field | Description |
|---|---|
| sentAt | Time when the message was sent |
| receivedAt | Time when the application marks the message as received |
| readAt | Time when the recipient opens the conversation and the message is marked as read |

These timestamps are managed by the backend.

This proof of concept uses application-level delivery and read indicators, not real-time delivery.

## 14. Authentication and Security

The backend implements:

- Password hashing using bcrypt.
- JWT-based authentication.
- Protected API routes.
- User authorization.
- Conversation participant validation.
- Message ownership validation.

Users can access only conversations in which they are participants.

Never store plain-text passwords or expose JWT secrets.

## 15. Troubleshooting

### MongoDB connection error

Check:
- MongoDB service is running.
- `MONGO_URI` is configured correctly.
- `.env` is inside the server directory.
- dotenv is loaded before connecting to MongoDB.

### MONGO_URI is undefined

Make sure the `.env` file contains:

```env
MONGO_URI=mongodb://127.0.0.1:27017/messaging_poc
```

Restart the backend after changing environment variables.

### Demo users are not available

Run:

```bash
npm run seed:users
```

### Conversation is not available

Run:

```bash
npm run seed:conversation
```

Confirm both seed scripts and the backend use the same MongoDB database.

### Messages are not saved

Check:
- Backend terminal errors.
- Conversation ID in the request URL.
- JWT token.
- Request body contains a non-empty `content`.
- Logged-in user is a participant in the conversation.

## 16. Start Frontend and Backend Together

Run the backend in the first terminal:

```bash
cd server
npm run dev
```

Run the frontend in a second terminal:

```bash
cd client
npm start
```

Open the application in your browser:

```text
http://localhost:3000
```

## 17. Conclusion

The backend provides a secure REST API for the one-to-one messaging application. It handles authentication, conversation management, message storage, and read-status tracking using MongoDB.