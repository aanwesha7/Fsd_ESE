import { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Sparkles, Medal, UserCheck, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

const AiInsights = () => {
  const { user } = useContext(AuthContext);
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [departmentForRanking, setDepartmentForRanking] = useState('');
  
  const [recommendation, setRecommendation] = useState('');
  const [ranking, setRanking] = useState('');
  const [loadingRec, setLoadingRec] = useState(false);
  const [loadingRank, setLoadingRank] = useState(false);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/employees?limit=1000', {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setEmployees(data.data || data);
      } catch (error) {
        console.error('Failed to fetch employees');
      }
    };
    if (user) fetchEmployees();
  }, [user]);

  const handleGetRecommendation = async () => {
    if (!selectedEmployee) return toast.error('Select an employee first');
    setLoadingRec(true);
    setRecommendation('');
    try {
      const { data } = await axios.post('http://localhost:5000/api/ai/recommend', 
        { employeeId: selectedEmployee },
        { headers: { Authorization: `Bearer ${user.token}` }}
      );
      setRecommendation(data.recommendation);
    } catch (error) {
      toast.error('Failed to get recommendation. Check your AI API Key.');
    } finally {
      setLoadingRec(false);
    }
  };

  const handleGetRanking = async () => {
    setLoadingRank(true);
    setRanking('');
    try {
      const { data } = await axios.post('http://localhost:5000/api/ai/rank', 
        { department: departmentForRanking },
        { headers: { Authorization: `Bearer ${user.token}` }}
      );
      setRanking(data.rankingResult);
    } catch (error) {
      toast.error('Failed to get ranking. Check your AI API Key.');
    } finally {
      setLoadingRank(false);
    }
  };

  return (
    <div className="font-['Outfit'] animate-fade-in space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg shadow-purple-500/30">
          <Sparkles className="text-white" size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">AI-Powered Insights</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Leverage artificial intelligence to optimize your workforce.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recommendation Section */}
        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col h-full relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-indigo-500/20 transition-all"></div>
          
          <div className="flex items-center gap-3 mb-4 relative z-10">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-900/30 rounded-lg text-indigo-600 dark:text-indigo-400">
              <UserCheck size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">Employee Feedback</h3>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 relative z-10">Generate personalized HR recommendations for training, promotion, or improvement based on the employee's profile.</p>
          
          <div className="flex flex-col sm:flex-row gap-3 mb-6 relative z-10">
            <select 
              className="flex-1 border border-slate-200 dark:border-slate-600 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-700 appearance-none cursor-pointer"
              value={selectedEmployee} onChange={(e) => setSelectedEmployee(e.target.value)}
            >
              <option value="">Select an employee...</option>
              {employees.map(emp => (
                <option key={emp._id} value={emp._id}>{emp.name} ({emp.department})</option>
              ))}
            </select>
            <button 
              onClick={handleGetRecommendation} disabled={loadingRec || !selectedEmployee}
              className="bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 transition shadow-md shadow-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[140px] font-medium"
            >
              {loadingRec ? <><Loader2 className="animate-spin mr-2" size={18}/> Analyzing</> : 'Analyze'}
            </button>
          </div>

          {recommendation && (
            <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-700 relative z-10 animate-slide-up">
              <div className="bg-gradient-to-br from-indigo-50 to-slate-50 dark:from-indigo-900/20 dark:to-slate-800 border border-indigo-100 dark:border-indigo-800/50 p-5 rounded-xl text-slate-700 dark:text-slate-300 leading-relaxed text-sm shadow-inner">
                {recommendation}
              </div>
            </div>
          )}
        </div>

        {/* Ranking Section */}
        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col h-full relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-purple-500/20 transition-all"></div>
          
          <div className="flex items-center gap-3 mb-4 relative z-10">
            <div className="p-2 bg-purple-50 dark:bg-purple-900/30 rounded-lg text-purple-600 dark:text-purple-400">
              <Medal size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">Talent Ranking</h3>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 relative z-10">Use AI to objectively rank employees within a department to identify top performers and future leaders.</p>
          
          <div className="flex flex-col sm:flex-row gap-3 mb-6 relative z-10">
            <select 
              className="flex-1 border border-slate-200 dark:border-slate-600 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-700 appearance-none cursor-pointer"
              value={departmentForRanking} onChange={(e) => setDepartmentForRanking(e.target.value)}
            >
              <option value="">All Departments</option>
              <option value="Engineering">Engineering</option>
              <option value="HR">HR</option>
              <option value="Sales">Sales</option>
              <option value="Marketing">Marketing</option>
              <option value="Design">Design</option>
            </select>
            <button 
              onClick={handleGetRanking} disabled={loadingRank}
              className="bg-purple-600 text-white px-6 py-3 rounded-xl hover:bg-purple-700 transition shadow-md shadow-purple-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[140px] font-medium"
            >
              {loadingRank ? <><Loader2 className="animate-spin mr-2" size={18}/> Ranking</> : 'Rank Team'}
            </button>
          </div>

          {ranking && (
            <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-700 relative z-10 animate-slide-up">
              <div className="bg-gradient-to-br from-purple-50 to-slate-50 dark:from-purple-900/20 dark:to-slate-800 border border-purple-100 dark:border-purple-800/50 p-5 rounded-xl text-slate-700 dark:text-slate-300 leading-relaxed text-sm shadow-inner whitespace-pre-wrap">
                {ranking}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AiInsights;
