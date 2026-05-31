import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [filterCategory, setFilterCategory] = useState('All');
  
  // Date picker state - aaj ni date default set kari
  const [filterDate, setFilterDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/expenses');
      setExpenses(res.data);
    } catch (err) { console.error(err); }
  };

  const addExpense = async () => {
    if (!title || !amount) return;
    const newExp = { title, amount: Number(amount), category, date: new Date() };
    await axios.post('http://localhost:5000/api/expenses', newExp);
    fetchExpenses();
    setTitle(''); setAmount('');
  };

  const deleteExpense = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/expenses/${id}`);
      fetchExpenses();
    } catch (err) { console.error(err); }
  };

  // Filter Logic: Date compare karva mate
  const filteredData = expenses.filter(e => {
    const matchesCategory = filterCategory === 'All' || e.category === filterCategory;
    const expenseDate = new Date(e.date).toISOString().split('T')[0];
    return matchesCategory && expenseDate === filterDate;
  });

  const total = filteredData.reduce((sum, e) => sum + e.amount, 0);
  const chartData = filteredData.map(e => ({ name: e.title, value: e.amount }));

  return (
    <div className="p-5 bg-gray-100 min-h-screen">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold text-center mb-6">Smart Expense Tracker</h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-blue-600 text-white p-4 rounded-lg shadow">
            <p>Total Expenses</p>
            <h3 className="text-2xl font-bold">₹{total}</h3>
          </div>
          <div className="bg-green-600 text-white p-4 rounded-lg shadow">
            <p>Total Transactions</p>
            <h3 className="text-2xl font-bold">{filteredData.length}</h3>
          </div>
        </div>

        {/* Inputs */}
        <div className="flex flex-wrap gap-2 mb-6">
          <input className="border p-2 rounded flex-1" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <input className="border p-2 rounded w-24" type="number" placeholder="Amt" value={amount} onChange={(e) => setAmount(e.target.value)} />
          <select className="border p-2 rounded" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="Food">Food</option><option value="Transport">Transport</option><option value="Shopping">Shopping</option>
          </select>
          <button className="bg-indigo-600 text-white px-4 rounded" onClick={addExpense}>Add</button>
        </div>

        {/* Filters: Category + Calendar */}
        <div className="flex gap-4 mb-4">
          <select onChange={(e) => setFilterCategory(e.target.value)} className="border p-2 rounded">
            <option value="All">All Categories</option>
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Shopping">Shopping</option>
          </select>
          
          <input 
            type="date" 
            className="border p-2 rounded" 
            value={filterDate} 
            onChange={(e) => setFilterDate(e.target.value)} 
          />
        </div>

        {/* Graph Section */}
        <div style={{ width: '100%', height: 300, backgroundColor: '#f9fafb', borderRadius: '8px' }}>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#8884d8" label>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={['#4F46E5', '#10B981', '#F59E0B'][index % 3]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500">No Data for this date</div>
          )}
        </div>

        {/* List */}
        <ul className="mt-5">
          {filteredData.map(e => (
            <li key={e._id} className="border-b py-3 flex justify-between items-center hover:bg-gray-50 transition">
              <div>
                <p className="font-semibold">{e.title}</p>
                <p className="text-xs text-gray-500">{new Date(e.date).toLocaleDateString()} • {e.category}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-bold text-red-600">- ₹{e.amount}</span>
                <button className="text-red-500 hover:text-red-700" onClick={() => deleteExpense(e._id)}>🗑️</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;