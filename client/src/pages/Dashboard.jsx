import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { API_URL } from '../config';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { Users, TrendingUp, Award, Briefcase, ArrowUpRight, Activity } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [employees, setEmployees] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        // Fetch employees for stats
        const empRes = await axios.get(`${API_URL}/employees`, config);
        setEmployees(empRes.data.data || empRes.data); // Handle pagination structure or old array structure
        
        // Fetch activities
        const actRes = await axios.get(`${API_URL}/activities`, config);
        setActivities(actRes.data);
      } catch (error) {
        console.error('Failed to fetch data', error);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchData();
  }, [user]);

  if (loading) return (
    <div className="flex h-[80vh] items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
    </div>
  );

  const totalEmployees = employees.length;
  const avgScore = employees.length > 0 
    ? Math.round(employees.reduce((acc, emp) => acc + emp.performanceScore, 0) / totalEmployees) 
    : 0;
  
  const deptCounts = employees.reduce((acc, emp) => {
    acc[emp.department] = (acc[emp.department] || 0) + 1;
    return acc;
  }, {});

  const barData = {
    labels: Object.keys(deptCounts),
    datasets: [
      {
        label: 'Employees',
        data: Object.values(deptCounts),
        backgroundColor: 'rgba(59, 130, 246, 0.85)',
        hoverBackgroundColor: 'rgba(37, 99, 235, 1)',
        borderRadius: 8,
        barThickness: 30,
      }
    ]
  };

  const doughnutData = {
    labels: Object.keys(deptCounts),
    datasets: [
      {
        data: Object.values(deptCounts),
        backgroundColor: [
          '#3b82f6', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b'
        ],
        borderWidth: 0,
        hoverOffset: 4,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: { beginAtZero: true, grid: { borderDash: [4, 4], color: '#f1f5f9' }, ticks: { color: '#94a3b8' } },
      x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
    }
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '75%',
    plugins: {
      legend: { position: 'bottom', labels: { usePointStyle: true, padding: 20, color: '#94a3b8' } }
    }
  };

  return (
    <div className="font-['Outfit'] animate-fade-in pb-10">
      
      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform text-slate-800 dark:text-white">
            <Users size={80} />
          </div>
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl shadow-lg shadow-blue-500/30">
              <Users size={22} />
            </div>
            <span className="flex items-center text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-2 py-1 rounded-full"><ArrowUpRight size={14}/> +12%</span>
          </div>
          <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1 relative z-10">Total Employees</h3>
          <p className="text-3xl font-bold text-slate-800 dark:text-white relative z-10">{totalEmployees}</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform text-slate-800 dark:text-white">
            <TrendingUp size={80} />
          </div>
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="p-3 bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-xl shadow-lg shadow-emerald-500/30">
              <TrendingUp size={22} />
            </div>
          </div>
          <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1 relative z-10">Average Score</h3>
          <p className="text-3xl font-bold text-slate-800 dark:text-white relative z-10">{avgScore}<span className="text-xl text-slate-400">/100</span></p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform text-slate-800 dark:text-white">
            <Briefcase size={80} />
          </div>
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-violet-600 text-white rounded-xl shadow-lg shadow-purple-500/30">
              <Briefcase size={22} />
            </div>
          </div>
          <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1 relative z-10">Departments</h3>
          <p className="text-3xl font-bold text-slate-800 dark:text-white relative z-10">{Object.keys(deptCounts).length}</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform text-slate-800 dark:text-white">
            <Award size={80} />
          </div>
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="p-3 bg-gradient-to-br from-amber-400 to-orange-500 text-white rounded-xl shadow-lg shadow-orange-500/30">
              <Award size={22} />
            </div>
          </div>
          <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1 relative z-10">Top Score</h3>
          <p className="text-3xl font-bold text-slate-800 dark:text-white relative z-10">
            {employees.length ? Math.max(...employees.map(e => e.performanceScore)) : 0}
          </p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Charts Column (Takes 2 columns) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Headcount by Department</h3>
            </div>
            <div className="h-[300px] w-full">
              <Bar data={barData} options={chartOptions} />
            </div>
          </div>
          
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col md:flex-row gap-6 items-center">
            <div className="flex-1 w-full">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">Distribution Overview</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">A breakdown of the workforce composition across various departments.</p>
              <div className="h-[200px] w-full relative">
                <Doughnut data={doughnutData} options={doughnutOptions} />
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-[-30px]">
                  <span className="text-3xl font-bold text-slate-800 dark:text-white">{totalEmployees}</span>
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Total</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Activity Log Column */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <Activity className="text-blue-500" size={20}/>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Recent Activity</h3>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto pr-2 relative">
            <div className="absolute left-3 top-2 bottom-2 w-px bg-slate-200 dark:bg-slate-700"></div>
            <div className="space-y-6 relative">
              {activities.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400 pl-8">No recent activities found.</p>
              ) : (
                activities.map((act) => (
                  <div key={act._id} className="relative pl-8 group">
                    <div className="absolute left-0 top-1 w-6 h-6 rounded-full border-4 border-white dark:border-slate-800 bg-blue-500 shadow-sm z-10 group-hover:scale-125 transition-transform"></div>
                    <div>
                      <p className="font-bold text-sm text-slate-800 dark:text-slate-200">{act.action}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{act.description}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-[10px] font-medium px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded uppercase tracking-wider">{act.userName}</span>
                        <span className="text-[10px] text-slate-400">
                          {new Date(act.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
