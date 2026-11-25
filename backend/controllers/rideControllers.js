const Ride = require('../models/Ride');

const canAccessRide = (user, ride) => {
    return user.role === 'admin' || ride.user.toString() === user._id.toString();
}
exports.getRides = async (req, res) => {
    try{
        const filter = req.user.role === 'admin' ? {} : { user: req.user._id };
        const Rides = await Ride.find(filter).sort({ createdAt: -1});
        res.status(200).json({ success: true, count:Rides.length, data: Rides});
    }catch (error) {
    res.status(500).json({ success: false, message: error.message});
    }
};


exports.getRideById = async (req, res) => {
    try{
        const Ride = await Ride.findById(req.params.id);
        if(!Ride) 
        return res.status(404).json({ success: false, message: 'Ride not found'});
        if (!canAccessRide(req.user, Ride)) {
            return res.status(403).json({ success: false, message: 'Access denied' });
        }
        res.status(200).json({ success: true, data: Ride});   
    } catch (error) {
        res.status(500).json({ success: false, message: error.message});
    }
};

exports.createRide = async (req, res) => {
    try{
        const Ride = await Ride.create({ ...req.body, user: req.user._id }); 
        res.status(201).json({ success: true, data: Ride});
    } catch (error) {
        if(error.name === 'validationError') {
            return res.status(400).json({ success: false, message: error.message});
        }
        res.status(500).json({ success: false, message: error.message});
    }
};

exports.updateRide = async (req, res) => {
    try{
        const Ride = await Ride.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true});
        if(!Ride) 
        return res.status(404).json({ success: false, message: 'Ride not found'});
        if (!canAccessRide(req.user, Ride)) {
            return res.status(403).json({ success: false, message: 'Access denied' });
        }
        const isAdmin = req.user.role === 'admin';
        if (!isAdmin && Ride.status !== 'Pending') {
            return res.status(404).json({ success: false, message: 'Only pending rides can be updated' });
        }
        const allowedFields = isAdmin ? ['pickup', 'destination', 'price', 'status'] : ['pickup', 'destination', 'price'];
        allowedFields.forEach(field => {
            if (req.body[field] !== undefined) {
                Ride[field] = req.body[field];
            }
        });
        await Ride.save();
        res.status(200).json({ success: true, data: Ride});   
    } catch (error) {
        res.status(400).json({ success: false, message: error.message});
    }
};

exports.deleteRide = async (req, res) => {
    try{
        const Ride = await Ride.findByIdAndDelete(req.params.id);
        if(!Ride) 
        return res.status(404).json({ success: false, message: 'Ride not found'});
        if (!canAccessRide(req.user, Ride)) {
            return res.status(403).json({ success: false, message: 'Access denied' });
        }
        res.status(200).json({ success: true, message: 'Ride deleted'});   
    } catch (error) {
        res.status(500).json({ success: false, message: error.message});
    }
}