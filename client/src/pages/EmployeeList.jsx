import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Search, Edit, Trash2, UserPlus, SlidersHorizontal, Download, ChevronLeft, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { API_URL } from '../config';

const EmployeeList = () => {
  const { user } = useContext(AuthContext);
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [loading, setLoading] = useState(true);
  
  // Pagination State
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalEmployees, setTotalEmployees] = useState(0);

  const fetchEmployees = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      let url = `${API_URL}/employees`;
      const params = new URLSearchParams();
      if (search) params.append('q', search);
      if (department) params.append('department', department);
      params.append('page', page);
      params.append('limit', 10);
      url += `?${params.toString()}`;
      
      const { data } = await axios.get(url, config);
      setEmployees(data.data);
      setTotalPages(data.totalPages);
      setTotalEmployees(data.totalEmployees);
    } catch (error) {
      toast.error('Failed to fetch employees');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchEmployees();
  }, [user, search, department, page]);

  // Reset to page 1 on search or filter change
  useEffect(() => {
    setPage(1);
  }, [search, department]);

  const handleDelete = async (id) => {
    if (user.role !== 'admin') {
      return toast.error('You are not authorized to delete employees. Admin access required.');
    }
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        await axios.delete(`${API_URL}/employees/${id}`, config);
        toast.success('Employee deleted');
        fetchEmployees();
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to delete');
      }
    }
  };

  const exportCSV = () => {
    if (employees.length === 0) return toast.error('No data to export');
    
    const headers = ['Name', 'Email', 'Department', 'Skills', 'Performance Score', 'Experience (Years)'];
    const csvRows = [headers.join(',')];
    
    employees.forEach(emp => {
      const row = [
        `"${emp.name}"`,
        `"${emp.email}"`,
        `"${emp.department}"`,
        `"${emp.skills.join('; ')}"`,
        emp.performanceScore,
        emp.experience
      ];
      csvRows.push(row.join(','));
    });
    
    const csvData = csvRows.join('\n');
    const blob = new Blob([csvData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', 'employees_report.csv');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    toast.success('Report Downloaded!');
  };

  return (
    <div className="font-['Outfit'] animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Employee Directory</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage and view all {totalEmployees} company employees.</p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button onClick={exportCSV} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 px-4 py-2.5 rounded-xl shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center gap-2 font-medium">
            <Download size={18} /> Export CSV
          </button>
          <Link to="/employees/new" className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-5 py-2.5 rounded-xl shadow-md shadow-blue-500/20 hover:from-blue-700 hover:to-blue-600 transition-all flex items-center gap-2 font-medium flex-1 md:flex-none justify-center">
            <UserPlus size={18} /> Add Employee
          </Link>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 p-2 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 mb-6 flex flex-col sm:flex-row gap-2 items-center">
        <div className="flex-1 relative w-full">
          <Search className="absolute left-4 top-3 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search by name or skill..." 
            className="w-full pl-12 pr-4 py-3 bg-transparent border-none text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-0"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="h-8 w-px bg-slate-200 dark:bg-slate-700 hidden sm:block"></div>
        <div className="relative w-full sm:w-auto min-w-[200px] flex items-center px-2">
          <SlidersHorizontal className="absolute left-4 text-slate-400" size={18} />
          <select 
            className="w-full pl-10 pr-10 py-3 bg-transparent border-none text-slate-600 dark:text-slate-300 font-medium cursor-pointer focus:outline-none appearance-none"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          >
            <option value="">All Departments</option>
            <option value="Engineering">Engineering</option>
            <option value="HR">HR</option>
            <option value="Sales">Sales</option>
            <option value="Marketing">Marketing</option>
            <option value="Design">Design</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <>
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-700 text-slate-500 dark:text-slate-400 uppercase text-xs font-bold tracking-wider">
                    <th className="p-4 pl-6">Name & Email</th>
                    <th className="p-4">Department</th>
                    <th className="p-4">Performance</th>
                    <th className="p-4 pr-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                  {employees.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="p-12 text-center text-slate-500 dark:text-slate-400">
                        <div className="flex flex-col items-center justify-center">
                          <Search className="text-slate-300 dark:text-slate-600 mb-3" size={48} />
                          <p className="text-lg font-medium text-slate-600 dark:text-slate-300">No employees found</p>
                          <p className="text-sm">Try adjusting your search filters.</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    employees.map((emp) => (
                      <tr key={emp._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/50 transition-colors group">
                        <td className="p-4 pl-6">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                              {emp.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 transition-colors">{emp.name}</p>
                              <p className="text-sm text-slate-500 dark:text-slate-400">{emp.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600">
                            {emp.department}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <span className={`inline-flex items-center justify-center w-12 py-1 rounded-full text-xs font-bold ${
                              emp.performanceScore >= 80 ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' : 
                              emp.performanceScore >= 50 ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400' : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                            }`}>
                              {emp.performanceScore}
                            </span>
                          </div>
                        </td>
                        <td className="p-4 pr-6 text-right">
                          <div className="flex justify-end gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                            <Link to={`/employees/edit/${emp._id}`} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-slate-700 rounded-lg transition-colors" title="Edit">
                              <Edit size={18} />
                            </Link>
                            {user?.role === 'admin' && (
                              <button onClick={() => handleDelete(emp._id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-slate-700 rounded-lg transition-colors" title="Delete">
                                <Trash2 size={18} />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            
            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="border-t border-slate-100 dark:border-slate-700 p-4 flex items-center justify-between">
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  Showing page {page} of {totalPages}
                </span>
                <div className="flex items-center gap-2">
                  <button 
                    disabled={page === 1}
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    className="p-2 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button 
                    disabled={page === totalPages}
                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                    className="p-2 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default EmployeeList;
