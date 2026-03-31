import React, { useContext } from 'react';
import Sidebar from './Sidebar';
import { AuthContext } from '../context/AuthContext';
import { Navigate, Outlet } from 'react-router-dom';

const SaaSLayout = () => {
    const { user, loading } = useContext(AuthContext);

    if (loading) return <div className="min-h-screen flex items-center justify-center bg-slate-50 font-black text-slate-800 text-3xl animate-pulse">Initializing Career Intelligence...</div>;
    
    if (!user) return <Navigate to="/login" replace />;

    return (
        <div className="flex bg-slate-50 min-h-screen font-sans antialiased overflow-hidden">
            <Sidebar />
            <main className="flex-grow h-screen overflow-y-auto relative scroll-smooth bg-slate-50">
                <div className="absolute top-0 right-0 w-full h-80 bg-gradient-to-b from-blue-100/30 to-transparent pointer-events-none"></div>
                <div className="p-8 lg:p-12 relative z-10">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default SaaSLayout;
