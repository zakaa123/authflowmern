const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");




const cors = require("cors");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
// ✅ Enable CORS
app.use(cors({
  origin: 'http://localhost:5173', // Allow frontend origin
  credentials: true, // If using cookies or auth headers
}));



// Middleware
app.use(cors());
app.use(express.json()); // This is important to parse JSON body

// Routes
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

// DB connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch(err => console.error("❌ MongoDB connection error:", err));
