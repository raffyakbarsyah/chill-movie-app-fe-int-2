import { motion } from 'framer-motion';

const MovieCard = ({ movie, onClick }) => {
  const MotionDiv = motion.div;
  
  return (
    <MotionDiv
      className="relative cursor-pointer"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
      onClick={() => onClick && onClick(movie)}
    >
      {movie.badge && (
        movie.badge.type === 'top' ? (
          <div
            className="absolute top-0 right-2 bg-red-600 text-white text-xs font-bold z-5 px-2 py-2 rounded-b flex flex-col items-center justify-center leading-tight"
          >
            {movie.badge.text.split(' ').map((word, i) => (
              <span key={i}>{word}</span>
            ))}
          </div>
        ) : (
          <div className="absolute top-2 left-2 px-2.5 py-1.5 rounded text-xs font-bold z-5 bg-blue-600 text-white">
            {movie.badge.text}
          </div>
        )
      )}
      <img 
        src={movie.image} 
        alt={movie.title} 
        className="w-full h-100 object-cover rounded-lg"
      />
      <div className="py-2!">
        <h3 className="text-base text-white mb-1! font-semibold truncate">{movie.title}</h3>
      </div>
    </MotionDiv>
  );
};

export default MovieCard;
