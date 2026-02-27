const express = require('express');
const router = express.Router();
const {
    getMedicines,
    getMedicineById,
    addMedicine,
    updateMedicine,
    deleteMedicine,
    searchMedicine,
    getExpiredMedicines,
    getLowStockMedicines
} = require('../controllers/medicineController');
const { protect, authorize } = require('../middlewares/authMiddleware');

// Public or Protected routes? Usually Protected.
// Assuming all routes need authentication.

router.route('/')
    .get(protect, getMedicines)
    .post(protect, authorize('admin', 'pharmacist'), addMedicine);

// Specialized search routes must come BEFORE /:id to avoid grabbing 'search' as an ID
router.get('/search', protect, searchMedicine);
router.get('/status/expired', protect, getExpiredMedicines);
router.get('/status/low-stock', protect, getLowStockMedicines);

router.route('/:id')
    .get(protect, getMedicineById)
    .put(protect, authorize('admin', 'pharmacist'), updateMedicine)
    .delete(protect, authorize('admin'), deleteMedicine);

module.exports = router;
