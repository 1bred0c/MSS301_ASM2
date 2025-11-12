import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, Calendar, DollarSign, Package, Tag, Building2, Gamepad2, Heart } from 'lucide-react';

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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-lg"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-gray-900/98 backdrop-blur-xl border border-purple-500/40 rounded-2xl shadow-2xl shadow-purple-500/30"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2.5 bg-gray-800/90 hover:bg-red-500/20 text-gray-400 hover:text-red-400 rounded-lg transition-all border border-gray-700 hover:border-red-500/50 shadow-lg"
            >
              <X className="w-6 h-6" />
            </button>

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
      <div className="p-6 md:p-8">
        {/* Banner Image */}
        <div className="relative h-64 md:h-96 -mx-6 md:-mx-8 -mt-6 md:-mt-8 mb-6 overflow-hidden rounded-t-2xl">
          <img
            src={thumbnail}
            alt={game.gameTitle}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent" />
          
          {/* Title Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 drop-shadow-lg">
                  {game.gameTitle}
                </h2>
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <span className="text-xl font-bold text-yellow-400">{game.rating}</span>
                  <span className="text-gray-300">/ 5.0</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {/* Description */}
          <div>
            <h3 className="text-xl font-bold text-purple-400 mb-3 flex items-center">
              <Gamepad2 className="w-5 h-5 mr-2" />
              Description
            </h3>
            <p className="text-gray-300 leading-relaxed">
              {game.description || 'An exciting game experience awaits you! Immerse yourself in stunning graphics, engaging gameplay, and unforgettable adventures. Perfect for both casual and hardcore gamers alike.'}
            </p>
          </div>

          {/* Game Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-3 p-4 bg-gray-800/60 rounded-xl border border-gray-700/60 hover:border-cyan-500/40 transition-colors">
              <Tag className="w-5 h-5 text-cyan-400" />
              <div>
                <p className="text-gray-400 text-sm">Category</p>
                <p className="text-white font-semibold">{category?.categoryName || 'Unknown'}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-4 bg-gray-800/60 rounded-xl border border-gray-700/60 hover:border-purple-500/40 transition-colors">
              <Building2 className="w-5 h-5 text-purple-400" />
              <div>
                <p className="text-gray-400 text-sm">Publisher</p>
                <p className="text-white font-semibold">MSS301</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-4 bg-gray-800/60 rounded-xl border border-gray-700/60 hover:border-green-500/40 transition-colors">
              <DollarSign className="w-5 h-5 text-green-400" />
              <div>
                <p className="text-gray-400 text-sm">Price</p>
                <p className="text-green-400 font-bold text-xl">${game.price}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-4 bg-gray-800/60 rounded-xl border border-gray-700/60 hover:border-blue-500/40 transition-colors">
              <Package className="w-5 h-5 text-blue-400" />
              <div>
                <p className="text-gray-400 text-sm">Stock Available</p>
                <p className={`font-bold ${game.stock > 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {game.stock > 0 ? `${game.stock} units` : 'Out of Stock'}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-4 bg-gray-800/60 rounded-xl border border-gray-700/60 hover:border-pink-500/40 transition-colors md:col-span-2">
              <Calendar className="w-5 h-5 text-pink-400" />
              <div>
                <p className="text-gray-400 text-sm">Release Date</p>
                <p className="text-white font-semibold">
                  {new Date(game.releaseDate).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={game.stock === 0}
              className="flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-700 disabled:to-gray-800 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-purple-500/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
            >
              <Gamepad2 className="w-5 h-5" />
              <span>{game.stock > 0 ? 'Play Now' : 'Out of Stock'}</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center space-x-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 border-2 border-red-500/40 hover:border-red-500/60 font-bold py-4 rounded-xl transition-all"
            >
              <Heart className="w-5 h-5" />
              <span>Add to Wishlist</span>
            </motion.button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
