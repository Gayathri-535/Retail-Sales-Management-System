const mongoose = require('mongoose');

const saleSchema = new mongoose.Schema({
    customerId: String,
    customerName: String,
    phoneNumber: String,
    gender: String,
    age: Number,
    customerRegion: String,
    customerType: String,
    productId: String,
    productName: String,
    brand: String,
    productCategory: String,
    tags: [String],
    quantity: Number,
    pricePerUnit: Number,
    discountPercentage: Number,
    totalAmount: Number,
    finalAmount: Number,
    date: Date,
    paymentMethod: String,
    orderStatus: String,
    deliveryType: String,
    storeId: String,
    storeLocation: String,
    salespersonId: String,
    employeeName: String,
    createdAt: { type: Date, default: Date.now }
});

saleSchema.index({ customerName: 'text', phoneNumber: 'text' });
saleSchema.index({ date: -1 });

module.exports = mongoose.model('Sale', saleSchema);
