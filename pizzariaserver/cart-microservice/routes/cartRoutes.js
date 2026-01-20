const express = require("express");
const Cart = require("../models/Cart");
const router = express.Router();

router.get("/", async (req, res) => {
  const items = await Cart.find();
  res.json(items);
});

router.post("/", async (req, res) => {
  const { pizzaId, name, image, price, quantity } = req.body;

  try {
    const existingItem = await Cart.findOne({ pizzaId });

    if (existingItem) {
      existingItem.quantity += quantity;
      await existingItem.save();
      return res.json(existingItem);
    } else {
      const newItem = new Cart({
        pizzaId,
        name,
        image,
        price,
        quantity
      });
      await newItem.save();
      return res.json(newItem);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/:id", async (req, res) => {
  const item = await Cart.findByIdAndUpdate(
    req.params.id,
    { quantity: req.body.quantity },
    { new: true }
  );
  res.json(item);
});

router.delete("/:id", async (req, res) => {
  await Cart.findByIdAndDelete(req.params.id);
  res.json({ message: "Item removed" });
});

module.exports = router;
