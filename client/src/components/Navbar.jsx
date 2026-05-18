import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { ThemeContext } from '../context/ThemeContext';
import { LogOut, Bell, Search, Sun, Moon } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const location = useLocation();
  
  const getPageTitle = () => {
    switch (location.pathname) {
      case '/': return 'Dashboard Overview';
      case '/employees': return 'Employee Directory';
      case '/employees/new': return 'Add New Employee';
      case '/ai-insights': return 'AI-Powered Insights';
      default: 
        if (location.pathname.includes('/edit/')) return 'Edit Employee';
        return 'Overview';
    }
  };

  return (
    <nav className="bg-white/80 dark:bg-[#1e293b]/80 backdrop-blur-md shadow-sm px-8 py-4 flex justify-between items-center border-b border-gray-100 dark:border-slate-800 sticky top-0 z-10 font-['Outfit'] transition-all">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white tracking-tight">{getPageTitle()}</h1>
      </div>
      
      <div className="flex items-center gap-6">
        {/* Search Bar (Visual Only for Navbar) */}
        <div className="hidden md:flex relative group">
          <Search className="absolute left-3 top-2.5 text-gray-400 dark:text-slate-500 group-hover:text-blue-500 transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Quick search..." 
            className="pl-10 pr-4 py-2 bg-gray-100 dark:bg-slate-800 border-transparent rounded-full text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:bg-white dark:focus:bg-slate-700 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all w-64"
          />
        </div>

        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme}
          className="p-2 text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors rounded-full hover:bg-blue-50 dark:hover:bg-slate-700"
          title="Toggle Dark Mode"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button className="relative p-2 text-gray-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors rounded-full hover:bg-blue-50 dark:hover:bg-slate-700">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-[#1e293b]"></span>
        </button>

        <div className="h-8 w-px bg-gray-200 dark:bg-slate-700"></div>

        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end">
            <span className="font-semibold text-sm text-gray-800 dark:text-white leading-tight">{user?.name}</span>
            <span className="text-xs text-gray-500 dark:text-slate-400 capitalize">{user?.role || 'Administrator'}</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold shadow-md shadow-blue-500/20">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
        </div>

        <button 
          onClick={logout}
          className="flex items-center gap-2 text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 transition-colors bg-slate-50 hover:bg-red-50 dark:bg-slate-800 dark:hover:bg-slate-700 px-4 py-2.5 rounded-xl font-medium border border-slate-100 dark:border-slate-700"
          title="Logout"
        >
          <LogOut size={18} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
