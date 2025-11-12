import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'framer-motion';
import { Gamepad2, Lock, User, Sparkles, Shield, Zap } from 'lucide-react';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const success = await login(username, password);
    setLoading(false);
    if (success) {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/login-background.png" 
          alt="Gaming Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0a0118]/80 backdrop-blur-sm" />
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/20 to-pink-500/10" />
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 w-full max-w-6xl flex items-center justify-between gap-12">
        {/* Left Side - Branding */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hidden lg:flex flex-1 flex-col"
        >
          <motion.div
            animate={{ 
              y: [0, -10, 0],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="mb-8"
          >
            <Gamepad2 className="w-32 h-32 text-cyan-400 drop-shadow-[0_0_30px_rgba(34,211,238,0.6)] mb-6" />
          </motion.div>
          
          <h1 className="text-7xl font-black mb-6 leading-tight">
            <span className="text-white">Welcome to</span>
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              MSS301 Games
            </span>
          </h1>
          
          <p className="text-2xl text-gray-300 mb-12 leading-relaxed">
            Your ultimate gaming portal. Discover, manage, and enjoy thousands of epic games.
          </p>

          {/* Features */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center space-x-4"
            >
              <div className="p-4 bg-cyan-500/20 rounded-2xl backdrop-blur-sm border border-cyan-400/30">
                <Sparkles className="w-8 h-8 text-cyan-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Discover New Games</h3>
                <p className="text-gray-400">Explore thousands of titles</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-center space-x-4"
            >
              <div className="p-4 bg-purple-500/20 rounded-2xl backdrop-blur-sm border border-purple-400/30">
                <Shield className="w-8 h-8 text-purple-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Secure & Safe</h3>
                <p className="text-gray-400">Your data is protected</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="flex items-center space-x-4"
            >
              <div className="p-4 bg-pink-500/20 rounded-2xl backdrop-blur-sm border border-pink-400/30">
                <Zap className="w-8 h-8 text-pink-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Lightning Fast</h3>
                <p className="text-gray-400">Optimized performance</p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Side - Login Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-auto lg:min-w-[480px]"
        >
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <motion.div
              animate={{ 
                rotate: [0, 5, -5, 0],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="inline-block mb-4"
            >
              <Gamepad2 className="w-20 h-20 text-cyan-400 mx-auto drop-shadow-[0_0_20px_rgba(34,211,238,0.6)]" />
            </motion.div>
            <h2 className="text-4xl font-black bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              MSS301 Games
            </h2>
          </div>

          <div className="bg-gray-900/40 backdrop-blur-2xl border border-cyan-500/30 rounded-3xl p-10 shadow-2xl shadow-cyan-500/20">
            <div className="mb-8">
              <h2 className="text-3xl font-black text-white mb-2">Welcome Back!</h2>
              <p className="text-gray-400">Please login to continue your gaming journey</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Username */}
              <div>
                <label className="block text-gray-300 mb-3 font-semibold text-sm uppercase tracking-wider">Username</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-cyan-400 group-focus-within:text-cyan-300 transition-colors pointer-events-none" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-gray-800/60 border-2 border-cyan-500/30 rounded-xl pl-12 pr-4 py-4 text-white focus:outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/20 transition-all placeholder-gray-500 font-medium"
                    placeholder="Enter your username"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-gray-300 mb-3 font-semibold text-sm uppercase tracking-wider">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-400 group-focus-within:text-purple-300 transition-colors pointer-events-none" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-gray-800/60 border-2 border-purple-500/30 rounded-xl pl-12 pr-4 py-4 text-white focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-500/20 transition-all placeholder-gray-500 font-medium"
                    placeholder="Enter your password"
                    required
                  />
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(34,211,238,0.4)" }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 hover:from-cyan-600 hover:via-purple-600 hover:to-pink-600 text-white font-black py-5 rounded-xl transition-all shadow-lg shadow-cyan-500/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none text-lg relative overflow-hidden group"
              >
                <span className="relative z-10 flex items-center justify-center space-x-2">
                  {loading ? (
                    <>
                      <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Logging in...</span>
                    </>
                  ) : (
                    <>
                      <Gamepad2 className="w-6 h-6" />
                      <span>Login to Play</span>
                    </>
                  )}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />
              </motion.button>
            </form>

            {/* Helper Text */}
            <div className="mt-8 text-center">
              <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-xl">
                <p className="text-gray-400 text-sm mb-1">Demo Credentials</p>
                <p className="text-cyan-300 font-semibold">
                  admin / hashed_pwd_1
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
