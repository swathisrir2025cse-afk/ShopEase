const express = require("express");
const cors = require("cors");
require("dotenv").config();


// Database connection
require("./config/db");


// Routes
const productRoutes = require("./routes/productRoutes");
const userRoutes = require("./routes/userRoutes");


const app = express();


// Middleware
app.use(cors());
app.use(express.json());


// Home Route
app.get("/", (req, res) => {
    res.send("Hi! Welcome to ShopEase Backend!");
});


// Product Routes
app.use("/products", productRoutes);


// User Routes
app.use("/users", userRoutes);


// Port
const PORT = process.env.PORT || 5000;


// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});