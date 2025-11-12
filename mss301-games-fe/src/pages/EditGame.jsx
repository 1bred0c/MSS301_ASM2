import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { gamesAPI, categoriesAPI } from '../services/api.service';
import { motion } from 'framer-motion';
import { Save, ArrowLeft, Loader, Gamepad2, Sparkles } from 'lucide-react';
import { toast } from 'react-toastify';

const EditGame = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    gameId: '',
    gameTitle: '',
    categoryId: '',
    publisherId: '1', // Set cứng publisher = 1 (MSS301)
    description: '',
    price: '',
    releaseDate: '',
    stock: '',
    rating: 5,
  });
  const [loading, setLoading] = useState(false);

  // Fetch game details
  const { data: gameData, isLoading: gameLoading } = useQuery({
    queryKey: ['game', id],
    queryFn: async () => {
      const response = await gamesAPI.getById(id);
      return response.data;
    },
  });

  // Fetch categories only
  const { data: categoriesData } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const response = await categoriesAPI.getAll();
      return response.data;
    },
  });

  useEffect(() => {
    if (gameData) {
      setFormData({
        gameId: gameData.gameId,
        gameTitle: gameData.gameTitle,
        categoryId: gameData.categoryId,
        publisherId: '1', // Luôn set cứng publisher = 1 (MSS301)
        description: gameData.description || '',
        price: gameData.price,
        releaseDate: gameData.releaseDate?.split('T')[0] || '',
        stock: gameData.stock,
        rating: gameData.rating,
      });
    }
  }, [gameData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const gameData = {
        gameId: parseInt(formData.gameId),
        gameTitle: formData.gameTitle,
        categoryId: parseInt(formData.categoryId),
        publisherId: parseInt(formData.publisherId),
        description: formData.description,
        price: parseFloat(formData.price),
        releaseDate: formData.releaseDate,
        stock: parseInt(formData.stock),
        rating: parseInt(formData.rating),
      };

      await gamesAPI.update(gameData);
      toast.success('Game updated successfully!');
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update game');
    } finally {
      setLoading(false);
    }
  };

  if (gameLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#0a0118]">
        <div className="relative">
          <Loader className="w-16 h-16 text-cyan-400 animate-spin" />
          <div className="absolute inset-0 w-16 h-16 border-4 border-purple-500/30 rounded-full animate-ping" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0118] py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <button
            onClick={() => navigate('/')}
            className="flex items-center space-x-2 text-gray-400 hover:text-cyan-400 transition-colors mb-6 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-semibold">Back to Library</span>
          </button>
          
          <div className="flex items-center space-x-4 mb-4">
            <div className="p-4 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl border border-purple-500/30">
              <Gamepad2 className="w-10 h-10 text-purple-400" />
            </div>
            <div>
              <h1 className="text-5xl font-black text-white">
                Edit <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Game</span>
              </h1>
              <div className="flex items-center space-x-2 mt-2">
                <Sparkles className="w-4 h-4 text-yellow-400" />
                <p className="text-gray-400">Update game information</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl border-2 border-purple-500/30 rounded-3xl p-10 shadow-2xl shadow-purple-500/20"
        >
          <form onSubmit={handleSubmit} className="space-y-7">
            {/* Game Title */}
            <div>
              <label className="block text-cyan-400 mb-3 font-bold text-sm uppercase tracking-wider">Game Title *</label>
              <input
                type="text"
                name="gameTitle"
                value={formData.gameTitle}
                onChange={handleChange}
                className="w-full bg-gray-800/60 border-2 border-cyan-500/30 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/20 transition-all placeholder-gray-500 font-medium"
                placeholder="Enter an epic game title..."
                required
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-purple-400 mb-3 font-bold text-sm uppercase tracking-wider">Category *</label>
              <select
                name="categoryId"
                value={formData.categoryId}
                onChange={handleChange}
                className="w-full bg-gray-800/60 border-2 border-purple-500/30 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-500/20 transition-all cursor-pointer font-medium"
                required
              >
                <option value="">Select a category</option>
                {categoriesData?.map((category) => (
                  <option key={category.categoryId} value={category.categoryId}>
                    {category.categoryName}
                  </option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block text-pink-400 mb-3 font-bold text-sm uppercase tracking-wider">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="5"
                className="w-full bg-gray-800/60 border-2 border-pink-500/30 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-pink-400 focus:ring-4 focus:ring-pink-500/20 transition-all resize-none placeholder-gray-500 font-medium"
                placeholder="Describe the game's features, storyline, and gameplay mechanics..."
              />
            </div>

            {/* Price, Stock, and Rating */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-green-400 mb-3 font-bold text-sm uppercase tracking-wider">Price ($) *</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  step="0.01"
                  min="0"
                  className="w-full bg-gray-800/60 border-2 border-green-500/30 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-green-400 focus:ring-4 focus:ring-green-500/20 transition-all placeholder-gray-500 font-medium"
                  placeholder="0.00"
                  required
                />
              </div>

              <div>
                <label className="block text-blue-400 mb-3 font-bold text-sm uppercase tracking-wider">Stock *</label>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  min="0"
                  className="w-full bg-gray-800/60 border-2 border-blue-500/30 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-500/20 transition-all placeholder-gray-500 font-medium"
                  placeholder="0"
                  required
                />
              </div>

              <div>
                <label className="block text-yellow-400 mb-3 font-bold text-sm uppercase tracking-wider">Rating (1-5) *</label>
                <input
                  type="number"
                  name="rating"
                  value={formData.rating}
                  onChange={handleChange}
                  min="1"
                  max="5"
                  className="w-full bg-gray-800/60 border-2 border-yellow-500/30 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-yellow-400 focus:ring-4 focus:ring-yellow-500/20 transition-all placeholder-gray-500 font-medium"
                  required
                />
              </div>
            </div>

            {/* Release Date */}
            <div>
              <label className="block text-orange-400 mb-3 font-bold text-sm uppercase tracking-wider">Release Date *</label>
              <input
                type="date"
                name="releaseDate"
                value={formData.releaseDate}
                onChange={handleChange}
                className="w-full bg-gray-800/60 border-2 border-orange-500/30 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/20 transition-all cursor-pointer font-medium"
                required
              />
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(168,85,247,0.4)" }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center space-x-3 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 hover:from-purple-600 hover:via-pink-600 hover:to-purple-700 text-white font-black py-5 rounded-2xl transition-all shadow-2xl shadow-purple-500/40 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none text-lg relative overflow-hidden group"
            >
              <Save className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <span>{loading ? 'Updating Game...' : 'Update Game'}</span>
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default EditGame;
