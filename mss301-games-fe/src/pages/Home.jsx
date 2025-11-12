import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { gamesAPI, categoriesAPI } from '../services/api.service';
import GameCard from '../components/GameCard';
import { GameDetailModal } from '../components/Modal';
import { motion } from 'framer-motion';
import { Search, Filter, Loader, TrendingUp, Award, Users, ChevronRight } from 'lucide-react';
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
            <div className="flex items-center justify-center min-h-screen bg-[#0a0118]">
                <div className="relative">
                    <Loader className="w-16 h-16 text-cyan-400 animate-spin" />
                    <div className="absolute inset-0 w-16 h-16 border-4 border-purple-500/30 rounded-full animate-ping" />
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0a0118]">
            {/* Hero Banner Section */}
            <div className="relative h-[70vh] overflow-hidden">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0">
                    <img 
                        src="/images/home-banner.png" 
                        alt="Gaming Banner" 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#0a0118]/60 via-[#0a0118]/80 to-[#0a0118]" />
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10" />
                </div>

                {/* Hero Content */}
                <div className="relative container mx-auto px-4 h-full flex items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className="inline-block mb-4"
                        >
                            <span className="px-6 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 backdrop-blur-md border border-cyan-400/30 rounded-full text-cyan-300 font-semibold text-sm tracking-wider">
                                🎮 NEXT-GEN GAMING EXPERIENCE
                            </span>
                        </motion.div>
                        
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-6xl md:text-8xl font-black mb-6 leading-tight"
                        >
                            <span className="text-white">Discover</span>
                            <br />
                            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                                Epic Games
                            </span>
                        </motion.h1>
                        
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed"
                        >
                            Explore thousands of incredible games. Your next adventure starts here.
                        </motion.p>

                        {/* Stats */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            className="flex flex-wrap gap-8"
                        >
                            <div className="flex items-center space-x-3">
                                <div className="p-3 bg-cyan-500/20 rounded-xl backdrop-blur-sm border border-cyan-400/30">
                                    <TrendingUp className="w-6 h-6 text-cyan-400" />
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-white">{gamesData?.length || 0}+</div>
                                    <div className="text-sm text-gray-400">Available Games</div>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3">
                                <div className="p-3 bg-purple-500/20 rounded-xl backdrop-blur-sm border border-purple-400/30">
                                    <Award className="w-6 h-6 text-purple-400" />
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-white">4.5+</div>
                                    <div className="text-sm text-gray-400">Avg Rating</div>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3">
                                <div className="p-3 bg-pink-500/20 rounded-xl backdrop-blur-sm border border-pink-400/30">
                                    <Users className="w-6 h-6 text-pink-400" />
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-white">10K+</div>
                                    <div className="text-sm text-gray-400">Active Players</div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, repeat: Infinity, duration: 2 }}
                    className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
                >
                    <ChevronRight className="w-8 h-8 text-cyan-400 rotate-90 animate-bounce" />
                </motion.div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 py-12">
                {/* Search and Filter */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <div className="flex flex-col lg:flex-row gap-4 items-center bg-gradient-to-r from-gray-900/40 via-purple-900/20 to-gray-900/40 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-6 shadow-2xl">
                        {/* Search */}
                        <div className="flex-1 w-full relative group">
                            <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-cyan-400 group-focus-within:text-cyan-300 transition-colors pointer-events-none" />
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Search your favorite games..."
                                className="w-full bg-gray-900/60 border border-cyan-500/30 rounded-2xl pl-14 pr-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/20 transition-all font-medium"
                            />
                        </div>

                        {/* Category Filter */}
                        <div className="relative w-full lg:w-72 group">
                            <Filter className="absolute left-5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-400 pointer-events-none group-focus-within:text-purple-300 transition-colors" />
                            <select
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-2xl pl-14 pr-6 py-4 text-white focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-500/20 transition-all appearance-none cursor-pointer font-medium"
                            >
                                <option value="all">All Categories</option>
                                {categoriesData?.map((category) => (
                                    <option key={category.categoryId} value={category.categoryId}>
                                        {category.categoryName}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </motion.div>

                {/* Section Title */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mb-8"
                >
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-3">
                        {selectedCategory === 'all' ? 'All Games' : `${categoriesData?.find(c => c.categoryId === parseInt(selectedCategory))?.categoryName || 'Games'}`}
                    </h2>
                    <div className="h-1.5 w-32 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 rounded-full" />
                </motion.div>

                {/* Games Grid */}
                {filteredGames?.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-32"
                    >
                        <div className="inline-block p-12 bg-gradient-to-br from-gray-900/60 to-purple-900/40 backdrop-blur-xl rounded-3xl border border-purple-500/30 shadow-2xl">
                            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-full flex items-center justify-center">
                                <Search className="w-12 h-12 text-gray-400" />
                            </div>
                            <p className="text-gray-300 text-2xl mb-3 font-bold">No games found</p>
                            <p className="text-gray-500 text-lg">Try adjusting your search or filters</p>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                    >
                        {filteredGames?.map((game, index) => (
                            <motion.div
                                key={game.gameId}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ delay: index * 0.05, duration: 0.4 }}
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
