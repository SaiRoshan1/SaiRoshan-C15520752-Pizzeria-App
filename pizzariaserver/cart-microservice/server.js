const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cartRoutes = require("./routes/cartRoutes");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/PIZZARIADB")
  .then(() => console.log("Cart Service DB Connected"));

app.use("/cart", cartRoutes);

app.listen(5003, () => {
  console.log("Cart Service running on port 5003");
});
