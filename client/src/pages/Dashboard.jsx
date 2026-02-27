import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line
} from 'recharts';
import { FaPills, FaRupeeSign, FaExclamationTriangle, FaClipboardList } from 'react-icons/fa';
import '../../styles/dashboard.css';

const Dashboard = () => {
    // Dummy Data
    const stats = [
        { title: 'Total Medicines', value: '2,450', icon: <FaPills />, color: 'blue' },
        { title: 'Total Sales', value: '₹ 1,24,500', icon: <FaRupeeSign />, color: 'green' },
        { title: 'Low Stock', value: '12 Items', icon: <FaExclamationTriangle />, color: 'orange' },
        { title: 'Orders Today', value: '45', icon: <FaClipboardList />, color: 'red' },
    ];

    const salesData = [
        { name: 'Mon', sales: 4000 },
        { name: 'Tue', sales: 3000 },
        { name: 'Wed', sales: 5000 },
        { name: 'Thu', sales: 2780 },
        { name: 'Fri', sales: 1890 },
        { name: 'Sat', sales: 6390 },
        { name: 'Sun', sales: 3490 },
    ];

    return (
        <div className="dashboard-container">
            {/* Stats Grid */}
            <div className="stats-grid">
                {stats.map((stat, index) => (
                    <div key={index} className="stat-card">
                        <div className="stat-info">
                            <h3>{stat.title}</h3>
                            <p className="stat-value">{stat.value}</p>
                        </div>
                        <div className={`stat-icon-container stat-icon-${stat.color}`}>
                            {stat.icon}
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Section */}
            <div className="charts-section">
                <div className="chart-card">
                    <div className="chart-header">
                        <h3>Weekly Sales Overview</h3>
                    </div>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart data={salesData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} />
                                <Tooltip
                                    cursor={{ fill: 'rgba(0,0,0,0.05)' }}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                />
                                <Bar dataKey="sales" fill="#2563EB" radius={[4, 4, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="recent-activity">
                    <div className="chart-header">
                        <h3>Recent Sales</h3>
                    </div>
                    <ul className="recent-list">
                        <li className="recent-item">
                            <div className="recent-info">
                                <span className="recent-title">Paracetamol 500mg</span>
                                <span className="recent-time">2 mins ago</span>
                            </div>
                            <span className="recent-amount">+ ₹120</span>
                        </li>
                        <li className="recent-item">
                            <div className="recent-info">
                                <span className="recent-title">Amoxicillin</span>
                                <span className="recent-time">15 mins ago</span>
                            </div>
                            <span className="recent-amount">+ ₹340</span>
                        </li>
                        <li className="recent-item">
                            <div className="recent-info">
                                <span className="recent-title">Vitamin C</span>
                                <span className="recent-time">45 mins ago</span>
                            </div>
                            <span className="recent-amount">+ ₹90</span>
                        </li>
                        <li className="recent-item">
                            <div className="recent-info">
                                <span className="recent-title">Cough Syrup</span>
                                <span className="recent-time">1 hr ago</span>
                            </div>
                            <span className="recent-amount">+ ₹150</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
