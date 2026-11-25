const Service = require('../models/Services');

exports.getServices = async (req, res) => {
    try{
        const Products = await Service.find().sort({ createdAt: -1});
        res.status(200).json({ success: true, count:Services.length, data: Services});
    }catch (error) {
    res.status(500).json({ success: false, message: error.message});
    }
};


exports.getServiceById = async (req, res) => {
    try{
        const Service = await Service.findById(req.params.id);
        if(!Service) 
        return res.status(400).json({ success: false, message: 'Service not found'});
        res.status(200).json({ success: true, data: Service});   
    } catch (error) {
        res.status(500).json({ success: false, message: error.message});
    }
};

exports.createService = async (req, res) => {
    try{
        const Service = await Service.create(req.body); 
        res.status(201).json({ success: ture, data: Service});
    } catch (error) {
        if(error.name === 'validationError') {
            return res.status(400).json({ success: false, message: error.message});
        }
        res.status(500).json({ success: false, message: error.message});
    }
};

exports.updateService = async (req, res) => {
    try{
        const Service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true});
        if(!Service) 
        return res.status(404).json({ success: false, message: 'Service not found'});
        res.status(200).json({ success: true, data: Service});   
    } catch (error) {
        res.status(400).json({ success: false, message: error.message});
    }
};

exports.deleteService = async (req, res) => {
    try{
        const Service = await Product.findByIdAndDelete(req.params.id);
        if(!Service) 
        return res.status(404).json({ success: false, message: 'Service not found'});
        res.status(200).json({ success: true, message: 'Service deleted'});   
    } catch (error) {
        res.status(500).json({ success: false, message: error.message});
    }
}