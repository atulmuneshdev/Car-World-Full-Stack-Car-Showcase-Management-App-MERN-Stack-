# Car World - Full Stack Car Social Platform

A modern social platform for car enthusiasts to share their rides, interact with others through likes and comments, and manage their own car posts.

## 🚀 Features

- **User Authentication**: Secure register and login with JWT and cookies.
- **Car Posts**: Create, edit, and delete your own car posts with images.
- **Interactions**: 
  - Like/Unlike posts to show appreciation.
  - Comment on posts to start conversations.
  - Edit or delete your own comments.
- **Responsive Design**: Optimized for mobile, tablet, and desktop views.
- **Image Uploads**: Integrated image handling for post pictures.

---

## 🛠️ Tech Stack

### Backend
- **Node.js & Express**: Core server framework.
- **MongoDB & Mongoose**: Database for users, posts, and interactions.
- **JWT (JsonWebToken)**: Secure authentication.
- **Multer & ImageKit**: Handling and storing image uploads.
- **CORS**: Configured for secure cross-origin requests.

### Frontend
- **React**: Modern UI development.
- **Tailwind CSS**: Utility-first styling for responsiveness.
- **React Icons**: Beautiful iconography for UI elements.
- **Axios**: API communication with the backend.
- **React Router**: Seamless navigation between pages.

---

## 📦 Project Structure

```text
Car World/
├── backend/            # Express Server
│   ├── src/
│   │   ├── controllers/ # Business logic
│   │   ├── models/      # Database schemas
│   │   ├── routes/      # API endpoints
│   │   └── middlewares/ # Auth & Upload handlers
│   └── server.js        # Entry point
└── clinte/             # React Application
    ├── src/
    │   ├── components/  # Reusable UI parts (Post, NavBar, etc.)
    │   ├── pages/       # Full page views (Home, AllPost, Auth)
    │   └── api/         # Axios instance
    └── index.html
```

---

## 🚦 Getting Started

### Prerequisites
- Node.js installed
- MongoDB (Local or Atlas)

### Setup Instructions

1. **Clone the repository**
2. **Backend Setup**:
   ```bash
   cd backend
   npm install
   # Create a .env file with:
   # PORT=3121
   # MONGO_URI=your_mongodb_uri
   # JWT_TOKEN=your_secret
   # IMAGEKIT_PRIVATE_KEY=your_key
   npm start
   ```
3. **Frontend Setup**:
   ```bash
   cd clinte
   npm install
   npm run dev
   ```

4. **Access the App**: Open `http://localhost:5173` in your browser.

---

## 📝 API Endpoints

### Auth
- `POST /api/register` - New user registration
- `POST /api/login` - User login
- `POST /api/logout` - User logout

### Posts
- `GET /api/allPost` - Fetch all posts
- `GET /api/userAllPost` - Fetch posts by logged-in user
- `POST /api/post` - Create a new post (with image)
- `PUT /api/postEdit/:id` - Edit a post
- `DELETE /api/delet/:id` - Delete a post

### Interactions
- `GET /api/interactions/:postId` - Get likes and comments for a post
- `POST /api/like/:postId` - Toggle like status
- `POST /api/comment/:postId` - Add a comment
- `PUT /api/comment/:commentId` - Update a comment
- `DELETE /api/comment/:commentId` - Delete a comment
