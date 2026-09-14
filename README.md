# MiniNAS – Database-Integrated File Management System

MiniNAS is a lightweight NAS-style file management system built using Node.js, Express.js, Multer, and SQLite.

The system provides REST APIs for uploading files and managing their metadata. Actual files are stored on the local filesystem, while SQLite stores structured metadata such as filename, path, file size, and upload timestamp.

---

## Features

- File upload using REST API
- Multipart file handling using Multer
- Local filesystem-based file storage
- SQLite-based metadata management
- List all uploaded file metadata
- Retrieve metadata for a specific file
- Automatic upload timestamps
- RESTful API design
- Health-check endpoint

---

## Architecture

```text
                 Client
                   |
                   | HTTP / REST API
                   v
          +-------------------+
          | Node.js + Express |
          +-------------------+
                   |
             +-----+-----+
             |           |
             v           v
          Multer      SQLite
             |        Database
             v           |
         uploads/        |
             |           |
             +-----+-----+
                   |
              File Metadata
```

---

## Storage Design

MiniNAS separates file storage from metadata storage:

- **Filesystem** – stores the actual uploaded files.
- **SQLite** – stores metadata about those files.

This avoids storing large binary files directly inside the database while still allowing structured querying and tracking.

---

## Tech Stack

| Technology | Purpose                        |
| ---------- | ------------------------------ |
| Node.js    | Runtime environment            |
| Express.js | Web server and REST API        |
| JavaScript | Application logic               |
| Multer     | Multipart file upload handling |
| SQLite     | File metadata storage          |
| REST API   | Client-server communication    |

---

## Project Structure

```text
server/
├── app.js
├── package.json
├── package-lock.json
├── README.md
│
├── database/
│   └── db.js
│
├── middleware/
│   └── uploadMiddleware.js
│
├── routes/
│   └── fileRoutes.js
│
└── uploads/
    └── uploaded files
```

---

## Database Schema

The `files` table stores metadata for uploaded files.

```text
files
├── id          INTEGER PRIMARY KEY AUTOINCREMENT
├── filename    TEXT NOT NULL
├── path        TEXT NOT NULL
├── size        INTEGER NOT NULL
└── uploaded_at DATETIME DEFAULT CURRENT_TIMESTAMP
```

Example record:

```json
{
  "id": 1,
  "filename": "IMG_5133.jpg",
  "path": "uploads/1789359468781.jpg",
  "size": 3599046,
  "uploaded_at": "2026-09-14 04:17:48"
}
```

---

## API Endpoints

### 1. API Status

`GET /`

Returns the basic API status.

### 2. Health Check

`GET /health`

Used to verify that the server is running.

### 3. Upload File

`POST /api/files/upload`

Uploads a file and stores its metadata in SQLite.

The request uses `multipart/form-data` with the field:

- `file`

Example response:

```json
{
  "success": true,
  "message": "File uploaded successfully",
  "file": {
    "id": 1,
    "filename": "IMG_5133.jpg",
    "path": "uploads/1789359468781.jpg",
    "size": 3599046
  }
}
```

### 4. List Files

`GET /api/files`

Returns metadata for all uploaded files.

Example:

```json
{
  "success": true,
  "count": 1,
  "files": [
    {
      "id": 1,
      "filename": "IMG_5133.jpg",
      "path": "uploads/1789359468781.jpg",
      "size": 3599046,
      "uploaded_at": "2026-09-14 04:17:48"
    }
  ]
}
```

### 5. Get File Metadata

`GET /api/files/:id`

Returns metadata for a specific file.

Example:

```
GET /api/files/1
```

If the file does not exist, the API returns:

```
404 Not Found
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/sadique786/MiniNas.git
cd MiniNas/server
```

Install dependencies:

```bash
npm install
```

---

## Running the Server

Start the development server:

```bash
npm run dev
```

The server runs on:

```
http://localhost:3001
```

You can verify it using:

- `http://localhost:3001`
- `http://localhost:3001/health`

---

## Uploading a File

Using Postman:

1. Select **POST**.
2. Enter: `http://localhost:3001/api/files/upload`
3. Select **Body → form-data**.
4. Add a field named `file`.
5. Change its type from **Text** to **File**.
6. Select the file and send the request.

The file will be stored in the `uploads/` directory and its metadata will be inserted into SQLite.

---

## Design Decisions

**Why SQLite?**

MiniNAS is a lightweight, locally deployed application. SQLite provides persistent relational storage without requiring a separate database server.

**Why store files on the filesystem?**

The actual files can be significantly larger than their metadata. Filesystem storage is simple and efficient for this project, while SQLite provides structured querying and tracking of the associated metadata.

**Why Multer?**

HTTP file uploads typically use `multipart/form-data`. Multer is middleware for handling these multipart requests in Express applications and provides access to the uploaded file information.

---

## Current Scope

MiniNAS currently focuses on the core file-management workflow:

```text
Upload File
     ↓
Store File
     ↓
Save Metadata
     ↓
Query Metadata
     ↓
Retrieve File Information
```

Authentication, authorization, cloud storage, and advanced file management are outside the current scope.

---

## Future Improvements

Possible extensions include:

- User authentication and authorization
- File download API
- File deletion
- File update/rename operations
- File type validation
- File size limits
- PostgreSQL for larger deployments
- Object storage such as Amazon S3
- Role-based access control
- Web-based frontend
- Docker deployment
- Logging and monitoring

---

## Learning Outcomes

Through this project, I worked with:

- Node.js and Express.js REST APIs
- Middleware architecture
- Multipart file uploads
- Filesystem-based storage
- Relational database design
- SQLite integration
- SQL queries
- API request/response handling
- Error handling
- Git and GitHub-based project management