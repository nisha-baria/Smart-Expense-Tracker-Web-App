const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    amount: { type: Number, required: true },
    type: { type: String, enum: ['income', 'expense'], required: true },
    category: { type: String, required: true }, // Food, Rent, Salary, Travel, Bills, Shopping etc.
    date: { type: Date, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Transaction', TransactionSchema);