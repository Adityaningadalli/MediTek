const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        index: true
    },
    genericName: {
        type: String,
        trim: true
    },
    category: {
        type: String,
        required: true,
        trim: true,
        index: true
        // Could also be an Enum or Reference to a Category model if needed later
    },
    batchNumber: {
        type: String,
        required: true
    },
    manufacturer: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    stockQuantity: {
        type: Number,
        required: true,
        min: 0,
        default: 0
    },
    expiryDate: {
        type: Date,
        required: true,
        index: true
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Virtual for Stock Status
medicineSchema.virtual('stockStatus').get(function () {
    if (this.stockQuantity === 0) {
        return 'Out of Stock';
    } else if (this.stockQuantity < 10) { // Threshold for low stock
        return 'Low Stock';
    } else {
        return 'In Stock';
    }
});

// Check if expired
medicineSchema.virtual('isExpired').get(function () {
    return this.expiryDate < new Date();
});

module.exports = mongoose.model('Medicine', medicineSchema);
