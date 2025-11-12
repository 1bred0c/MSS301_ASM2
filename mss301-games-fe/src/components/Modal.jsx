import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, Calendar, DollarSign, Package, Tag, Building2, Gamepad2, Heart, Sparkles } from 'lucide-react';

const Modal = ({ isOpen, onClose, children }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ duration: 0.3, type: "spring" }}
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 backdrop-blur-2xl border-2 border-cyan-500/30 rounded-3xl shadow-2xl shadow-cyan-500/20"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="absolute top-6 right-6 z-10 p-3 bg-red-500/20 hover:bg-red-500/30 text-red-400 hover:text-red-300 rounded-xl transition-all border-2 border-red-500/40 hover:border-red-400/60 shadow-lg backdrop-blur-sm"
            >
              <X className="w-7 h-7" />
            </motion.button>

            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Modal;

// GameDetailModal Component
export const GameDetailModal = ({ game, category, onClose }) => {
  // Random thumbnail - always call hooks at top level
  const getRandomThumbnail = () => {
    const thumbnailCount = 5;
    const randomNum = Math.floor(Math.random() * thumbnailCount) + 1;
    return `/images/thumbnail/${randomNum}.png`;
  };

  const [thumbnail] = useState(getRandomThumbnail());

  if (!game) return null;

  return (
    <Modal isOpen={!!game} onClose={onClose}>
      <div className="relative">
        {/* Banner Image */}
        <div className="relative h-80 md:h-[28rem] overflow-hidden rounded-t-3xl">
          <img
            src={thumbnail}
            alt={game.gameTitle}
            className="w-full h-full object-cover"
          />
          
          {/* Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20" />
          
          {/* Animated Sparkles */}
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute top-10 right-10"
          >
            <Sparkles className="w-8 h-8 text-yellow-400" />
          </motion.div>
          
          {/* Title Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h2 className="text-4xl md:text-5xl font-black text-white mb-3 drop-shadow-2xl">
                    {game.gameTitle}
                  </h2>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2 bg-gradient-to-r from-yellow-500 to-orange-500 px-4 py-2 rounded-xl shadow-xl">
                      <Star className="w-6 h-6 text-white fill-white" />
                      <span className="text-2xl font-black text-white">{game.rating}</span>
                      <span className="text-white font-medium">/ 5.0</span>
                    </div>
                    {game.rating >= 4.5 && (
                      <div className="flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-500 px-4 py-2 rounded-xl shadow-xl">
                        <Sparkles className="w-5 h-5 text-white fill-white" />
                        <span className="text-white font-bold uppercase text-sm">Top Rated</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 md:p-10 space-y-8">
          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-2xl font-black text-cyan-400 mb-4 flex items-center">
              <Gamepad2 className="w-7 h-7 mr-3" />
              About This Game
            </h3>
            <p className="text-gray-300 leading-relaxed text-lg bg-gradient-to-r from-gray-800/60 to-gray-800/40 p-6 rounded-2xl border border-cyan-500/20">
              {game.description || 'Embark on an extraordinary gaming journey filled with breathtaking visuals, captivating storylines, and heart-pounding action. This masterpiece combines cutting-edge technology with immersive gameplay to deliver an unforgettable experience. Perfect for both casual gamers seeking relaxation and hardcore enthusiasts craving challenges. Discover new worlds, forge alliances, and become a legend in this epic adventure.'}
            </p>
          </motion.div>

          {/* Game Details Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            <motion.div 
              whileHover={{ scale: 1.02, x: 5 }}
              className="flex items-center space-x-4 p-5 bg-gradient-to-r from-cyan-500/10 to-cyan-500/5 rounded-2xl border-2 border-cyan-500/30 hover:border-cyan-400/50 transition-all shadow-lg"
            >
              <div className="p-3 bg-cyan-500/20 rounded-xl">
                <Tag className="w-7 h-7 text-cyan-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm font-semibold uppercase tracking-wider">Category</p>
                <p className="text-white font-black text-xl">{category?.categoryName || 'Unknown'}</p>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.02, x: 5 }}
              className="flex items-center space-x-4 p-5 bg-gradient-to-r from-purple-500/10 to-purple-500/5 rounded-2xl border-2 border-purple-500/30 hover:border-purple-400/50 transition-all shadow-lg"
            >
              <div className="p-3 bg-purple-500/20 rounded-xl">
                <Building2 className="w-7 h-7 text-purple-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm font-semibold uppercase tracking-wider">Publisher</p>
                <p className="text-white font-black text-xl">MSS301</p>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.02, x: 5 }}
              className="flex items-center space-x-4 p-5 bg-gradient-to-r from-green-500/10 to-green-500/5 rounded-2xl border-2 border-green-500/30 hover:border-green-400/50 transition-all shadow-lg"
            >
              <div className="p-3 bg-green-500/20 rounded-xl">
                <DollarSign className="w-7 h-7 text-green-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm font-semibold uppercase tracking-wider">Price</p>
                <p className="text-green-400 font-black text-3xl">${game.price}</p>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.02, x: 5 }}
              className="flex items-center space-x-4 p-5 bg-gradient-to-r from-blue-500/10 to-blue-500/5 rounded-2xl border-2 border-blue-500/30 hover:border-blue-400/50 transition-all shadow-lg"
            >
              <div className="p-3 bg-blue-500/20 rounded-xl">
                <Package className="w-7 h-7 text-blue-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm font-semibold uppercase tracking-wider">Availability</p>
                <p className={`font-black text-xl ${game.stock > 0 ? 'text-blue-400' : 'text-red-400'}`}>
                  {game.stock > 0 ? `${game.stock} units in stock` : 'Out of Stock'}
                </p>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.02, x: 5 }}
              className="flex items-center space-x-4 p-5 bg-gradient-to-r from-pink-500/10 to-pink-500/5 rounded-2xl border-2 border-pink-500/30 hover:border-pink-400/50 transition-all shadow-lg md:col-span-2"
            >
              <div className="p-3 bg-pink-500/20 rounded-xl">
                <Calendar className="w-7 h-7 text-pink-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm font-semibold uppercase tracking-wider">Release Date</p>
                <p className="text-white font-black text-xl">
                  {new Date(game.releaseDate).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4"
          >
            <motion.button
              whileHover={{ scale: 1.03, boxShadow: "0 20px 40px rgba(34,211,238,0.4)" }}
              whileTap={{ scale: 0.98 }}
              disabled={game.stock === 0}
              className="flex items-center justify-center space-x-3 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 hover:from-cyan-600 hover:via-purple-600 hover:to-pink-600 disabled:from-gray-700 disabled:to-gray-800 text-white font-black py-6 rounded-2xl transition-all shadow-2xl shadow-cyan-500/40 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none text-lg relative overflow-hidden group"
            >
              <Gamepad2 className="w-7 h-7 group-hover:scale-110 transition-transform" />
              <span>{game.stock > 0 ? 'Play Now' : 'Out of Stock'}</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center space-x-3 bg-gradient-to-r from-red-500/20 to-pink-500/20 hover:from-red-500/30 hover:to-pink-500/30 text-red-400 hover:text-red-300 border-3 border-red-500/40 hover:border-red-400/60 font-black py-6 rounded-2xl transition-all text-lg"
            >
              <Heart className="w-7 h-7" />
              <span>Add to Wishlist</span>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </Modal>
  );
};
