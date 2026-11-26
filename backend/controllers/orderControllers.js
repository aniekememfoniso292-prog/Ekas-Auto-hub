const Order = require('../models/Order');
const Products = require('../models/Products');
const { sendError } = require('../lib/helpers');


exports.createOrder = async (req, res) => {
  try {
    const { productId, quantity, customer, phone, address } = req.body;
    const qty = Math.max(1, Number(quantity) || 1);

    
    const product = await Products.findOneAndUpdate(
      { _id: productId, stock: { $gte: qty } },
      { $inc: { stock: -qty } },
      { new: true }
    );
    if (!product) {
      return res.status(400).json({
        success: false,
        message: 'That product is out of stock or does not have enough left',
      });
    }

    const order = await Order.create({
      product: product._id,
      productName: product.name,
      price: product.price,
      quantity: qty,
      total: product.price * qty,
      customer,
      phone,
      address,
      user: req.user?.id,
    });

    res.status(201).json({ success: true, data: order });
  } catch (error) {
    sendError(res, error);
  }
};


exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    sendError(res, error);
  }
};


exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    res.status(200).json({ success: true, data: order });
  } catch (error) {
    sendError(res, error);
  }
};


exports.cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    if (order.status === 'cancelled') {
      return res.status(400).json({ success: false, message: 'Order is already cancelled' });
    }

    await Products.findByIdAndUpdate(order.product, { $inc: { stock: order.quantity } });
    order.status = 'cancelled';
    await order.save();

    res.status(200).json({ success: true, data: order });
  } catch (error) {
    sendError(res, error);
  }
};