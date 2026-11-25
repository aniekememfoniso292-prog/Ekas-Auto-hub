const Car = require('../models/Car');

exports.getCars = async (req, res) => {
    try{
        const cars = await Car.find().sort({ createdAt: -1});
        res.status(200).json({ success: true, count:cars.length, data: cars});
    }catch (error) {
    res.status(500).json({ success: false, message: error.message});
    }
};


exports.getCarById = async (req, res) => {
    try{
        const car = await Car.findById(req.params.id);
        if(!car) 
        return res.status(404).json({ success: false, message: 'Car not found'});
        res.status(200).json({ success: true, data: car});   
    } catch (error) {
        res.status(500).json({ success: false, message: error.message});
    }
};

exports.createCar = async (req, res) => {
    try{
        const car = await Car.create(req.body); 
        res.status(201).json({ success: ture, data: car});
    } catch (error) {
        if(error.name === 'validationError') {
            return res.status(400).json({ success: false, message: error.message});
        }
        res.status(500).json({ success: false, message: error.message});
    }
};

exports.updateCar = async (req, res) => {
    try{
        const car = await Car.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true});
        if(!car) 
        return res.status(404).json({ success: false, message: 'Car not found'});
        res.status(200).json({ success: true, data: car});   
    } catch (error) {
        res.status(400).json({ success: false, message: error.message});
    }
};

exports.deleteCar = async (req, res) => {
    try{
        const car = await Car.findByIdAndDelete(req.params.id);
        if(!car) 
        return res.status(404).json({ success: false, message: 'Car not found'});
        res.status(200).json({ success: true, message: 'Car deleted'});   
    } catch (error) {
        res.status(500).json({ success: false, message: error.message});
    }
}