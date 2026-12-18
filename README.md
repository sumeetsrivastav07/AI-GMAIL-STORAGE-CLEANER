# ClearMail — AI-Powered Gmail Storage Cleaner

An AI-assisted full-stack application that helps users analyze, categorize, and clean unwanted Gmail emails through a secure web dashboard.

ClearMail integrates the Gmail API with AI-powered email classification to help users understand their inbox, identify unwanted emails, and perform controlled cleanup operations.

---

## Project Status

**Status:** Active Development

**Current Milestone:** Dockerized Application + Dashboard + API Documentation

The application currently supports Google OAuth authentication, Gmail integration, AI-assisted email classification, email management, cleanup operations, protected emails, cleanup history, and a React dashboard.

The application has been containerized using Docker and can run locally through Docker Compose.

> Note: Local Docker execution has been verified. Public cloud deployment is not yet completed.

---

## Problem Statement

Managing a large Gmail inbox containing promotional emails, newsletters, social notifications, and other unwanted messages can become time-consuming.

Manually identifying and cleaning these emails is inconvenient, especially when users need to ensure that important messages are not accidentally removed.

ClearMail aims to simplify this process through:

- Automated email metadata processing.
- AI-assisted email categorization.
- User-controlled email cleanup.
- Protected emails and sender whitelisting.
- Cleanup history and recovery support.
- A centralized dashboard for monitoring email activity.

---

## Features

### 1. Google Authentication

- Google OAuth 2.0 integration.
- Secure authentication callback handling.
- JWT-based application authentication.
- One-time OAuth handoff mechanism.
- User-specific account management.

### 2. Gmail Integration

- Gmail API integration.
- Fetching recent Gmail messages.
- Retrieving email metadata.
- Storing processed email information in MongoDB.
- Synchronizing relevant Gmail labels with stored records.

### 3. AI-Assisted Email Classification

- Gemini API integration.
- Email classification using sender and subject information.
- Rule-based classification fallback.
- Classification categories:
  - Promotional
  - Newsletter
  - Important
  - Social
  - Other

### 4. Email Management

- Fetching stored emails.
- Filtering emails by category.
- Viewing email information through the dashboard.
- Protecting selected emails from cleanup operations.

### 5. Cleanup Operations

- Individual email archiving.
- Individual email deletion by moving messages to Gmail Trash.
- Bulk archive operations.
- Bulk delete operations.
- Explicit cleanup confirmation.
- Protection checks before cleanup.

### 6. Protection and Whitelist

- Protect individual emails.
- Add senders to a whitelist.
- Remove senders from the whitelist.
- Prevent protected emails and whitelisted senders from being processed by cleanup operations.

### 7. Cleanup History and Recovery

- Recording completed cleanup operations.
- Tracking archive and delete actions.
- Viewing recent cleanup history.
- Undoing supported cleanup operations.
- Restoring previously saved Gmail labels.

### 8. Dashboard

- React-based dashboard.
- Email statistics.
- Category breakdown.
- Cleanup statistics.
- Cleanup activity history.
- Email listing.
- Navigation between dashboard sections.
- Error handling and retry functionality.
- Responsive navigation.

### 9. Security

- Google OAuth 2.0.
- JWT authentication.
- HTTP security headers using Helmet.
- API rate limiting.
- Stricter rate limiting for authentication routes.
- User-specific database queries.
- One-time OAuth handoff codes.
- Environment-based configuration.

### 10. Docker Support

- Backend Dockerization.
- Multi-stage frontend Docker build.
- Nginx-based frontend serving.
- Reverse proxy for backend API requests.
- Docker Compose orchestration.

---

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML, CSS |
| Frontend Tooling | Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | Google OAuth 2.0, JWT |
| Email Integration | Gmail API, Google APIs |
| AI Integration | Google Gemini API |
| Security | Helmet, Express Rate Limit |
| Web Server | Nginx |
| Containerization | Docker, Docker Compose |
| Development Tools | Git, GitHub, Postman |

---

## System Architecture

```text
                  USER
                   |
                   v
          REACT FRONTEND
             (Vite)
                   |
                   | HTTP Requests
                   v
             NGINX SERVER
                   |
                   | /api Reverse Proxy
                   v
           EXPRESS BACKEND
                   |
       +-----------+-----------+
       |           |           |
       v           v           v
   MONGODB      GMAIL API   GEMINI API
       |           |           |
       v           v           v
  User Data    Email Data   AI Email
  Email Data   Operations   Classification
  Cleanup
  History
  Rules
  Whitelist
```

### Application Workflow

1. The user accesses the React dashboard.
2. Google OAuth authenticates the user's Google account.
3. The backend exchanges the OAuth handoff for an application JWT.
4. The frontend uses the JWT to access protected APIs.
5. The backend communicates with Gmail API to retrieve email information.
6. Email metadata is processed and classified using Gemini AI, with a rule-based fallback.
7. Processed email information is stored in MongoDB.
8. Users can review emails and initiate cleanup operations.
9. The backend checks protection rules before executing cleanup operations.
10. Cleanup actions are recorded in the database for history and supported recovery operations.

---

## Project Structure

```text
AI-GMAIL-STORAGE-CLEANER/
│
├── backend/
│   │
│   ├── config/
│   │   ├── db.js
│   │   └── googleOAuth.js
│   │
│   ├── constants/
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorHandler.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Email.js
│   │   ├── OAuthHandoff.js
│   │   ├── CleanupHistory.js
│   │   ├── ProtectedEmail.js
│   │   ├── Rule.js
│   │   └── Whitelist.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── gmailRoutes.js
│   │   ├── cleanupRoutes.js
│   │   ├── protectedEmailRoutes.js
│   │   ├── ruleRoutes.js
│   │   └── whitelistRoutes.js
│   │
│   ├── services/
│   │   ├── gmailService.js
│   │   ├── aiService.js
│   │   ├── emailClassifier.js
│   │   └── ruleEvaluationService.js
│   │
│   ├── utils/
│   │   ├── apiResponse.js
│   │   ├── emailParser.js
│   │   └── jwt.js
│   │
│   ├── Dockerfile
│   ├── .env.example
│   └── server.js
│
├── frontend/
│   │
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── CategoryBreakdown.jsx
│   │   │   ├── CleanupActivity.jsx
│   │   │   ├── EmailList.jsx
│   │   │   └── ThemeToggle.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── Dockerfile
│   ├── nginx.conf
│   └── vite.config.js
│
├── docker-compose.yml
├── README.md
└── .gitignore
```

*The structure above highlights the main application files and modules.*

---

# API Documentation

The backend exposes REST APIs through Express.js.

**Local Backend URL:**

```text
http://localhost:5000
```

## Authentication

Most application endpoints require a JWT access token.

Include the following header in authenticated requests:

```http
Authorization: Bearer <JWT_TOKEN>
```

## 1. Authentication APIs

**Base Path:** `/api/auth`

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| GET | `/google` | No | Initiates Google OAuth authentication |
| GET | `/google/callback` | Google OAuth callback | Handles Google's OAuth response |
| POST | `/exchange` | One-time handoff cookie | Exchanges the OAuth handoff for an application JWT |

The exchange endpoint returns the JWT and authenticated user information.

## 2. Gmail APIs

**Base Path:** `/api/gmail`

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| GET | `/profile` | Not currently enforced | Fetches Gmail profile information |
| GET | `/messages` | Required | Fetches and processes recent Gmail messages |
| GET | `/messages/:messageId` | Required | Fetches an individual Gmail message |
| GET | `/emails` | Required | Retrieves stored emails |
| GET | `/stats` | Required | Retrieves email category statistics |

**Optional category filtering:**

```http
GET /api/gmail/emails?category=promotional
```

## 3. Cleanup APIs

**Base Path:** `/api/cleanup`

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| POST | `/selection` | Required | Validates selected emails |
| POST | `/archive` | Required | Archives an individual email |
| POST | `/delete` | Required | Moves an individual email to Gmail Trash |
| POST | `/bulk` | Required | Performs bulk archive or delete operations |
| GET | `/history` | Required | Retrieves recent cleanup history |
| POST | `/undo/:historyId` | Required | Reverses a supported cleanup operation |
| GET | `/stats` | Required | Retrieves cleanup statistics |

**Archive request:**

```json
{
  "messageId": "GMAIL_MESSAGE_ID",
  "confirmed": true
}
```

**Delete request:**

```json
{
  "messageId": "GMAIL_MESSAGE_ID",
  "confirmed": true
}
```

**Bulk cleanup request:**

```json
{
  "messageIds": [
    "MESSAGE_ID_1",
    "MESSAGE_ID_2"
  ],
  "action": "archive",
  "confirmed": true
}
```

The `action` field accepts:

- `archive`
- `delete`

Protected emails and whitelisted senders are excluded from cleanup operations.

## 4. Protected Email APIs

**Base Path:** `/api/protected-emails`

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| GET | `/` | Required | Retrieves protected emails |
| POST | `/` | Required | Protects an email using its Gmail message ID |

**Request body:**

```json
{
  "messageId": "GMAIL_MESSAGE_ID"
}
```

## 5. Cleanup Rules APIs

**Base Path:** `/api/rules`

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| POST | `/` | Required | Creates a user-specific cleanup rule |

**Request body:**

```json
{
  "sender": "example@domain.com",
  "action": "ACTION_VALUE"
}
```

The accepted action values are determined by the application's rule evaluation logic.

## 6. Whitelist APIs

**Base Path:** `/api/whitelist`

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| POST | `/` | Required | Adds a sender to the whitelist |
| DELETE | `/:sender` | Required | Removes a sender from the whitelist |

**Add sender request:**

```json
{
  "sender": "example@domain.com"
}
```

## 7. Health Check

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| GET | `/api/health` | No | Checks whether the backend server is running |

---

# Installation and Setup

## Prerequisites

Install the following tools before running the project:

- Node.js
- npm
- Docker Desktop
- MongoDB Atlas account or a MongoDB instance
- Google Cloud project with Gmail API enabled
- Google OAuth credentials
- Gemini API key

## 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

Navigate into the project:

```bash
cd AI-GMAIL-STORAGE-CLEANER
```

## 2. Configure Environment Variables

Create a `.env` file inside the backend directory.

Use the following template:

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

GOOGLE_CLIENT_ID=your_google_client_id

GOOGLE_CLIENT_SECRET=your_google_client_secret

GOOGLE_REDIRECT_URI=http://localhost:5000/api/auth/google/callback

JWT_SECRET=your_strong_jwt_secret

GEMINI_API_KEY=your_gemini_api_key

FRONTEND_URL=http://localhost:5173
```

Replace the placeholder values with your own credentials.

**Important:**
- Never commit `.env` files.
- Never expose API keys, OAuth secrets, database credentials, or JWT secrets.
- Configure the Google OAuth redirect URI to match the application environment.
- Use the appropriate frontend origin for the environment in which the application runs.

---

# Running with Docker

Docker Compose is the recommended way to run the containerized application.

## Build and Start Containers

From the project root:

```bash
docker compose up --build -d
```

This builds and starts:

- ClearMail backend container.
- ClearMail frontend container.
- Nginx frontend server.

## Access the Application

Frontend:

```text
http://localhost
```

Backend:

```text
http://localhost:5000
```

Backend health check:

```text
http://localhost:5000/api/health
```

## View Running Containers

```bash
docker compose ps
```

## View Logs

All services:

```bash
docker compose logs -f
```

Backend only:

```bash
docker compose logs -f backend
```

Frontend only:

```bash
docker compose logs -f frontend
```

## Stop Containers

```bash
docker compose down
```

---

# Security Considerations

ClearMail incorporates multiple security mechanisms:

- Google OAuth 2.0 for Google account authentication.
- JWT-based authentication for protected application endpoints.
- One-time OAuth handoff codes.
- SHA-256 hashing of stored OAuth handoff codes.
- HttpOnly cookies for OAuth handoff handling.
- Helmet for HTTP security headers.
- Content Security Policy nonce configuration.
- Express rate limiting.
- Separate rate limits for authentication routes.
- User-specific database queries.
- Protection and whitelist checks before cleanup operations.
- Environment variables for sensitive configuration.

Security configuration should be reviewed again before public production deployment.

---

# Current Limitations and Future Improvements

The project is actively evolving. The following areas remain candidates for further development:

- Complete rule management APIs, including listing, updating, and deleting rules.
- User-facing Rules & Whitelist management interface.
- Improved Gmail profile endpoint with authenticated user resolution.
- Configurable cleanup preferences.
- More advanced email classification.
- Expanded test coverage.
- Production CORS and OAuth configuration.
- Cloud deployment.
- Production monitoring and logging.
- Final security and dependency audit.

---

# Development Philosophy

ClearMail is being developed with an emphasis on understanding real-world software engineering practices rather than simply building a working interface.

The project explores:

- REST API design.
- Authentication and authorization.
- Third-party API integration.
- Database modeling.
- AI service integration.
- Backend security.
- Error handling.
- Docker containerization.
- Frontend/backend communication.
- Application architecture.
- Deployment preparation.

---

## Author

**Sumeet Srivastav**

Master of Computer Applications (MCA)  
Odisha University of Technology and Research (OUTR)

GitHub: `<https://github.com/sumeetsrivastav07>`

---

*ClearMail — Making Gmail cleanup smarter, safer, and more manageable.*