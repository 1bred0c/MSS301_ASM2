import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Edit, Trash2, Star, Calendar, DollarSign, Package, Eye } from 'lucide-react';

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
  const placeholderImage = `https://via.placeholder.com/400x225/1a1a2e/8b5cf6?text=${encodeURIComponent(game.gameTitle)}`;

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
      whileHover={{ y: -8, scale: 1.02 }}
      className="bg-gray-900/50 backdrop-blur-sm border border-purple-500/20 rounded-xl overflow-hidden shadow-lg hover:shadow-purple-500/20 transition-all group"
    >
      {/* Game Image */}
      <div className="relative h-48 overflow-hidden bg-gray-800 cursor-pointer" onClick={handleViewDetails}>
        <img
          src={imageError ? placeholderImage : thumbnail}
          alt={game.gameTitle}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-80" />
        
        {/* View Details Overlay */}
        <div className="absolute inset-0 bg-purple-900/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="flex items-center space-x-2 text-white">
            <Eye className="w-6 h-6" />
            <span className="font-bold text-lg">View Details</span>
          </div>
        </div>
        
        {/* Rating Badge */}
        <div className="absolute top-3 right-3 flex items-center space-x-1 bg-yellow-500/90 backdrop-blur-sm px-2.5 py-1 rounded-lg shadow-lg border border-yellow-400/30">
          <Star className="w-4 h-4 text-white fill-white" />
          <span className="text-white font-bold text-sm">{game.rating}</span>
        </div>

        {/* Stock Badge */}
        {game.stock === 0 && (
          <div className="absolute top-3 left-3 px-2.5 py-1 bg-red-500/90 backdrop-blur-sm rounded-lg border border-red-400/30">
            <span className="text-white text-xs font-bold">OUT OF STOCK</span>
          </div>
        )}
      </div>

      {/* Game Info */}
      <div className="p-5">
        <h3 className="text-xl font-bold text-white mb-2 truncate group-hover:text-purple-400 transition-colors cursor-pointer" onClick={handleViewDetails}>
          {game.gameTitle}
        </h3>
        
        <p className="text-gray-400 text-sm mb-4 line-clamp-2 min-h-10 leading-relaxed">
          {game.description || 'An exciting game experience awaits you...'}
        </p>

        {/* Game Details */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center text-gray-400">
              <DollarSign className="w-4 h-4 mr-1" />
              Price:
            </span>
            <span className="text-green-400 font-bold">${game.price}</span>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center text-gray-400">
              <Package className="w-4 h-4 mr-1" />
              Stock:
            </span>
            <span className={`font-semibold ${game.stock > 0 ? 'text-green-400' : 'text-red-400'}`}>
              {game.stock} units
            </span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center text-gray-400">
              <Calendar className="w-4 h-4 mr-1" />
              Release:
            </span>
            <span className="text-purple-400">
              {new Date(game.releaseDate).toLocaleDateString()}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleEdit}
            className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white py-2.5 rounded-lg transition-all shadow-lg shadow-purple-500/20"
          >
            <Edit className="w-4 h-4" />
            <span className="font-medium">Edit</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDelete}
            className="flex-1 flex items-center justify-center space-x-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 py-2.5 rounded-lg transition-all"
          >
            <Trash2 className="w-4 h-4" />
            <span className="font-medium">Delete</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default GameCard;
