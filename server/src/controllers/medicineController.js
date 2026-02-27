const Medicine = require('../models/Medicine');

// @desc    Get all medicines
// @route   GET /api/medicines
// @access  Private
const getMedicines = async (req, res) => {
    try {
        const medicines = await Medicine.find({}).sort({ name: 1 });
        res.json(medicines);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get medicine by ID
// @route   GET /api/medicines/:id
// @access  Private
const getMedicineById = async (req, res) => {
    try {
        const medicine = await Medicine.findById(req.params.id);
        if (medicine) {
            res.json(medicine);
        } else {
            res.status(404).json({ message: 'Medicine not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add a medicine
// @route   POST /api/medicines
// @access  Private/Admin/Pharmacist
const addMedicine = async (req, res) => {
    const {
        name,
        genericName,
        category,
        batchNumber,
        manufacturer,
        price,
        stockQuantity,
        expiryDate
    } = req.body;

    try {
        const medicine = new Medicine({
            name,
            genericName,
            category,
            batchNumber,
            manufacturer,
            price,
            stockQuantity,
            expiryDate
        });

        const createdMedicine = await medicine.save();
        res.status(201).json(createdMedicine);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update a medicine
// @route   PUT /api/medicines/:id
// @access  Private/Admin/Pharmacist
const updateMedicine = async (req, res) => {
    const {
        name,
        genericName,
        category,
        batchNumber,
        manufacturer,
        price,
        stockQuantity,
        expiryDate
    } = req.body;

    try {
        const medicine = await Medicine.findById(req.params.id);

        if (medicine) {
            medicine.name = name || medicine.name;
            medicine.genericName = genericName || medicine.genericName;
            medicine.category = category || medicine.category;
            medicine.batchNumber = batchNumber || medicine.batchNumber;
            medicine.manufacturer = manufacturer || medicine.manufacturer;
            medicine.price = price !== undefined ? price : medicine.price;
            medicine.stockQuantity = stockQuantity !== undefined ? stockQuantity : medicine.stockQuantity;
            medicine.expiryDate = expiryDate || medicine.expiryDate;

            const updatedMedicine = await medicine.save();
            res.json(updatedMedicine);
        } else {
            res.status(404).json({ message: 'Medicine not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete a medicine
// @route   DELETE /api/medicines/:id
// @access  Private/Admin
const deleteMedicine = async (req, res) => {
    try {
        const medicine = await Medicine.findById(req.params.id);

        if (medicine) {
            await medicine.deleteOne(); // or findByIdAndDelete
            res.json({ message: 'Medicine removed' });
        } else {
            res.status(404).json({ message: 'Medicine not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Search medicines entirely by name
// @route   GET /api/medicines/search?query=name
// @access  Private
const searchMedicine = async (req, res) => {
    const query = req.query.query;
    try {
        // Regex search, case insensitive
        const medicines = await Medicine.find({
            name: { $regex: query, $options: 'i' }
        });
        res.json(medicines);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get expired medicines
// @route   GET /api/medicines/status/expired
// @access  Private
const getExpiredMedicines = async (req, res) => {
    try {
        const today = new Date();
        const medicines = await Medicine.find({ expiryDate: { $lt: today } });
        res.json(medicines);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get low stock medicines
// @route   GET /api/medicines/status/low-stock
// @access  Private
const getLowStockMedicines = async (req, res) => {
    try {
        // Assuming low stock is < 10 (as defined in Model virtual, but we query DB directly here)
        const medicines = await Medicine.find({ stockQuantity: { $lt: 10 } });
        res.json(medicines);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getMedicines,
    getMedicineById,
    addMedicine,
    updateMedicine,
    deleteMedicine,
    searchMedicine,
    getExpiredMedicines,
    getLowStockMedicines
};
