import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

const LoadingSpinner = ({ size = 'default', text = 'Loading...' }) => {
  const sizeClasses = {
    small: 'w-4 h-4',
    default: 'w-8 h-8',
    large: 'w-12 h-12',
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center"
    >
      <Loader2 className={`${sizeClasses[size]} text-purple-500 animate-spin`} />
      {text && <p className="mt-2 text-gray-400">{text}</p>}
    </motion.div>
  );
};

export default LoadingSpinner;
