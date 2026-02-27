const express = require('express');
const router = express.Router();
const {
    createSale,
    getSales,
    getDailySalesReport,
    getTotalRevenue,
    getMedicineSalesAnalysis
} = require('../controllers/salesController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.get('/report/daily', protect, authorize('admin'), getDailySalesReport);
router.get('/report/revenue', protect, authorize('admin'), getTotalRevenue);
router.get('/report/medicines', protect, authorize('admin'), getMedicineSalesAnalysis);

router.route('/')
    .post(protect, authorize('admin', 'pharmacist'), createSale)
    .get(protect, getSales);

module.exports = router;
