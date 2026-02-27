const Sales = require('../models/Sales');
const Medicine = require('../models/Medicine');
const User = require('../models/User');

// @desc    Create a new sale (invoice)
// @route   POST /api/sales
// @access  Private (Pharmacist/Admin)
const createSale = async (req, res) => {
    const { items, customerName, customerPhone, paymentMethod } = req.body;

    if (!items || items.length === 0) {
        return res.status(400).json({ message: 'No items in sale' });
    }

    try {
        const processedItems = [];
        let totalAmount = 0;
        const today = new Date();

        // Iterate efficiently? Using for...of loop to handle async/await
        for (const item of items) {
            const medicine = await Medicine.findById(item.medicine);

            if (!medicine) {
                return res.status(404).json({ message: `Medicine with ID ${item.medicine} not found` });
            }

            // 1. Check Expiry
            if (medicine.expiryDate < today) {
                return res.status(400).json({
                    message: `Cannot sell ${medicine.name}. It expired on ${medicine.expiryDate.toDateString()}`
                });
            }

            // 2. Check Stock
            if (medicine.stockQuantity < item.quantity) {
                return res.status(400).json({
                    message: `Insufficient stock for ${medicine.name}. Available: ${medicine.stockQuantity}`
                });
            }

            // 3. Deduct Stock
            medicine.stockQuantity = medicine.stockQuantity - item.quantity;
            await medicine.save();

            // Prepare item for sales record (snapshot)
            const subtotal = medicine.price * item.quantity;
            processedItems.push({
                medicine: medicine._id,
                medicineName: medicine.name,
                quantity: item.quantity,
                pricePerUnit: medicine.price,
                subtotal
            });

            totalAmount += subtotal;
        }

        // Billing Calculations
        const taxRate = 0.18; // 18% GST (Example)
        const taxAmount = totalAmount * taxRate;
        const grandTotal = totalAmount + taxAmount;

        // Generate Invoice Number (Simple random for now, or could be sequential)
        const invoiceNumber = `INV-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

        const sale = new Sales({
            invoiceNumber,
            customerName,
            customerPhone,
            processedBy: req.user._id,
            items: processedItems,
            subTotal: totalAmount, // The raw sum of items
            taxAmount,
            grandTotal, // Total with Tax
            paymentMethod
        });

        const createdSale = await sale.save();

        // Check for Low Stock Alerts after the sale to inform the user
        const lowStockWarnings = [];
        for (const item of processedItems) {
            const medicine = await Medicine.findById(item.medicine); // Re-fetch or use updated object
            if (medicine.stockQuantity < 10) {
                lowStockWarnings.push(`Warning: ${medicine.name} is now low on stock (${medicine.stockQuantity} remaining).`);
            }
        }

        res.status(201).json({
            sale: createdSale,
            warnings: lowStockWarnings.length > 0 ? lowStockWarnings : undefined
        });

    } catch (error) {
        // If error occurs half-way, we might have deducted stock for some items.
        // Ideally use explicit Transactions (Sessions) for atomicity if MongoDB is Replica Set.
        // For simplicity in this task, assuming standard flow.
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get All Sales
// @route   GET /api/sales
// @access  Private (Admin/Pharmacist)
const getSales = async (req, res) => {
    try {
        const sales = await Sales.find({})
            .populate('processedBy', 'username')
            .sort({ saleDate: -1 });
        res.json(sales);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get Daily Sales Report (default: last 7 days or query date)
// @route   GET /api/sales/report/daily
// @access  Private (Admin)
const getDailySalesReport = async (req, res) => {
    try {
        const report = await Sales.aggregate([
            {
                $match: {
                    status: 'Completed' // Only count completed sales
                }
            },
            {
                $group: {
                    _id: { $dateToString: { format: "%Y-%m-%d", date: "$saleDate" } },
                    totalSales: { $sum: "$grandTotal" },
                    count: { $sum: 1 }
                }
            },
            { $sort: { _id: -1 } }, // Newest first
            { $limit: 30 } // Last 30 days
        ]);
        res.json(report);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get Total Revenue
// @route   GET /api/sales/report/revenue
// @access  Private (Admin)
const getTotalRevenue = async (req, res) => {
    try {
        const revenue = await Sales.aggregate([
            { $match: { status: 'Completed' } },
            {
                $group: {
                    _id: null,
                    totalRevenue: { $sum: "$grandTotal" },
                    totalTax: { $sum: { $ifNull: ["$taxAmount", 0] } }
                }
            }
        ]);
        res.json(revenue[0] || { totalRevenue: 0, totalTax: 0 });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get Medicine Wise Sales Analysis
// @route   GET /api/sales/report/medicines
// @access  Private (Admin)
const getMedicineSalesAnalysis = async (req, res) => {
    try {
        const analysis = await Sales.aggregate([
            { $match: { status: 'Completed' } },
            { $unwind: "$items" },
            {
                $group: {
                    _id: "$items.medicineName", // Group by name (or medicine ID)
                    totalQuantitySold: { $sum: "$items.quantity" },
                    totalRevenueGenerated: { $sum: "$items.subtotal" }
                }
            },
            { $sort: { totalQuantitySold: -1 } } // Best sellers first
        ]);
        res.json(analysis);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createSale,
    getSales,
    getDailySalesReport,
    getTotalRevenue,
    getMedicineSalesAnalysis
};
