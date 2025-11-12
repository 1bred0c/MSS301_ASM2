import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Edit, Trash2, Star, Calendar, DollarSign, Package, Eye, Zap } from 'lucide-react';

const GameCard = ({ game, onDelete, onViewDetails }) => {
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);

  // Random thumbnail from public/images/thumbnail
  const getRandomThumbnail = () => {
    const thumbnailCount = 5; // We have 5 images (1.png to 5.png)
    const randomNum = Math.floor(Math.random() * thumbnailCount) + 1;
    return `/images/thumbnail/${randomNum}.png`;
  };

  const [thumbnail] = useState(getRandomThumbnail());
  const placeholderImage = `https://via.placeholder.com/400x225/0a0118/22d3ee?text=${encodeURIComponent(game.gameTitle)}`;

  const handleEdit = () => {
    navigate(`/edit-game/${game.gameId}`);
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${game.gameTitle}"?`)) {
      onDelete(game.gameId);
    }
  };

  const handleViewDetails = (e) => {
    e.stopPropagation();
    if (onViewDetails) {
      onViewDetails(game);
    }
  };

  return (
    <motion.div
      whileHover={{ y: -12 }}
      className="group relative bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-sm border border-cyan-500/20 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-cyan-500/30 transition-all duration-500"
    >
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-cyan-500/10 group-hover:via-purple-500/10 group-hover:to-pink-500/10 transition-all duration-500 rounded-3xl" />
      
      {/* Game Image */}
      <div className="relative h-56 overflow-hidden cursor-pointer" onClick={handleViewDetails}>
        <img
          src={imageError ? placeholderImage : thumbnail}
          alt={game.gameTitle}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent" />
        
        {/* View Details Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-gradient-to-br from-cyan-500/95 via-purple-500/95 to-pink-500/95 flex items-center justify-center backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileHover={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col items-center space-y-3"
          >
            <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-md">
              <Eye className="w-10 h-10 text-white" />
            </div>
            <span className="text-white font-black text-xl">View Details</span>
          </motion.div>
        </motion.div>
        
        {/* Rating Badge */}
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="absolute top-4 right-4 flex items-center space-x-1.5 bg-gradient-to-r from-yellow-500 to-orange-500 backdrop-blur-sm px-4 py-2 rounded-xl shadow-2xl border-2 border-yellow-400/50"
        >
          <Star className="w-5 h-5 text-white fill-white" />
          <span className="text-white font-black text-base">{game.rating}</span>
        </motion.div>

        {/* Stock Badge */}
        {game.stock === 0 && (
          <motion.div
            initial={{ x: -100 }}
            animate={{ x: 0 }}
            className="absolute top-4 left-4 px-4 py-2 bg-gradient-to-r from-red-600 to-red-500 backdrop-blur-sm rounded-xl border-2 border-red-400/50 shadow-2xl"
          >
            <span className="text-white text-sm font-black uppercase tracking-wider">Out of Stock</span>
          </motion.div>
        )}

        {/* New/Hot Badge */}
        {game.rating >= 4.5 && (
          <motion.div
            animate={{ rotate: [0, 5, 0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-4 left-4 px-3 py-1.5 bg-gradient-to-r from-cyan-500 to-blue-500 backdrop-blur-sm rounded-lg border border-cyan-400/50 shadow-lg flex items-center space-x-1"
          >
            <Zap className="w-4 h-4 text-white fill-white" />
            <span className="text-white text-xs font-bold uppercase">Hot</span>
          </motion.div>
        )}
      </div>

      {/* Game Info */}
      <div className="relative p-6">
        <h3 
          className="text-2xl font-black text-white mb-3 truncate group-hover:text-cyan-400 transition-colors cursor-pointer" 
          onClick={handleViewDetails}
        >
          {game.gameTitle}
        </h3>
        
        <p className="text-gray-400 text-sm mb-5 line-clamp-2 min-h-10 leading-relaxed">
          {game.description || 'Embark on an epic gaming adventure with stunning visuals and immersive gameplay...'}
        </p>

        {/* Game Details */}
        <div className="space-y-3 mb-6">
          <motion.div 
            whileHover={{ x: 5 }}
            className="flex items-center justify-between bg-gradient-to-r from-green-500/10 to-green-500/5 px-4 py-3 rounded-xl border border-green-500/30 hover:border-green-400/50 transition-all"
          >
            <span className="flex items-center text-gray-300 font-medium">
              <DollarSign className="w-5 h-5 mr-2 text-green-400" />
              Price
            </span>
            <span className="text-green-400 font-black text-xl">${game.price}</span>
          </motion.div>
          
          <motion.div 
            whileHover={{ x: 5 }}
            className="flex items-center justify-between bg-gradient-to-r from-blue-500/10 to-blue-500/5 px-4 py-3 rounded-xl border border-blue-500/30 hover:border-blue-400/50 transition-all"
          >
            <span className="flex items-center text-gray-300 font-medium">
              <Package className="w-5 h-5 mr-2 text-blue-400" />
              Stock
            </span>
            <span className={`font-black text-lg ${game.stock > 0 ? 'text-blue-400' : 'text-red-400'}`}>
              {game.stock > 0 ? `${game.stock} units` : 'Out'}
            </span>
          </motion.div>

          <motion.div 
            whileHover={{ x: 5 }}
            className="flex items-center justify-between bg-gradient-to-r from-purple-500/10 to-purple-500/5 px-4 py-3 rounded-xl border border-purple-500/30 hover:border-purple-400/50 transition-all"
          >
            <span className="flex items-center text-gray-300 font-medium">
              <Calendar className="w-5 h-5 mr-2 text-purple-400" />
              Release
            </span>
            <span className="text-purple-400 font-bold">
              {new Date(game.releaseDate).toLocaleDateString()}
            </span>
          </motion.div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleEdit}
            className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white py-3.5 rounded-xl transition-all shadow-lg shadow-cyan-500/40 hover:shadow-xl hover:shadow-cyan-500/60 font-bold"
          >
            <Edit className="w-5 h-5" />
            <span>Edit</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDelete}
            className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-red-500/20 to-pink-500/20 hover:from-red-500/30 hover:to-pink-500/30 text-red-400 hover:text-red-300 border-2 border-red-500/40 hover:border-red-400/60 py-3.5 rounded-xl transition-all font-bold"
          >
            <Trash2 className="w-5 h-5" />
            <span>Delete</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default GameCard;
