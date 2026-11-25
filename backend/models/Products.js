const mongoose = require('mongoose');

const productsSchema = new mongoose.Schema({
    name: {type: String, required: true},
    category: String,
    stock: Number,
    price: Number,
    image: String,
    description: String,
    available: {type: Boolean, default: true},
}, {timestamps: true});
module.exports = mongoose.model('Products', productsSchema);