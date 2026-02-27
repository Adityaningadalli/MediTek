import React, { useState } from 'react';
import { FaPlus, FaPrint, FaSave } from 'react-icons/fa';

const Billing = () => {
    const [items, setItems] = useState([
        { id: 1, name: 'Paracetamol 500mg', qty: 2, price: 15, total: 30 },
        { id: 2, name: 'Vitamin C', qty: 1, price: 90, total: 90 },
    ]);

    const totalAmount = items.reduce((sum, item) => sum + item.total, 0);

    return (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>

            {/* Left: Product Selection */}
            <div className="flex-col gap-4">
                <h1 className="page-title">New Invoice</h1>
                <div className="card">
                    <div className="form-group">
                        <label className="form-label">Search Medicine to Add</label>
                        <div className="flex gap-4">
                            <input type="text" className="form-input" placeholder="Type medicine name..." />
                            <button className="btn btn-primary"><FaPlus /> Add</button>
                        </div>
                    </div>
                </div>

                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Medicine</th>
                                <th>Qty</th>
                                <th>Price</th>
                                <th>Total</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.name}</td>
                                    <td>
                                        <input type="number" defaultValue={item.qty} style={{ width: '60px', padding: '4px' }} />
                                    </td>
                                    <td>₹{item.price}</td>
                                    <td>₹{item.total}</td>
                                    <td><button className="text-danger">Remove</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Right: Bill Summary */}
            <div>
                <div className="card" style={{ position: 'sticky', top: '90px' }}>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                        Bill Summary
                    </h2>

                    <div className="flex justify-between" style={{ marginBottom: '1rem' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>Subtotal</span>
                        <span style={{ fontWeight: 600 }}>₹{totalAmount}</span>
                    </div>
                    <div className="flex justify-between" style={{ marginBottom: '1rem' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>GST (18%)</span>
                        <span style={{ fontWeight: 600 }}>₹{(totalAmount * 0.18).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between" style={{ marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: 700 }}>
                        <span>Total</span>
                        <span style={{ color: 'var(--primary-color)' }}>₹{(totalAmount * 1.18).toFixed(2)}</span>
                    </div>

                    <div className="flex-col gap-4">
                        <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                            <FaPrint /> Print Invoice
                        </button>
                        <button className="btn" style={{ width: '100%', justifyContent: 'center', background: '#e5e7eb' }}>
                            <FaSave /> Save as Draft
                        </button>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Billing;
