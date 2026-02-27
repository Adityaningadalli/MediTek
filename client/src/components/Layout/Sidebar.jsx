import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
    FaClinicMedical,
    FaChartLine,
    FaPills,
    FaExclamationTriangle,
    FaFileInvoiceDollar,
    FaSignOutAlt,
    FaChartBar
} from 'react-icons/fa';
import '../../styles/layout.css';

const Sidebar = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        // Add logic later
        navigate('/login');
    };

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <FaClinicMedical className="logo-icon" />
                <span className="logo-text">PharmaOne</span>
            </div>

            <nav className="sidebar-nav">
                <NavLink
                    to="/dashboard"
                    className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
                >
                    <FaChartLine className="nav-icon" />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink
                    to="/medicines"
                    className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
                >
                    <FaPills className="nav-icon" />
                    <span>Medicines</span>
                </NavLink>

                <NavLink
                    to="/inventory"
                    className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
                >
                    <FaExclamationTriangle className="nav-icon" />
                    <span>Inventory Alerts</span>
                </NavLink>

                <NavLink
                    to="/billing"
                    className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
                >
                    <FaFileInvoiceDollar className="nav-icon" />
                    <span>Billing</span>
                </NavLink>

                <NavLink
                    to="/reports"
                    className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
                >
                    <FaChartBar className="nav-icon" />
                    <span>Sales Reports</span>
                </NavLink>
            </nav>

            <button className="logout-btn" onClick={handleLogout}>
                <FaSignOutAlt />
                <span>Logout</span>
            </button>
        </aside>
    );
};

export default Sidebar;
