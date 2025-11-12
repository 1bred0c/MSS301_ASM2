import { motion } from 'framer-motion';

const EmptyState = ({ icon: Icon, title, description, action }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-20 px-4"
    >
      {Icon && (
        <div className="mb-6 p-6 bg-purple-500/10 rounded-full">
          <Icon className="w-16 h-16 text-purple-500" />
        </div>
      )}
      <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
      {description && <p className="text-gray-400 text-center max-w-md mb-6">{description}</p>}
      {action && <div>{action}</div>}
    </motion.div>
  );
};

export default EmptyState;
