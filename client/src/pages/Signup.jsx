import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Mail, Lock, User, ArrowRight, BrainCircuit } from 'lucide-react';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await signup(name, email, password);
    if (res.success) {
      toast.success('Account created successfully!');
      navigate('/');
    } else {
      toast.error(res.message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0f172a] relative overflow-hidden text-white font-['Outfit']">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-600 rounded-full blur-[120px] opacity-20 animate-pulse"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600 rounded-full blur-[120px] opacity-20 animate-pulse delay-1000"></div>
      
      <div className="z-10 mb-6 flex items-center gap-3 animate-fade-in">
        <div className="bg-gradient-to-br from-pink-500 to-blue-600 p-3 rounded-xl shadow-lg">
          <BrainCircuit size={32} className="text-white" />
        </div>
        <h1 className="text-3xl font-bold tracking-wide">Nexus<span className="text-pink-400">HR</span></h1>
      </div>

      <div className="glass-panel p-10 rounded-2xl w-full max-w-md z-10 animate-slide-up">
        <h2 className="text-3xl font-bold mb-2 text-center text-white">Create Account</h2>
        <p className="text-center text-gray-400 mb-8 text-sm">Join the next generation of HR analytics</p>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative group">
            <User className="absolute left-4 top-3.5 text-gray-400 group-focus-within:text-pink-400 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Full Name"
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700 text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all"
              value={name} onChange={(e) => setName(e.target.value)} required 
            />
          </div>
          <div className="relative group">
            <Mail className="absolute left-4 top-3.5 text-gray-400 group-focus-within:text-blue-400 transition-colors" size={20} />
            <input 
              type="email" 
              placeholder="Email Address"
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
              value={email} onChange={(e) => setEmail(e.target.value)} required 
            />
          </div>
          <div className="relative group">
            <Lock className="absolute left-4 top-3.5 text-gray-400 group-focus-within:text-purple-400 transition-colors" size={20} />
            <input 
              type="password" 
              placeholder="Password"
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
              value={password} onChange={(e) => setPassword(e.target.value)} required minLength="6"
            />
          </div>
          <button type="submit" className="w-full bg-gradient-to-r from-pink-600 to-blue-600 hover:from-pink-500 hover:to-blue-500 p-3.5 rounded-xl font-semibold shadow-lg shadow-pink-500/30 flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02] active:scale-[0.98]">
            Sign Up <ArrowRight size={18} />
          </button>
        </form>
        <p className="mt-8 text-center text-gray-400 text-sm">
          Already have an account? <Link to="/login" className="text-pink-400 hover:text-pink-300 font-medium hover:underline transition-colors">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
