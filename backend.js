// Importing required packages
const express = require("express");   // Express helps us create a web server easily
const mongoose = require("mongoose"); // Mongoose helps us connect and work with MongoDB
const cors = require("cors");         // CORS allows frontend (React) to talk to backend

// Create express app
const app = express();

// Enable CORS and JSON parsing
app.use(cors());             // allows requests from other origins (like React app)
app.use(express.json());     // allows Express to read JSON data from frontend requests

// ------------------ CONNECT TO MONGODB ------------------
// "mongodb://127.0.0.1:27017/mydatabase"
// → 127.0.0.1 means local computer (localhost)
// → 27017 is MongoDB’s default port
// → "mydatabase" is your database name (it will be created automatically)
mongoose.connect("mongodb://127.0.0.1:27017/mydatabase", {  
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ Connected to MongoDB"))
.catch(err => console.error("❌ MongoDB connection error:", err));

// ------------------ SCHEMA & MODEL ------------------
// Schema means structure of your collection (like table fields in SQL)
// Model connects schema to a MongoDB collection
const User = mongoose.model("User", new mongoose.Schema({
  name: String,   // each user will have a name (String type)
  email: String   // each user will have an email (String type)
}));

// ------------------ API ROUTES ------------------

// POST request → used to send data from frontend to backend
app.post("/api/users", (req, res) => {
  // req.body contains the data sent from frontend
  const user = new User(req.body);  // create a new user document using the data
/*
2️⃣ new User(...)
new is a JavaScript keyword used to create a new instance of an object from a constructor function or class.
Here, new User(req.body) creates a new user document with the data from the frontend.
*/
  // Save that user to the MongoDB database
  user.save()
    .then(savedUser => res.json({ message: "User saved successfully!", user: savedUser }))
    .catch(err => res.status(500).json({ error: err.message }));
});

// GET request → used to fetch data from the database
app.get("/api/users", (req, res) => {
  // find() gets all users from the collection
  User.find()
    .then(users => res.json(users))  // send all users as JSON response
    .catch(err => res.status(500).json({ error: err.message }));
});

// ------------------ START SERVER ------------------
// Starts the backend server on port 5000
app.listen(5000, () => console.log("🚀 Server running on port 5000"));
