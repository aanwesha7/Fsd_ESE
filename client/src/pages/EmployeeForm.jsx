import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Save, X } from 'lucide-react';

const EmployeeForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: 'Engineering',
    skills: '',
    performanceScore: 0,
    experience: 0
  });

  useEffect(() => {
    if (isEdit) {
      const fetchEmployee = async () => {
        try {
          const config = { headers: { Authorization: `Bearer ${user.token}` } };
          const { data } = await axios.get(`http://localhost:5000/api/employees/${id}`, config);
          setFormData({
            name: data.name,
            email: data.email,
            department: data.department,
            skills: data.skills.join(', '),
            performanceScore: data.performanceScore,
            experience: data.experience
          });
        } catch (error) {
          toast.error('Failed to fetch employee details');
          navigate('/employees');
        }
      };
      fetchEmployee();
    }
  }, [id, isEdit, user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      
      const payload = {
        ...formData,
        skills: formData.skills.split(',').map(s => s.trim()).filter(Boolean)
      };

      if (isEdit) {
        await axios.put(`http://localhost:5000/api/employees/${id}`, payload, config);
        toast.success('Employee updated successfully');
      } else {
        await axios.post('http://localhost:5000/api/employees', payload, config);
        toast.success('Employee created successfully');
      }
      navigate('/employees');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save employee');
    }
  };

  const inputClasses = "w-full border border-slate-200 dark:border-slate-700 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-800 transition-all";
  const labelClasses = "block text-slate-600 dark:text-slate-400 font-medium mb-1.5 text-sm";

  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 animate-fade-in font-['Outfit']">
      <div className="flex items-center gap-3 mb-8 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
          {isEdit ? <Save size={20} /> : <span className="font-bold text-xl">+</span>}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">{isEdit ? 'Edit Employee' : 'Add New Employee'}</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Fill in the details below to save the employee record.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className={labelClasses}>Full Name</label>
          <input type="text" className={inputClasses} placeholder="John Doe"
            value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
        </div>
        
        <div>
          <label className={labelClasses}>Email Address</label>
          <input type="email" className={inputClasses} placeholder="john@company.com"
            value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
        </div>
        
        <div>
          <label className={labelClasses}>Department</label>
          <select className={`${inputClasses} appearance-none cursor-pointer`}
            value={formData.department} onChange={(e) => setFormData({...formData, department: e.target.value})}>
            <option value="Engineering">Engineering</option>
            <option value="HR">HR</option>
            <option value="Sales">Sales</option>
            <option value="Marketing">Marketing</option>
            <option value="Design">Design</option>
          </select>
        </div>
        
        <div>
          <label className={labelClasses}>Skills <span className="text-slate-400 font-normal">(comma separated)</span></label>
          <input type="text" className={inputClasses}
            placeholder="e.g. React, Node.js, Python"
            value={formData.skills} onChange={(e) => setFormData({...formData, skills: e.target.value})} />
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className={labelClasses}>Performance Score <span className="text-slate-400 font-normal">(0-100)</span></label>
            <input type="number" min="0" max="100" className={inputClasses}
              value={formData.performanceScore} onChange={(e) => setFormData({...formData, performanceScore: e.target.value})} />
          </div>
          <div>
            <label className={labelClasses}>Experience <span className="text-slate-400 font-normal">(Years)</span></label>
            <input type="number" min="0" className={inputClasses}
              value={formData.experience} onChange={(e) => setFormData({...formData, experience: e.target.value})} required />
          </div>
        </div>
        
        <div className="pt-6 flex justify-end gap-3 border-t border-slate-100 dark:border-slate-800 mt-6">
          <button type="button" onClick={() => navigate('/employees')} className="px-5 py-2.5 text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-800 dark:hover:text-white rounded-xl transition-all flex items-center gap-2 font-medium">
            <X size={18} /> Cancel
          </button>
          <button type="submit" className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 shadow-md shadow-blue-500/20 text-white rounded-xl transition-all flex items-center gap-2 font-medium">
            <Save size={18} /> {isEdit ? 'Update Record' : 'Save Employee'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EmployeeForm;
