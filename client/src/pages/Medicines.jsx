import React from 'react';
import { FaPlus, FaSearch, FaEdit, FaTrash } from 'react-icons/fa';

const Medicines = () => {
    // Dummy Data
    const medicines = [
        { id: 1, name: 'Paracetamol', dosage: '500mg', stock: 1200, category: 'Tablet', price: '₹ 15.00', expiry: '2025-12-01' },
        { id: 2, name: 'Amoxicillin', dosage: '250mg', stock: 500, category: 'Capsule', price: '₹ 45.50', expiry: '2024-08-15' },
        { id: 3, name: 'Cetirizine', dosage: '10mg', stock: 50, category: 'Tablet', price: '₹ 12.00', expiry: '2024-05-20' },
        { id: 4, name: 'Metformin', dosage: '500mg', stock: 800, category: 'Tablet', price: '₹ 22.00', expiry: '2026-01-10' },
        { id: 5, name: 'Ibuprofen', dosage: '400mg', stock: 300, category: 'Tablet', price: '₹ 18.00', expiry: '2025-03-14' },
    ];

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">Medicine Inventory</h1>
                <button className="btn btn-primary">
                    <FaPlus /> Add Medicine
                </button>
            </div>

            <div className="card" style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1, position: 'relative' }}>
                    <FaSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                    <input
                        type="text"
                        placeholder="Search medicines..."
                        className="form-input"
                        style={{ paddingLeft: '2.5rem' }}
                    />
                </div>
                <select className="form-input" style={{ width: '200px' }}>
                    <option>All Categories</option>
                    <option>Tablet</option>
                    <option>Capsule</option>
                    <option>Syrup</option>
                </select>
            </div>

            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Dosage</th>
                            <th>Category</th>
                            <th>Stock</th>
                            <th>Price</th>
                            <th>Expiry Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {medicines.map((med) => (
                            <tr key={med.id}>
                                <td style={{ fontWeight: 500 }}>{med.name}</td>
                                <td>{med.dosage}</td>
                                <td><span className="badge badge-success">{med.category}</span></td>
                                <td>
                                    <span className={med.stock < 100 ? 'text-danger' : ''}>
                                        {med.stock}
                                    </span>
                                </td>
                                <td>{med.price}</td>
                                <td>{med.expiry}</td>
                                <td>
                                    <div className="flex" style={{ gap: '0.5rem' }}>
                                        <button style={{ color: 'var(--primary-color)', padding: '4px' }}>
                                            <FaEdit />
                                        </button>
                                        <button style={{ color: 'var(--danger-color)', padding: '4px' }}>
                                            <FaTrash />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Medicines;
