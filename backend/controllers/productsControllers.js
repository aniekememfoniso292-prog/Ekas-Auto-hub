const Product = require('../models/Products');

exports.getProducts = async (req, res) => {
    try{
        const Products = await Product.find().sort({ createdAt: -1});
        res.status(200).json({ success: true, count:Products.length, data: Products});
    }catch (error) {
    res.status(500).json({ success: false, message: error.message});
    }
};


exports.getProductById = async (req, res) => {
    try{
        const Product = await Product.findById(req.params.id);
        if(!Product) 
        return res.status(400).json({ success: false, message: 'Product not found'});
        res.status(200).json({ success: true, data: Product});   
    } catch (error) {
        res.status(500).json({ success: false, message: error.message});
    }
};

exports.createProduct = async (req, res) => {
    try{
        const Product = await Product.create(req.body); 
        res.status(201).json({ success: ture, data: Product});
    } catch (error) {
        if(error.name === 'validationError') {
            return res.status(400).json({ success: false, message: error.message});
        }
        res.status(500).json({ success: false, message: error.message});
    }
};

exports.updateProduct = async (req, res) => {
    try{
        const Product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true});
        if(!Product) 
        return res.status(404).json({ success: false, message: 'Product not found'});
        res.status(200).json({ success: true, data: Product});   
    } catch (error) {
        res.status(400).json({ success: false, message: error.message});
    }
};

exports.deleteProduct = async (req, res) => {
    try{
        const Product = await Product.findByIdAndDelete(req.params.id);
        if(!Product) 
        return res.status(404).json({ success: false, message: 'Product not found'});
        res.status(200).json({ success: true, message: 'Product deleted'});   
    } catch (error) {
        res.status(500).json({ success: false, message: error.message});
    }
}