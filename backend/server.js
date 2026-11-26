require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

const Loginlimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    message: 'Too many requests from this IP, please try again after 15 minutes'
});
app.use('/api/users/login', Loginlimiter);

app.get('/', (req, res) => {
    res.json({message:'Welcome to Ekas Auto_hub', status:'Running'})
});

app.use('/api/cars', require('./routes/car'));
app.use('/api/rides', require('./routes/rides'));
app.use('/api/services', require('./routes/services'));
app.use('/api/products', require('./routes/products'));
app.use('/api/users', require('./routes/user'));
app.use('/api/bookings', require('./routes/booking'));
app.use('/api/messages', require('./routes/message'));
app.use('/api/orders', require('./routes/order'));

app.use((req, res) => {
    res.status(404).json({ success: false, message: 'Route not found' });
});

mongoose.connect(process.env.MONGO_URL)
    .then(() => {console.log('mongoDB connected')})
    .catch((err) => console.error('MONGO not connected:', err));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));