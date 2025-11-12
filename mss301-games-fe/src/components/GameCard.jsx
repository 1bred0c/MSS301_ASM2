import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Edit, Trash2, Star, Calendar, DollarSign, Package } from 'lucide-react';

const GameCard = ({ game, onDelete }) => {
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);

  // Placeholder image - you can replace with actual game images
  const placeholderImage = `https://via.placeholder.com/400x225/1a1a2e/8b5cf6?text=${encodeURIComponent(game.gameTitle)}`;

  const handleEdit = () => {
    navigate(`/edit-game/${game.gameId}`);
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${game.gameTitle}"?`)) {
      onDelete(game.gameId);
    }
  };

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      className="bg-gray-900/50 backdrop-blur-sm border border-purple-500/20 rounded-xl overflow-hidden shadow-lg hover:shadow-purple-500/20 transition-all group"
    >
      {/* Game Image */}
      <div className="relative h-48 overflow-hidden bg-gray-800">
        <img
          src={imageError ? placeholderImage : placeholderImage}
          alt={game.gameTitle}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-60" />
        
        {/* Rating Badge */}
        <div className="absolute top-3 right-3 flex items-center space-x-1 bg-yellow-500/90 px-2 py-1 rounded-lg">
          <Star className="w-4 h-4 text-white fill-white" />
          <span className="text-white font-bold text-sm">{game.rating}</span>
        </div>
      </div>

      {/* Game Info */}
      <div className="p-4">
        <h3 className="text-xl font-bold text-white mb-2 truncate group-hover:text-purple-400 transition-colors">
          {game.gameTitle}
        </h3>
        
        <p className="text-gray-400 text-sm mb-4 line-clamp-2 min-h-[40px]">
          {game.description || 'No description available'}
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
          <button
            onClick={handleEdit}
            className="flex-1 flex items-center justify-center space-x-2 bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition-colors"
          >
            <Edit className="w-4 h-4" />
            <span>Edit</span>
          </button>
          <button
            onClick={handleDelete}
            className="flex-1 flex items-center justify-center space-x-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 py-2 rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            <span>Delete</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default GameCard;
