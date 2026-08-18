# 📌 Pinterest-Clone — Full-Stack Visual Content Discovery Platform

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb)](https://www.mongodb.com/)
[![NextAuth.js](https://img.shields.io/badge/NextAuth.js-v4-purple?style=for-the-badge&logo=next.js)](https://next-auth.js.org/)
[![Cloudinary](https://img.shields.io/badge/Cloudinary-Media_Storage-3448C5?style=for-the-badge&logo=cloudinary)](https://cloudinary.com/)

It is a feature-packed visual image-sharing and discovery platform built with the modern web stack. Inspired by Pinterest, it allows users to explore visual content, upload high-resolution media with metadata and tags, interact through likes and real-time comments, and search across curated pins.

---

## 🌟 Key Features

- **🔐 Robust Multi-Provider Authentication**
  - **OAuth 2.0 Integration**: Single Sign-On (SSO) with **Google** and **GitHub**.
  - **Credentials Authentication**: Secure registration and sign-in with **Bcrypt** password hashing.
  - **Session Management**: JWT session persistence with `NextAuth.js`.

- **🖼️ Cloud Media Uploads & Pin Studio**
  - **Cloudinary Storage**: High-speed image hosting and optimization.
  - **Interactive Creation**: Real-time image previews with client-side `FileReader`, dynamic title, description, and tag support.

- **🎨 Responsive Masonry Grid Feed**
  - **Pinterest-Style Layout**: Responsive multi-column masonry grid layout optimized for mobile, tablet, and desktop viewports.
  - **Instant Search**: Keyword and tag search filtering with real-time UI updates.

- **❤️ Social Engagement & Interactivity**
  - **Like System**: One-click like toggling with user state tracking and real-time counters.
  - **Interactive Comments**: Embedded comment section per pin displaying commenter avatars and timestamps.
  - **Discovery Section**: "More to Explore" dynamic media carousel on pin details pages.
  - **Direct Downloads**: Quick access to original high-res assets.

- **⚡ Modern UX & Performance**
  - Next.js Serverless API Route Handlers.
  - Accelerated image optimization with `next/image`.
  - Non-blocking notifications with `react-toastify` and dynamic loading skeletons via `react-spinners`.

---

## 🛠️ Tech Stack & Ecosystem

### **Frontend**
- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components & Icons**: [Lucide React](https://lucide.dev/), `react-spinners`, `react-toastify`
- **HTTP Client**: [Axios](https://axios-http.com/)

### **Backend & Database**
- **Server Environment**: Next.js Route Handlers (Serverless Node.js API)
- **Database**: [MongoDB](https://www.mongodb.com/) (MongoDB Atlas)
- **ODM**: [Mongoose 9](https://mongoosejs.com/)
- **Authentication**: `next-auth` (v4), `bcrypt`
- **Cloud Storage**: `cloudinary` SDK

---

## 📐 Data Architecture

```
User Document
├── _id
├── username (unique, string)
├── email (unique, string)
├── password (hashed with bcrypt)
└── image (string)

Pin Document
├── _id
├── user (string / ref)
├── title (string)
├── description (string)
├── tags ([string])
├── image { url: string }
├── likes [{ user: string }]
└── comments [{ user, profileImage, comment, commentedOn }]
```

---

## 🔌 API Endpoints Summary

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user with hashed credentials | ❌ |
| `GET` | `/api/pin` | Fetch all pins or filter by search query (`?search=query`) | ❌ |
| `POST` | `/api/pin` | Upload a new pin to Cloudinary & save to DB | ✅ |
| `GET` | `/api/pin/:id` | Fetch specific pin details by ID | ❌ |
| `POST` | `/api/like/:id` | Toggle like status on a pin | ✅ |
| `POST` | `/api/comments/:id` | Post a new comment on a pin | ✅ |

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed on your local machine:
- [Node.js](https://nodejs.org/) (v18.x or later) or [Bun](https://bun.sh/)
- MongoDB Atlas cluster connection string
- Cloudinary Account (Cloud Name, API Key, API Secret)
- GitHub & Google Developer OAuth credentials

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/pin.git
cd pin
```

### 2. Install Dependencies

Using `bun` (recommended):
```bash
bun install
```
Or using `npm`:
```bash
npm install
```

### 3. Environment Configuration

Create a `.env` or `.env.local` file in the root directory:

```env
# Database
MONGODB_URI=your_mongodb_connection_string

# NextAuth Configuration
NEXTAUTH_SECRET=your_super_secret_key
NEXTAUTH_URL=http://localhost:3000

# OAuth Providers
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret

# Cloudinary Storage
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

### 4. Run the Development Server

```bash
bun dev
# or
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---



*If you find this project impressive, feel free to give it a ⭐️!*
