# 🐾 Pet Adoption / Rescue System — Backend API

> **Course:** Programming on Modern Platforms 2  
> **Tech Stack:** Node.js · Express.js · MongoDB · JWT · bcrypt

---

## 📁 Project Structure

```
pet-adoption-api/
├── config/
│   └── db.js                  # MongoDB connection setup
├── controllers/
│   ├── authController.js      # Register & login logic
│   ├── petController.js       # CRUD operations for pets
│   └── favoriteController.js  # Favorites logic
├── middleware/
│   └── auth.js                # JWT authentication middleware
├── models/
│   ├── User.js                # User schema
│   ├── Pet.js                 # Pet schema
│   └── Favorite.js            # Favorites schema
├── routes/
│   ├── auth.js                # /api/auth routes
│   ├── pets.js                # /api/pets routes
│   └── favorites.js           # /api/favorites routes
├── .env.example               # Environment variable template
├── .gitignore
├── package.json
├── server.js                  # Entry point
└── README.md
```

---

## ⚙️ Installation & Setup

### 1. Prerequisites

Make sure you have these installed:
- [Node.js](https://nodejs.org/) (v18 or newer)
- [MongoDB](https://www.mongodb.com/try/download/community) (local) OR a free [MongoDB Atlas](https://www.mongodb.com/atlas) account

### 2. Install Dependencies

```bash
# Navigate into the project folder
cd pet-adoption-api

# Install all packages listed in package.json
npm install
```

### 3. Set Up Environment Variables

```bash
# Copy the example file to create your real .env
cp .env.example .env
```

Then open `.env` and fill in your values:

```env
MONGO_URI=mongodb://localhost:27017/pet_adoption
JWT_SECRET=pick_any_long_random_string_here
JWT_EXPIRES_IN=7d
PORT=5000
```

> 💡 **MongoDB Atlas**: If using cloud MongoDB, replace MONGO_URI with your Atlas connection string.

### 4. Run the Server

```bash
# Development mode (auto-restarts on file changes)
npm run dev

# Production mode
npm start
```

You should see:
```
✅ Server running on http://localhost:5000
✅ MongoDB Connected: localhost
```

---

## 🛣️ API Routes Reference

### Authentication — `/api/auth`

| Method | Endpoint             | Auth Required | Description         |
|--------|----------------------|---------------|---------------------|
| POST   | `/api/auth/register` | ❌ No         | Create a new account |
| POST   | `/api/auth/login`    | ❌ No         | Log in, get a token  |

### Pets — `/api/pets`

| Method | Endpoint               | Auth Required | Description                  |
|--------|------------------------|---------------|------------------------------|
| GET    | `/api/pets`            | ❌ No         | List all pets (with filters) |
| GET    | `/api/pets/:id`        | ❌ No         | Get one pet by ID            |
| POST   | `/api/pets`            | ✅ Yes        | Add a new pet                |
| PUT    | `/api/pets/:id`        | ✅ Yes        | Update your pet              |
| DELETE | `/api/pets/:id`        | ✅ Yes        | Delete your pet              |
| PATCH  | `/api/pets/:id/adopt`  | ✅ Yes        | Mark your pet as adopted     |

### Favorites — `/api/favorites`

| Method | Endpoint                  | Auth Required | Description              |
|--------|---------------------------|---------------|--------------------------|
| POST   | `/api/favorites/:petId`   | ✅ Yes        | Toggle favorite (add/remove) |
| GET    | `/api/favorites`          | ✅ Yes        | Get my favorited pets    |

---

## 📬 Example API Requests (Postman)

### 🔐 Authentication

#### Register
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "secret123"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Registration successful!",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "6744abc123...",
    "username": "john_doe",
    "email": "john@example.com"
  }
}
```

---

#### Login
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "secret123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful!",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

> 💡 **Copy the token!** You'll need it in the Authorization header for protected routes.

---

### 🐾 Pets

#### Get All Pets (public)
```
GET http://localhost:5000/api/pets
```

#### Get Pets with Filters
```
GET http://localhost:5000/api/pets?type=dog&adopted=false
```

#### Get One Pet
```
GET http://localhost:5000/api/pets/6744abc123def456
```

---

#### Add a Pet (protected)
```
POST http://localhost:5000/api/pets
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "name": "Buddy",
  "type": "dog",
  "age": 2,
  "description": "A friendly golden retriever who loves to play fetch.",
  "imageUrl": "https://example.com/buddy.jpg"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Pet added successfully!",
  "data": {
    "_id": "6744abc...",
    "name": "Buddy",
    "type": "dog",
    "age": 2,
    "description": "A friendly golden retriever...",
    "imageUrl": "https://example.com/buddy.jpg",
    "adopted": false,
    "owner": "6744abc123...",
    "createdAt": "2024-11-20T12:00:00.000Z"
  }
}
```

---

#### Update a Pet (owner only)
```
PUT http://localhost:5000/api/pets/6744abc123def456
Content-Type: application/json
Authorization: Bearer <your_token>

{
  "name": "Buddy Jr.",
  "age": 3,
  "description": "Updated description!"
}
```

---

#### Delete a Pet (owner only)
```
DELETE http://localhost:5000/api/pets/6744abc123def456
Authorization: Bearer <your_token>
```

---

#### Mark as Adopted (owner only)
```
PATCH http://localhost:5000/api/pets/6744abc123def456/adopt
Authorization: Bearer <your_token>
```

---

### ❤️ Favorites

#### Add/Remove Favorite (toggle)
```
POST http://localhost:5000/api/favorites/6744abc123def456
Authorization: Bearer <your_token>
```

#### Get My Favorites
```
GET http://localhost:5000/api/favorites
Authorization: Bearer <your_token>
```

---

## 🔑 How to Use JWT in Postman

1. Log in and copy the `token` from the response.
2. In Postman, go to the **Headers** tab.
3. Add a new header:
   - **Key:** `Authorization`
   - **Value:** `Bearer <paste_your_token_here>`

Or use the **Authorization tab** → Type: **Bearer Token** → paste the token.

---

## 📊 MongoDB Collections

### Users
```js
{
  _id: ObjectId,
  username: String,     // unique
  email: String,        // unique, lowercase
  password: String,     // hashed with bcrypt
  createdAt: Date,
  updatedAt: Date
}
```

### Pets
```js
{
  _id: ObjectId,
  name: String,
  type: String,         // "dog" | "cat" | "bird" | "rabbit" | "hamster" | "other"
  age: Number,
  description: String,
  imageUrl: String,
  adopted: Boolean,     // default: false
  owner: ObjectId,      // ref → Users
  createdAt: Date,
  updatedAt: Date
}
```

### Favorites
```js
{
  _id: ObjectId,
  user: ObjectId,       // ref → Users
  pet: ObjectId,        // ref → Pets
  createdAt: Date
}
// user + pet combination is unique (no duplicate favorites)
```

---

## 🏗️ Key Concepts Used

| Concept | Where Used |
|---|---|
| **JWT Authentication** | `middleware/auth.js`, `controllers/authController.js` |
| **Password Hashing (bcrypt)** | `models/User.js` pre-save hook |
| **RESTful Routes** | `routes/` folder |
| **Mongoose Schemas** | `models/` folder |
| **Middleware** | `middleware/auth.js`, `express.json()` |
| **Environment Variables** | `.env` + `dotenv` package |
| **Error Handling** | All controllers + `server.js` global handler |
| **Authorization** | Owner check in `petController.js` |
| **Mongoose Population** | Pet controller — joining owner data |

---

## 🐛 Troubleshooting

**"MongoDB connection failed"**  
→ Make sure MongoDB is running. Start it with `mongod` in a terminal.

**"Not authorized. Please log in."**  
→ You're missing the Authorization header. Add `Bearer <token>` to the request.

**"Invalid or expired token"**  
→ Your token expired (default 7 days). Log in again to get a new one.

**Port already in use**  
→ Change the `PORT` value in your `.env` file.
