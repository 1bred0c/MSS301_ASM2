import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Gamepad2, LogOut, Home, PlusCircle, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="bg-gray-900/80 backdrop-blur-2xl border-b border-cyan-500/20 sticky top-0 z-50 shadow-2xl shadow-cyan-500/10"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group relative">
            <motion.div
              animate={{ 
                rotate: [0, 360],
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-2 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"
            />
            <motion.div
              whileHover={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <Gamepad2 className="w-10 h-10 text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.6)]" />
            </motion.div>
            <div className="flex flex-col relative">
              <span className="text-2xl font-black bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                MSS301 GAMES
              </span>
              <div className="flex items-center space-x-1">
                <Sparkles className="w-3 h-3 text-yellow-400" />
                <span className="text-[9px] text-gray-400 uppercase tracking-widest font-bold">Next-Gen Gaming</span>
              </div>
            </div>
          </Link>

          {/* Navigation Links */}
          {isAuthenticated() && (
            <div className="flex items-center space-x-3">
              <Link
                to="/"
                className="flex items-center space-x-2 px-5 py-2.5 text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-xl transition-all border border-transparent hover:border-cyan-500/30 font-semibold group"
              >
                <Home className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>Home</span>
              </Link>
              <Link
                to="/add-game"
                className="flex items-center space-x-2 px-5 py-2.5 text-gray-300 hover:text-purple-400 hover:bg-purple-500/10 rounded-xl transition-all border border-transparent hover:border-purple-500/30 font-semibold group"
              >
                <PlusCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>Add Game</span>
              </Link>
            </div>
          )}

          {/* User Info */}
          {isAuthenticated() && (
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3 px-5 py-2.5 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 backdrop-blur-sm rounded-xl border border-cyan-500/30">
                <div className="flex flex-col items-end">
                  <span className="text-gray-400 text-xs font-medium">Welcome back,</span>
                  <span className="text-cyan-300 font-bold text-sm">{user?.username}</span>
                </div>
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-xl flex items-center justify-center font-black text-white text-lg shadow-lg">
                  {user?.username?.charAt(0).toUpperCase()}
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-red-500/20 to-pink-500/20 hover:from-red-500/30 hover:to-pink-500/30 text-red-400 hover:text-red-300 rounded-xl transition-all border border-red-500/40 hover:border-red-400/60 font-bold shadow-lg shadow-red-500/20"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
