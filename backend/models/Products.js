const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: String,
    description: String,
    price: { type: Number, required: true },
    stock: { type: Number, default: 1, min: 0 },
    image: String,
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Products', productSchema);