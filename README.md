# Blog API (Express + MongoDB + JWT)

A simple but production‑ready **Blog REST API** built with **Express.js**, **MongoDB (Mongoose)**, and **JWT authentication**.

This API supports:

* User authentication (register & login)
* Creating, updating, deleting blog posts (author‑only)
* Public access to published posts
* Draft visibility for authors only
* Pagination, filtering, and search

---

## 🚀 Tech Stack

* **Node.js**
* **Express.js**
* **MongoDB Atlas**
* **Mongoose**
* **JWT (JSON Web Token)**
* **bcryptjs**

---

## 📁 Project Structure

```
src/
│── controller/
│   ├── auth.controller.js
│   └── post.controller.js
│
│── middleware/
│   ├── auth.js
│   └── optionalAuth.js
│
│── models/
│   ├── user.model.js
│   └── post.model.js
│
│── routes/
│   ├── auth.router.js
│   └── post.router.js
│
│── utils/
│   └── generateToken.js
│
│── App.js
.env
```

---

## 🔐 Environment Variables

Create a `.env` file in the root of your project and add the following:

```env
PORT=3000
DB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/blog
JWT_SECRET=your_jwt_secret_key
```

### Environment Variables Explained

| Variable     | Description                       |
| ------------ | --------------------------------- |
| `PORT`       | Port where the server runs        |
| `DB_URI`     | MongoDB connection string         |
| `JWT_SECRET` | Secret key for signing JWT tokens |

---

## 📦 Installation

```bash
npm install
```

---

## ▶️ Running the App

### Development

```bash
node src/App.js
```

The server will start at:

```
http://localhost:3000
```

---

## 🔑 Authentication Endpoints

### Register

```
POST /api/auth/register
```

**Body:**

```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "username": "johndoe",
  "password": "password123"
}
```

---

### Login

```
POST /api/auth/login
```

**Body:**

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

Returns a **JWT token**.

Use it in requests as:

```
Authorization: Bearer <token>
```

---

## 📝 Post Endpoints

### Create Post (Auth required)

```
POST /api/posts
```

---

### Get Posts (Public)

```
GET /api/posts
```

#### Supported Query Params

* `page`
* `limit`
* `search` (title or content)
* `tag`
* `author`
* `status` (authenticated users only)

---

### Get Single Post (Published only)

```
GET /api/posts/:slug
```

---

### Update Post (Author only)

```
PUT /api/posts/:id
```

---

### Delete Post (Soft delete, Author only)

```
DELETE /api/posts/:id
```

---

## 🔒 Authorization Rules

* Any authenticated user can create posts
* Only the **post author** can update or delete a post
* Public users can only view **published** posts
* Draft posts are visible **only to their authors**

---

## ✅ Features Implemented

* JWT authentication
* Password hashing
* Role‑safe post ownership checks
* Soft delete support
* Pagination & filtering
* Clean, scalable architecture

---

## 📌 Notes

* Use `0.0.0.0/0` in MongoDB Atlas Network Access for development
* Always keep `JWT_SECRET` private

---

## 📄 License

MIT License
