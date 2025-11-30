const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
  foodId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Food', // Kapcsolat a Food táblához
    required: true 
  },
  reviewerName: { type: String, required: true }, // Felhasználó neve (egyelőre string)
  rating: { type: Number, required: true, min: 1, max: 5 }, // 1-5 csillag
  comment: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Review', ReviewSchema);