const fs = require('fs');
const csv = require('csv-parser');
const Sale = require('../models/Sale');

const convertValue = (value, fieldName) => {
    if (!value || value.trim() === '') return null;
    if (['age', 'quantity', 'pricePerUnit', 'discountPercentage', 'totalAmount', 'finalAmount'].includes(fieldName)) {
        return parseFloat(value);
    }
    if (fieldName === 'date') {
        return new Date(value);
    }
    if (fieldName === 'tags') {
        return value.split(',').map(tag => tag.trim());
    }
    return value;
};

const loadDataFromCSV = async () => {
    try {
        console.log('Starting data load from CSV...');

        const existingCount = await Sale.countDocuments();
        if (existingCount > 0) {
            console.log(`Data already exists: ${existingCount} records found. Skipping load.`);
            return;
        }

        const csvPath = './sales_data.csv';

        if (!fs.existsSync(csvPath)) {
            console.error('sales_data.csv not found!');
            return;
        }

        let salesData = [];
        let batchCount = 0;
        const BATCH_SIZE = 1000; // Load 1000 records at a time

        return new Promise((resolve, reject) => {
            fs.createReadStream(csvPath)
                .pipe(csv())
                .on('data', async (row) => {
                    const saleRecord = {
                        customerId: row['Customer ID'] || row['customer_id'],
                        customerName: row['Customer Name'] || row['customer_name'],
                        phoneNumber: row['Phone Number'] || row['phone_number'],
                        gender: row['Gender'] || row['gender'],
                        age: convertValue(row['Age'] || row['age'], 'age'),
                        customerRegion: row['Customer Region'] || row['customer_region'],
                        customerType: row['Customer Type'] || row['customer_type'],
                        productId: row['Product ID'] || row['product_id'],
                        productName: row['Product Name'] || row['product_name'],
                        brand: row['Brand'] || row['brand'],
                        productCategory: row['Product Category'] || row['product_category'],
                        tags: convertValue(row['Tags'] || row['tags'], 'tags') || [],
                        quantity: convertValue(row['Quantity'] || row['quantity'], 'quantity'),
                        pricePerUnit: convertValue(row['Price per Unit'] || row['price_per_unit'], 'pricePerUnit'),
                        discountPercentage: convertValue(row['Discount Percentage'] || row['discount_percentage'], 'discountPercentage'),
                        totalAmount: convertValue(row['Total Amount'] || row['total_amount'], 'totalAmount'),
                        finalAmount: convertValue(row['Final Amount'] || row['final_amount'], 'finalAmount'),
                        date: convertValue(row['Date'] || row['date'], 'date'),
                        paymentMethod: row['Payment Method'] || row['payment_method'],
                        orderStatus: row['Order Status'] || row['order_status'],
                        deliveryType: row['Delivery Type'] || row['delivery_type'],
                        storeId: row['Store ID'] || row['store_id'],
                        storeLocation: row['Store Location'] || row['store_location'],
                        salespersonId: row['Salesperson ID'] || row['salesperson_id'],
                        employeeName: row['Employee Name'] || row['employee_name']
                    };

                    salesData.push(saleRecord);

                    // Insert batch when it reaches BATCH_SIZE
                    if (salesData.length >= BATCH_SIZE) {
                        const batchToInsert = salesData.splice(0, BATCH_SIZE);
                        try {
                            await Sale.insertMany(batchToInsert);
                            batchCount++;
                            console.log(`✅ Batch ${batchCount} inserted (${batchCount * BATCH_SIZE} records loaded)`);
                        } catch (error) {
                            console.error('Error inserting batch:', error.message);
                        }
                    }
                })
                .on('end', async () => {
                    try {
                        // Insert remaining records
                        if (salesData.length > 0) {
                            await Sale.insertMany(salesData);
                            console.log(`✅ Final batch inserted (${(batchCount * BATCH_SIZE) + salesData.length} total records)`);
                        }
                        console.log(`✅ Successfully loaded all records from CSV`);
                        resolve();
                    } catch (error) {
                        console.error('Error inserting final batch:', error);
                        reject(error);
                    }
                })
                .on('error', reject);
        });
    } catch (error) {
        console.error('Error loading CSV:', error);
    }
};

module.exports = { loadDataFromCSV };
