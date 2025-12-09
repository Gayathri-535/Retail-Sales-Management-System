const Sales = require('../models/Sales');

exports.getSales = async (req, res) => {
    try {
        const {
            search,
            region,
            gender,
            ageMin,
            ageMax,
            category,
            paymentMethod,
            dateFrom,
            dateTo,
            sortBy,
            sortOrder,
            page = 1
        } = req.query;

        console.log('=== INCOMING QUERY ===');
        console.log('gender:', gender, 'type:', typeof gender);
        console.log('region:', region, 'type:', typeof region);
        console.log('category:', category, 'type:', typeof category);



        let filter = {};

        // Search filter
        if (search) {
            filter.$or = [
                { customerName: { $regex: search, $options: 'i' } },
                { phoneNumber: { $regex: search, $options: 'i' } }
            ];
        }

        // Region filter - handle both string and array
        // if (region) {
        //     const regions = Array.isArray(region) ? region : (region ? [region] : []);
        //     if (regions.length > 0) {
        //         filter.region = { $in: regions };
        //     }
        // }

        // Region filter - handle both string and array
        if (region) {
            const regions = Array.isArray(region) ? region : (region ? [region] : []);
            if (regions.length > 0) {
                filter.customerRegion = { $in: regions };
                console.log('✅ Region filter applied:', regions);
            }
        }


        // Gender filter - handle both string and array
        if (gender) {
            const genders = Array.isArray(gender) ? gender : (gender ? [gender] : []);
            if (genders.length > 0) {
                filter.gender = { $in: genders };
            }
        }

        // Age range filter
        if (ageMin || ageMax) {
            filter.age = {};
            if (ageMin) filter.age.$gte = parseInt(ageMin);
            if (ageMax) filter.age.$lte = parseInt(ageMax);
            console.log('✅ Age filter applied');
        }

        // Category filter - handle both string and array
        if (category) {
            const categories = Array.isArray(category) ? category : (category ? [category] : []);
            if (categories.length > 0) {
                filter.productCategory = { $in: categories };
                console.log('✅ Category filter applied:', categories);
            }
        }

        // Payment method filter - handle both string and array
        if (paymentMethod) {
            const methods = Array.isArray(paymentMethod) ? paymentMethod : (paymentMethod ? [paymentMethod] : []);
            if (methods.length > 0) {
                filter.paymentMethod = { $in: methods };
                console.log('✅ Payment filter applied:', methods);
            }
        }

        // Date range filter
        if (dateFrom || dateTo) {
            filter.date = {};
            if (dateFrom) filter.date.$gte = new Date(dateFrom);
            if (dateTo) {
                const endDate = new Date(dateTo);
                endDate.setHours(23, 59, 59, 999);
                filter.date.$lte = endDate;
            }
            console.log('✅ Date filter applied');
        }

        // Sorting
        let sort = {};
        if (sortBy && sortOrder) {
            sort[sortBy] = parseInt(sortOrder);
        } else {
            sort.date = -1;
        }

        // Pagination
        const pageNum = parseInt(page) || 1;
        const pageSize = 10;
        const skip = (pageNum - 1) * pageSize;

        console.log('=== FINAL FILTER ===');
        console.log(JSON.stringify(filter, null, 2));

        const total = await Sales.countDocuments(filter);
        console.log('Total matching records:', total);
        const data = await Sales.find(filter)
            .sort(sort)
            .skip(skip)
            .limit(pageSize)
            .lean();

        console.log('Returned records:', data.length);

        res.json({
            success: true,
            data,
            pagination: {
                currentPage: pageNum,
                pageSize,
                totalRecords: total,
                totalPages: Math.ceil(total / pageSize),
                hasNextPage: pageNum < Math.ceil(total / pageSize),
                hasPrevPage: pageNum > 1
            }
        });
    } catch (error) {
        console.error('Error in getSales:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

exports.getFilterOptions = async (req, res) => {
    try {
        // const regions = await Sales.distinct('region');
        const regions = await Sales.distinct('customerRegion');

        const genders = await Sales.distinct('gender');
        const categories = await Sales.distinct('productCategory');
        const paymentMethods = await Sales.distinct('paymentMethod');

        res.json({
            success: true,
            regions: regions.filter(Boolean).sort(),
            genders: genders.filter(Boolean).sort(),
            categories: categories.filter(Boolean).sort(),
            paymentMethods: paymentMethods.filter(Boolean).sort()
        });
    } catch (error) {
        console.error('Error in getFilterOptions:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};
