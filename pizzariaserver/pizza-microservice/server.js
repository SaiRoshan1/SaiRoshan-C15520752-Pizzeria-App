const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const pizzaRoutes = require("./routes/pizzaRoutes");

const app = express();
app.use(cors());
app.use(express.json());

//mongodb://localhost:27017/
mongoose.connect("mongodb://localhost:27017/PIZZARIADB")
  .then(() => console.log("Pizza Service DB Connected"));

app.use("/pizzas", pizzaRoutes);

app.listen(5001, () => {
  console.log("Pizza Service running on port 5001");
});
