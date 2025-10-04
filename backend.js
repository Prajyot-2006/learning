const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/mydatabase", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ Connected to MongoDB"))
.catch(err => console.error("❌ MongoDB connection error:", err));

// Schema & Model
const User = mongoose.model("User", new mongoose.Schema({  // User is a collection 
  name: String,  
  email: String
}));
console.log('This is User :' , User)
// POST route to save user
app.post("/api/users", (req, res) => {
  const user = new User(req.body);
/*
2️⃣ new User(...)
new is a JavaScript keyword used to create a new instance of an object from a constructor function or class.
Here, new User(req.body) creates a new user document with the data from the frontend.
*/
  user.save()
    .then(savedUser => res.json({ message: "User saved successfully!", user: savedUser }))
    .catch(err => res.status(500).json({ error: err.message }));
});

// GET route to fetch users
app.get("/api/users", (req, res) => {
  User.find()
    .then(users => res.json(users))
    .catch(err => res.status(500).json({ error: err.message }));
});

// Start server
app.listen(5000, () => console.log("🚀 Server running on port 5000"));
