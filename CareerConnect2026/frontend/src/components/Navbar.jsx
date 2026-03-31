import { Link } from 'react-router-dom';
import { Briefcase, User, LogIn, LogOut } from 'lucide-react';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="glass sticky top-0 z-50 w-full px-6 py-4 flex justify-between items-center shadow-sm">
      <Link to="/home" className="flex items-center gap-2 text-2xl font-bold text-blue-600">
        <Briefcase className="w-8 h-8" />
        CareerConnect
      </Link>
      
      <div className="hidden md:flex gap-6 items-center font-medium text-sm text-slate-600">
        <Link to="/home" className="hover:text-blue-600 transition-colors">Home</Link>
        {user && (
          <>
            <Link to="/dashboard" className="hover:text-blue-600 transition-colors">Dashboard</Link>
            <Link to="/analyzer" className="hover:text-blue-600 transition-colors">Analyzer</Link>
            <Link to="/jobs" className="hover:text-blue-600 transition-colors">Jobs</Link>
            <Link to="/practice" className="hover:text-blue-600 transition-colors">Practice</Link>
            <Link to="/insights" className="hover:text-blue-600 transition-colors">Insights</Link>
            <Link to="/career-map" className="hover:text-blue-600 transition-colors">Career Map</Link>
            <Link to="/profile" className="hover:text-blue-600 transition-colors">Profile</Link>
          </>
        )}
        
        {user ? (
          <button onClick={logout} className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-full transition-colors text-slate-700 ml-4 font-bold">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        ) : (
          <div className="flex gap-3">
            <Link to="/login" className="flex items-center gap-2 hover:text-primary transition-colors">
              <LogIn className="w-4 h-4" /> Login
            </Link>
            <Link to="/register" className="flex items-center gap-2 bg-primary text-white hover:bg-blue-600 px-4 py-2 rounded-full transition-colors focus:ring-2 focus:ring-blue-300">
              <User className="w-4 h-4" /> Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
