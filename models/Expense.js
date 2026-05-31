const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema({
  title: String,
  amount: Number,
  category: { type: String, default: 'General' }, // Aa navi field
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Expense', expenseSchema);