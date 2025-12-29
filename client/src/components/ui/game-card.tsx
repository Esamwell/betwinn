import { Game } from "@shared/schema";
import { Play, Star } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

interface GameCardProps {
  game: Game;
}

export function GameCard({ game }: GameCardProps) {
  return (
    <Link href={`/play/${game.id}`} className="group relative block w-full aspect-[3/4] rounded-xl overflow-hidden cursor-pointer">
      {/* Image */}
      <img 
        src={game.imageUrl} 
        alt={game.title} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      
      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
      
      {/* Hover Reveal Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 bg-black/40 backdrop-blur-[2px]">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.2 }}
          className="bg-primary rounded-full p-4 shadow-lg shadow-primary/30"
        >
          <Play className="w-8 h-8 text-black fill-black ml-1" />
        </motion.div>
        <span className="mt-2 text-white font-bold tracking-wide text-sm uppercase">Jogar Agora</span>
      </div>

      {/* Static Info (Always Visible at Bottom) */}
      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
        <h3 className="text-white font-bold text-lg truncate">{game.title}</h3>
        <p className="text-white/60 text-xs uppercase tracking-wider">{game.provider}</p>
      </div>

      {/* Badges */}
      <div className="absolute top-2 left-2 flex gap-1">
        {game.isNew && (
          <span className="bg-blue-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shadow-lg">
            Novo
          </span>
        )}
        {game.isHot && (
          <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shadow-lg flex items-center gap-1">
            <Star className="w-3 h-3 fill-current" /> Hot
          </span>
        )}
      </div>
    </Link>
  );
}
