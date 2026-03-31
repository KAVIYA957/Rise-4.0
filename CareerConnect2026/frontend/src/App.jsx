import React, { Component } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Jobs from './pages/Jobs';
import JobDetails from './pages/JobDetails';

import Dashboard from './pages/Dashboard';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import InterviewSimulator from './pages/InterviewSimulator';
import SkillInsights from './pages/SkillInsights';
import SkillGalaxy from './pages/SkillGalaxy';
import ApplicationTracking from './pages/ApplicationTracking';
import Profile from './pages/Profile';
import CareerRoadmap from './pages/CareerRoadmap';
import DemoGuide from './components/DemoGuide';
import SaaSLayout from './components/SaaSLayout';
import { AnimatePresence, motion } from 'framer-motion';

const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -15 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
    className="w-full flex flex-col min-h-full"
  >
    {children}
  </motion.div>
);

// Simple Error Boundary to catch and display crashes
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="p-20 text-center bg-slate-50 min-h-screen flex flex-col items-center justify-center">
          <h1 className="text-4xl font-black text-rose-600 mb-4">Neural Process Crash</h1>
          <p className="text-slate-600 mb-8 max-w-md">The intelligence engine encountered an unexpected vector anomaly and had to halt.</p>
          <pre className="bg-slate-900 text-white p-6 rounded-3xl text-xs overflow-auto max-w-2xl text-left font-mono mb-8">
            {this.state.error?.toString()}
          </pre>
          <button onClick={() => window.location.reload()} className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black uppercase text-xs tracking-widest shadow-2xl">Re-Initiate Nexus</button>
        </div>
      );
    }
    return this.props.children;
  }
}

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Public Routes with Navbar */}
        <Route element={<><Navbar /><main className="flex-grow"><Outlet /></main><Footer /></>}>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<PageWrapper><Landing /></PageWrapper>} />
          <Route path="/login" element={<PageWrapper><Login /></PageWrapper>} />
          <Route path="/register" element={<PageWrapper><Register /></PageWrapper>} />
        </Route>

        {/* Protected SaaS Routes with Sidebar */}
        <Route element={<SaaSLayout />}>
          <Route path="/dashboard" element={<PageWrapper><Dashboard /></PageWrapper>} />
          <Route path="/analyzer" element={<PageWrapper><ResumeAnalyzer /></PageWrapper>} />
          <Route path="/jobs" element={<PageWrapper><Jobs /></PageWrapper>} />
          <Route path="/jobs/:id" element={<PageWrapper><JobDetails /></PageWrapper>} />
          <Route path="/practice" element={<PageWrapper><InterviewSimulator /></PageWrapper>} />
          <Route path="/insights" element={<PageWrapper><SkillInsights /></PageWrapper>} />
          <Route path="/career-map" element={<PageWrapper><SkillGalaxy /></PageWrapper>} />
          <Route path="/profile" element={<PageWrapper><Profile /></PageWrapper>} />
          <Route path="/career-roadmap" element={<PageWrapper><CareerRoadmap /></PageWrapper>} />
          <Route path="/tracking/:status" element={<PageWrapper><ApplicationTracking /></PageWrapper>} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <ErrorBoundary>
        <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
          <AnimatedRoutes />
          <DemoGuide />
        </div>
      </ErrorBoundary>
    </Router>
  );
}

export default App;
