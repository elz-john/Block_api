# Blog API (CRUD + Comments + Authorization)

A REST API built with Node.js, Express, MongoDB, Mongoose and JWT.

## Features
- User registration and login
- Password hashing with bcrypt
- JWT authentication
- Create, read, update and delete blogs
- Only the blog owner can update or delete their blog
- Add and retrieve blog comments
- MVC folder structure
- Centralized error middleware
- Consistent JSON response format

## Requirements
- Node.js 18+
- MongoDB running locally or a MongoDB Atlas connection

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env`.
3. Set `MONGO_URI` and replace `JWT_SECRET` with a long random secret.
4. Start the app:
   ```bash
   npm run dev
   ```
   Or:
   ```bash
   npm start
   ```

Server: `http://localhost:5000`

## API endpoints

| Method | Endpoint | Auth required | Purpose |
|---|---|---:|---|
| POST | `/api/auth/register` | No | Register user |
| POST | `/api/auth/login` | No | Login and receive JWT |
| GET | `/api/blogs` | No | Get all blogs |
| GET | `/api/blogs/:id` | No | Get one blog |
| POST | `/api/blogs` | Yes | Create blog |
| PUT | `/api/blogs/:id` | Yes | Update own blog |
| DELETE | `/api/blogs/:id` | Yes | Delete own blog |
| POST | `/api/blogs/:id/comments` | Yes | Add comment |
| GET | `/api/blogs/:id/comments` | No | Get comments |

## Example request bodies

### Register
`POST /api/auth/register`
```json
{
  "name": "John",
  "email": "john@example.com",
  "password": "secret123"
}
```

### Login
`POST /api/auth/login`
```json
{
  "email": "john@example.com",
  "password": "secret123"
}
```

Copy the returned `data.token`. For protected endpoints, set the HTTP header:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

### Create blog
`POST /api/blogs`
```json
{
  "title": "Learning Node.js",
  "content": "Node.js is a JavaScript runtime."
}
```

### Update blog
`PUT /api/blogs/BLOG_ID`
```json
{
  "title": "Updated title"
}
```

### Add comment
`POST /api/blogs/BLOG_ID/comments`
```json
{
  "text": "Very useful post!"
}
```

## Response format
Success:
```json
{
  "success": true,
  "message": "Blog created successfully",
  "data": {}
}
```

Error:
```json
{
  "success": false,
  "message": "Blog not found",
  "data": null
}
```

## Notes
- `403 Forbidden` is returned when a logged-in user attempts to modify another user's blog.
- `401 Unauthorized` is returned for missing, invalid or expired JWTs.
- Public read endpoints do not require authentication.
- Do not commit `.env` or share your JWT secret.
