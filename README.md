# 🏡 WanderLust — Airbnb Inspired Full-Stack Web Application

WanderLust is a full-stack web application inspired by Airbnb that allows users to explore property listings, create and manage their own listings, and share reviews.

The application includes user authentication, image uploads, reviews, and interactive maps to provide a complete property discovery experience.

**Live Demo:** https://wanderlust-5w9j.onrender.com/listings

**GitHub Repository:** https://github.com/akash8843/WanderLust

---

## ✨ Features

- **User Authentication:** User signup, login, and logout.
- **Property Listings:** Browse and explore available properties.
- **Create Listings:** Authenticated users can create new property listings.
- **Edit & Delete Listings:** Listing owners can manage their own properties.
- **Image Uploads:** Upload property images using Cloudinary.
- **Reviews & Ratings:** Users can submit ratings and comments on listings.
- **Review Management:** Users can manage their own reviews.
- **Interactive Maps:** View property locations using Mapbox.
- **Search & Categories:** Explore listings through search and category-based browsing.
- **Responsive UI:** Browse the application across different screen sizes.

## 🛠️ Tech Stack

**Frontend**
- HTML
- CSS
- JavaScript
- EJS
- Bootstrap

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose
- MongoDB Atlas

**Authentication**
- Passport.js
- passport-local-mongoose
- Express Session

**Cloud & APIs**
- Cloudinary — Image storage and uploads
- Mapbox — Geocoding and interactive maps

**Deployment**
- Render
- GitHub

## ⚙️ Installation & Setup

Follow these steps to run WanderLust locally.

### 1. Clone the repository

```bash
git clone https://github.com/akash8843/WanderLust.git
```

### 2. Navigate to the project directory

```bash
cd WanderLust
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory and add your credentials:

```env
ATLASDB_URL=your_mongodb_connection_string

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret

MAP_TOKEN=your_mapbox_access_token
```

Replace the placeholder values with your own credentials.

**Important:** Never upload your `.env` file or expose your API secrets on GitHub.

### 5. Start the application

```bash
node app.js
```

Open your browser and visit:

```text
http://localhost:8080
```

## 📁 Project Structure

```text
WanderLust/
│
├── controllers/
├── init/
├── models/
├── public/
├── routes/
├── utils/
├── views/
│
├── app.js
├── cloudConfig.js
├── middleware.js
├── schema.js
├── package.json
└── README.md
```

## 🔐 Security

- Environment variables are used for sensitive configuration.
- Authentication is handled using Passport.js.
- Listing ownership is checked before edit and delete operations.
- Review ownership is checked before review deletion.

## 🚀 Deployment

The application is deployed on Render and uses MongoDB Atlas for its production database.

**Live Application:** https://wanderlust-5w9j.onrender.com/listings

## 👨‍💻 Author

**Akash Shukla**

- GitHub: [@akash8843](https://github.com/akash8843)
- LinkedIn: [Akash Shukla](https://www.linkedin.com/in/akash-shukla-5636132ab/)
---

⭐ If you find this project interesting, feel free to explore the repository!
