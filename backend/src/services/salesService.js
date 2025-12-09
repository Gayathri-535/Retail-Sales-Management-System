const Sale = require('../models/Sale');

class SalesService {
    async getSalesData(filters = {}) {
        try {
            const {
                searchQuery = '',
                region = [],
                gender = [],
                ageMin = null,
                ageMax = null,
                category = [],
                tags = [],
                paymentMethod = [],
                dateFrom = null,
                dateTo = null,
                sortBy = 'date',
                sortOrder = -1,
                page = 1,
                limit = 10
            } = filters;

            let query = {};

            if (searchQuery.trim()) {
                query.$text = { $search: searchQuery };
            }

            if (region.length > 0) {
                query.customerRegion = { $in: region };
            }

            if (gender.length > 0) {
                query.gender = { $in: gender };
            }

            if (ageMin !== null || ageMax !== null) {
                query.age = {};
                if (ageMin !== null) query.age.$gte = ageMin;
                if (ageMax !== null) query.age.$lte = ageMax;
            }

            if (category.length > 0) {
                query.productCategory = { $in: category };
            }

            if (tags.length > 0) {
                query.tags = { $in: tags };
            }

            if (paymentMethod.length > 0) {
                query.paymentMethod = { $in: paymentMethod };
            }

            if (dateFrom || dateTo) {
                query.date = {};
                if (dateFrom) query.date.$gte = new Date(dateFrom);
                if (dateTo) query.date.$lte = new Date(dateTo);
            }

            let sortObject = {};
            if (sortBy === 'date') {
                sortObject = { date: sortOrder };
            } else if (sortBy === 'quantity') {
                sortObject = { quantity: sortOrder };
            } else if (sortBy === 'customerName') {
                sortObject = { customerName: sortOrder };
            }

            const skip = (page - 1) * limit;

            const totalCount = await Sale.countDocuments(query);
            const data = await Sale.find(query)
                .sort(sortObject)
                .skip(skip)
                .limit(limit);

            return {
                success: true,
                data,
                pagination: {
                    totalRecords: totalCount,
                    totalPages: Math.ceil(totalCount / limit),
                    currentPage: page,
                    pageSize: limit,
                    hasNextPage: page < Math.ceil(totalCount / limit),
                    hasPrevPage: page > 1
                }
            };
        } catch (error) {
            console.error('Error in getSalesData:', error);
            return {
                success: false,
                error: error.message,
                data: [],
                pagination: {}
            };
        }
    }

    async getFilterOptions() {
        try {
            const regions = await Sale.distinct('customerRegion');
            const genders = await Sale.distinct('gender');
            const categories = await Sale.distinct('productCategory');
            const tags = await Sale.distinct('tags');
            const paymentMethods = await Sale.distinct('paymentMethod');
            const ageRange = await Sale.aggregate([
                {
                    $group: {
                        _id: null,
                        minAge: { $min: '$age' },
                        maxAge: { $max: '$age' }
                    }
                }
            ]);

            return {
                success: true,
                regions: regions.filter(Boolean).sort(),
                genders: genders.filter(Boolean).sort(),
                categories: categories.filter(Boolean).sort(),
                tags: tags.flat().filter(Boolean),
                paymentMethods: paymentMethods.filter(Boolean).sort(),
                ageRange: ageRange[0] || { minAge: 0, maxAge: 100 }
            };
        } catch (error) {
            console.error('Error getting filter options:', error);
            return { success: false, error: error.message };
        }
    }
}

module.exports = new SalesService();
