const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require('./config/db')
dotenv.config();
connectDB();

const app = express(); 
app.use(cors());

app.get("/", (req, res) => {
  res.send("This is the backend example for my application");
});

app.use('/api/auth', require('./routers/authRoutes'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => { 
    console.log(`Server is running on ${PORT}`);
 })
