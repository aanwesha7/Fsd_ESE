import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, UserPlus, BrainCircuit } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const links = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Employees', path: '/employees', icon: <Users size={20} /> },
    { name: 'Add Employee', path: '/employees/new', icon: <UserPlus size={20} /> },
    { name: 'AI Insights', path: '/ai-insights', icon: <BrainCircuit size={20} /> },
  ];

  return (
    <div className="w-64 bg-[#1e293b] dark:bg-slate-900 text-white min-h-screen p-5 flex flex-col border-r border-slate-800 font-['Outfit'] shadow-xl z-20 transition-colors">
      <div className="text-2xl font-bold mb-10 mt-2 px-2 flex items-center gap-3">
        <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-lg shadow-lg">
          <BrainCircuit size={24} className="text-white" />
        </div>
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          NexusHR
        </span>
      </div>
      <nav className="flex-1">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-3">Main Menu</p>
        <ul className="space-y-2">
          {links.map((link) => {
            const isActive = location.pathname === link.path || (link.path !== '/' && location.pathname.startsWith(link.path));
            return (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-300 ${
                    isActive 
                      ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md shadow-blue-500/20 translate-x-1' 
                      : 'text-slate-400 hover:bg-slate-800 dark:hover:bg-slate-800/50 hover:text-white hover:translate-x-1'
                  }`}
                >
                  <div className={`${isActive ? 'opacity-100' : 'opacity-70'}`}>
                    {link.icon}
                  </div>
                  <span className="font-medium">{link.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      
      {/* Decorative gradient blob at bottom of sidebar */}
      <div className="mt-auto pt-8">
        <div className="p-4 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500 rounded-full blur-[30px] opacity-20"></div>
          <p className="text-xs text-slate-400 mb-2 font-medium">System Status</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-sm font-semibold text-white">All Systems Operational</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
