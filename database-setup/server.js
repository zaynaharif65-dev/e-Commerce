require("dotenv").config();

const cors = require("cors");
const express = require("express");
const cookieParser = require("cookie-parser");
const path = require("path");

const app = express();

require("./db/connection");

app.use(express.json());
app.use(cookieParser());
app.use(cors());

const userRoute = require("./routes/userRoute");
const paymentRoutes = require("./routes/paymentRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");

app.use("/users", userRoute);

app.use("/products", productRoutes);
console.log("PRODUCT ROUTE:", productRoutes.stack.map(r => r.route?.path));
app.use("/orders", orderRoutes);
app.use("/payment", paymentRoutes);

app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/Products", express.static(path.join(__dirname, "../Products")));


console.log("Product routes loaded"); 
app.listen(4000, () => {
  console.log("server listen on port 4000");
});