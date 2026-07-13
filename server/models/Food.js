const mongoose = require("mongoose");

const FoodSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }, // Étel neve
    description: { type: String, required: true }, // Leírás
    imageUrl: { type: String, required: true }, // A kép elérési útja (pl: /uploads/kep.jpg)
    price: { type: Number, required: true }, // Ár
    category: { type: String }, // Pl: Leves, Főétel
    averageRating: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Food", FoodSchema);
