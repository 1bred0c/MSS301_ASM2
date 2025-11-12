import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { gamesAPI, categoriesAPI } from '../services/api.service';
import GameCard from '../components/GameCard';
import { GameDetailModal } from '../components/Modal';
import { motion } from 'framer-motion';
import { Search, Filter, Loader, Sparkles } from 'lucide-react';
import { toast } from 'react-toastify';

const Home = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedGame, setSelectedGame] = useState(null);

    // Fetch games
    const { data: gamesData, isLoading: gamesLoading, refetch } = useQuery({
        queryKey: ['games'],
        queryFn: async () => {
            const response = await gamesAPI.getAll();
            return response.data;
        },
    });

    // Fetch categories
    const { data: categoriesData } = useQuery({
        queryKey: ['categories'],
        queryFn: async () => {
            const response = await categoriesAPI.getAll();
            return response.data;
        },
    });

    // Filter games
    const filteredGames = gamesData?.filter((game) => {
        const matchesSearch = game.gameTitle.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || game.categoryId === parseInt(selectedCategory);
        return matchesSearch && matchesCategory;
    });

    const handleDelete = async (gameId) => {
        try {
            await gamesAPI.delete(gameId);
            toast.success('Game deleted successfully!');
            refetch();
        } catch (error) {
            toast.error('Failed to delete game');
        }
    };

    const handleViewDetails = (game) => {
        setSelectedGame(game);
    };

    const closeModal = () => {
        setSelectedGame(null);
    };

    // Find category for selected game
    const selectedCategory_data = categoriesData?.find(c => c.categoryId === selectedGame?.categoryId);

    if (gamesLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-950">
                <Loader className="w-12 h-12 text-purple-500 animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-950 via-purple-950/10 to-gray-950">
            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <div className="flex items-center space-x-3 mb-3">
                        <Sparkles className="w-10 h-10 text-purple-500" />
                        <h1 className="text-4xl md:text-5xl font-bold text-white">
                            Game <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent">Library</span>
                        </h1>
                    </div>
                    <p className="text-gray-400 text-lg">Discover and manage your epic game collection</p>
                </motion.div>

                {/* Search and Filter */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8 flex flex-col md:flex-row gap-4"
                >
                    {/* Search */}
                    <div className="flex-1 relative">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search games..."
                            className="w-full bg-gray-900/60 border border-purple-500/30 rounded-xl px-12 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all shadow-lg shadow-purple-500/10"
                        />
                    </div>

                    {/* Category Filter */}
                    <div className="relative min-w-[240px]">
                        <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500 pointer-events-none z-10" />
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="w-full bg-gray-900/60 border border-purple-500/30 rounded-xl px-12 py-3.5 text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all appearance-none cursor-pointer shadow-lg shadow-purple-500/10"
                        >
                            <option value="all">All Categories</option>
                            {categoriesData?.map((category) => (
                                <option key={category.categoryId} value={category.categoryId}>
                                    {category.categoryName}
                                </option>
                            ))}
                        </select>
                    </div>
                </motion.div>

                {/* Games Grid */}
                {filteredGames?.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20"
                    >
                        <div className="inline-block p-8 bg-gray-900/60 rounded-2xl border border-purple-500/30 shadow-xl">
                            <p className="text-gray-400 text-xl mb-2">No games found</p>
                            <p className="text-gray-600 text-sm">Try adjusting your search or filters</p>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                    >
                        {filteredGames?.map((game, index) => (
                            <motion.div
                                key={game.gameId}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05, duration: 0.3 }}
                            >
                                <GameCard game={game} onDelete={handleDelete} onViewDetails={handleViewDetails} />
                            </motion.div>
                        ))}
                    </motion.div>
                )}

                {/* Game Detail Modal */}
                {selectedGame && (
                    <GameDetailModal
                        game={selectedGame}
                        category={selectedCategory_data}
                        onClose={closeModal}
                    />
                )}
            </div>
        </div>
    );
};

export default Home;
