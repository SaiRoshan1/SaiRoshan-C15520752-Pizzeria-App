const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const ingredientRoutes = require("./routes/ingredientRoutes");

const app = express();
app.use(cors());
app.use(express.json());

//mongodb://localhost:27017/
mongoose.connect("mongodb://localhost:27017/PIZZARIADB")
  .then(() => console.log("Ingredient Service DB Connected"));

app.use("/ingredients", ingredientRoutes);

app.listen(5002, () => {
  console.log("Ingredient Service running on port 5002");
});
