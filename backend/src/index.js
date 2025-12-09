const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const csv = require('csv-parser');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// MongoDB Connection
// mongoose.connect(process.env.MONGODB_URI, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true
// })
mongoose.connect(process.env.MONGODB_URI)

    .then(() => console.log('✅ MongoDB connected'))
    .catch(err => console.error('MongoDB error:', err));

// Models
const Sales = require('./models/Sales');

// Routes
const salesRoutes = require('./routes/salesRoutes');
app.use('/api', salesRoutes);

// Load CSV data on startup (only if collection is empty)
const loadCSVData = async () => {
    try {
        const count = await Sales.countDocuments();
        if (count > 0) {
            console.log(`✅ Database already has ${count} records`);
            return;
        }

        console.log('📂 Loading CSV data...');
        const records = [];
        const batchSize = 1000;

        fs.createReadStream('./sales_data.csv')
            .pipe(csv())
            .on('data', (row) => {
                records.push({
                    customerName: row['Customer Name'],
                    phoneNumber: row['Phone Number'],
                    region: row['Region'],
                    gender: row['Gender'],
                    age: parseInt(row['Age']) || 0,
                    productName: row['Product Name'],
                    productCategory: row['Product Category'],
                    quantity: parseInt(row['Quantity']) || 0,
                    finalAmount: parseFloat(row['Final Amount']) || 0,
                    paymentMethod: row['Payment Method'],
                    date: new Date(row['Date'])
                });

                if (records.length >= batchSize) {
                    Sales.insertMany([...records], { ordered: false })
                        .then(docs => console.log(`✅ Batch inserted (${docs.length} records)`))
                        .catch(err => console.error('Batch insert error:', err));
                    records.length = 0;
                }
            })
            .on('end', async () => {
                if (records.length > 0) {
                    await Sales.insertMany(records, { ordered: false })
                        .then(docs => console.log(`✅ Final batch inserted (${docs.length} records)`))
                        .catch(err => console.error('Final batch error:', err));
                }
                console.log('✅ CSV data loading complete');
            });
    } catch (error) {
        console.error('Error loading CSV:', error);
    }
};

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    loadCSVData();
});
