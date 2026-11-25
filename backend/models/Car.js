const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
    name: String,
    brand: String,
    price: Number,
    image: String, 
    year: Number,
    available: {type: Boolean, default: true}
},{timestamps: true});



module.exports = mongoose.model('car', carSchema);