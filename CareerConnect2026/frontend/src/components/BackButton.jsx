import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const BackButton = ({ fallback = "/dashboard", label }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBack = () => {
    // If the user arrived directly (no history state), navigate to fallback
    if (window.history.length > 2) {
      navigate(-1);
    } else {
      navigate(fallback);
    }
  };

  const displayLabel = label || `Back`;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 mt-6">
      <button 
        onClick={handleBack} 
        className="group inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors font-medium text-sm bg-white hover:bg-slate-50 shadow-sm border border-slate-200 px-4 py-2 rounded-full"
      >
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
        {displayLabel}
      </button>
    </div>
  );
};

export default BackButton;
