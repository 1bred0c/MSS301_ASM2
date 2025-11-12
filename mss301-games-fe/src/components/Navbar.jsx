import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Gamepad2, LogOut, Home, PlusCircle } from 'lucide-react';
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
      className="bg-gray-900/95 backdrop-blur-sm border-b border-purple-500/20 sticky top-0 z-50"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
            >
              <Gamepad2 className="w-8 h-8 text-purple-500 group-hover:text-purple-400 transition-colors" />
            </motion.div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent leading-none">
                MSS301 Games
              </span>
              <span className="text-[10px] text-gray-500 uppercase tracking-wider">Your Gaming Portal</span>
            </div>
          </Link>

          {/* Navigation Links */}
          {isAuthenticated() && (
            <div className="flex items-center space-x-6">
              <Link
                to="/"
                className="flex items-center space-x-2 text-gray-300 hover:text-purple-400 transition-colors"
              >
                <Home className="w-5 h-5" />
                <span>Home</span>
              </Link>
              <Link
                to="/add-game"
                className="flex items-center space-x-2 text-gray-300 hover:text-purple-400 transition-colors"
              >
                <PlusCircle className="w-5 h-5" />
                <span>Add Game</span>
              </Link>
            </div>
          )}

          {/* User Info */}
          {isAuthenticated() && (
            <div className="flex items-center space-x-4">
              <span className="text-gray-300">Welcome, <span className="text-purple-400 font-semibold">{user?.username}</span></span>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors border border-red-500/30"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
