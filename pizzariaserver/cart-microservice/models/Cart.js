const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
  pizzaId: String,
  name: String,
  image: String,
  price: Number,
  quantity: Number,
  customIngredients: [String]
});

module.exports = mongoose.model("Cart", cartSchema);
