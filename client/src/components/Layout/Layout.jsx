import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import '../../styles/layout.css';

const Layout = () => {
    return (
        <div className="app-layout">
            <Sidebar />
            <main className="main-content">
                <header className="top-header">
                    <h2>Welcome, Admin</h2>
                    <div className="user-profile">
                        <span className="user-name">Administrator</span>
                        <div className="user-avatar">AD</div>
                    </div>
                </header>
                <div className="page-content">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Layout;
