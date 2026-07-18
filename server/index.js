const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require('./config/db')
dotenv.config();
connectDB();

const app = express(); 
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("This is the backend example for my application");
});

app.use('/api/auth', require('./routers/authRoutes'));
app.use('/api/products', require('./routers/productRoutes'));
// app.use('/api/orders', require('./routers/orderRoutes'));
// app.use('/api/payment', require('./routers/paymentRoutes'));
// app.use('/api/analytics', require('./routers/analyticsRoutes'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => { 
    console.log(`Server is running on ${PORT}`);
 })
