const mongoose = require('mongoose');

const salesSchema = new mongoose.Schema({
    customerName: String,
    phoneNumber: String,
    region: String,
    gender: String,
    age: Number,
    productName: String,
    productCategory: String,
    quantity: Number,
    finalAmount: Number,
    paymentMethod: String,
    date: Date
});

module.exports = mongoose.model('Sales', salesSchema);
