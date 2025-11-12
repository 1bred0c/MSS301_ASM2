import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { gamesAPI, categoriesAPI, publishersAPI } from '../services/api.service';
import { motion } from 'framer-motion';
import { Save, ArrowLeft, Loader } from 'lucide-react';
import { toast } from 'react-toastify';

const EditGame = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    gameId: '',
    gameTitle: '',
    categoryId: '',
    publisherId: '',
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

  // Fetch categories and publishers
  const { data: categoriesData } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const response = await categoriesAPI.getAll();
      return response.data;
    },
  });

  const { data: publishersData } = useQuery({
    queryKey: ['publishers'],
    queryFn: async () => {
      const response = await publishersAPI.getAll();
      return response.data;
    },
  });

  useEffect(() => {
    if (gameData) {
      setFormData({
        gameId: gameData.gameId,
        gameTitle: gameData.gameTitle,
        categoryId: gameData.categoryId,
        publisherId: gameData.publisherId,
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
      <div className="flex items-center justify-center min-h-screen bg-gray-950">
        <Loader className="w-12 h-12 text-purple-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-purple-950/10 to-gray-950 py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <button
            onClick={() => navigate('/')}
            className="flex items-center space-x-2 text-gray-400 hover:text-purple-400 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Library</span>
          </button>
          <h1 className="text-4xl font-bold text-white">
            Edit <span className="bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">Game</span>
          </h1>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-900/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Game Title */}
            <div>
              <label className="block text-gray-300 mb-2 font-medium">Game Title *</label>
              <input
                type="text"
                name="gameTitle"
                value={formData.gameTitle}
                onChange={handleChange}
                className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                placeholder="Enter game title"
                required
              />
            </div>

            {/* Category and Publisher */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-300 mb-2 font-medium">Category *</label>
                <select
                  name="categoryId"
                  value={formData.categoryId}
                  onChange={handleChange}
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  required
                >
                  <option value="">Select category</option>
                  {categoriesData?.map((category) => (
                    <option key={category.categoryId} value={category.categoryId}>
                      {category.categoryName}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-300 mb-2 font-medium">Publisher *</label>
                <select
                  name="publisherId"
                  value={formData.publisherId}
                  onChange={handleChange}
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  required
                >
                  <option value="">Select publisher</option>
                  {publishersData?.map((publisher) => (
                    <option key={publisher.publisherId} value={publisher.publisherId}>
                      {publisher.publisherName}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-gray-300 mb-2 font-medium">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors resize-none"
                placeholder="Enter game description"
              />
            </div>

            {/* Price, Stock, and Rating */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-gray-300 mb-2 font-medium">Price ($) *</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  step="0.01"
                  min="0"
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="0.00"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2 font-medium">Stock *</label>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  min="0"
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="0"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2 font-medium">Rating (1-5) *</label>
                <input
                  type="number"
                  name="rating"
                  value={formData.rating}
                  onChange={handleChange}
                  min="1"
                  max="5"
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  required
                />
              </div>
            </div>

            {/* Release Date */}
            <div>
              <label className="block text-gray-300 mb-2 font-medium">Release Date *</label>
              <input
                type="date"
                name="releaseDate"
                value={formData.releaseDate}
                onChange={handleChange}
                className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                required
              />
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save className="w-5 h-5" />
              <span>{loading ? 'Updating Game...' : 'Update Game'}</span>
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default EditGame;
