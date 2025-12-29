import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { HeroCarousel } from "@/components/home/hero-carousel";
import { useGames } from "@/hooks/use-games";
import { GameCard } from "@/components/ui/game-card";
import { Loader2, Flame, Trophy, Tv } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const { data: topGames, isLoading } = useGames({ category: "slots" }); // Mock filter for example

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Header />
      
      <main className="lg:ml-64 pt-20 pb-12 px-4 md:px-8 space-y-12">
        {/* Hero Section */}
        <section>
          <HeroCarousel />
        </section>

        {/* Categories / Quick Links */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Slots Populares", icon: Flame, color: "text-orange-500", bg: "bg-orange-500/10" },
            { label: "Jogos Ao Vivo", icon: Tv, color: "text-purple-500", bg: "bg-purple-500/10" },
            { label: "Torneios", icon: Trophy, color: "text-yellow-500", bg: "bg-yellow-500/10" },
            { label: "Roleta", icon: Loader2, color: "text-green-500", bg: "bg-green-500/10" },
          ].map((cat, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.02 }}
              className={`flex items-center gap-4 p-4 rounded-xl border border-white/5 cursor-pointer hover:border-white/20 transition-colors ${cat.bg}`}
            >
              <cat.icon className={`w-8 h-8 ${cat.color}`} />
              <span className="font-bold text-white text-sm md:text-base">{cat.label}</span>
            </motion.div>
          ))}
        </section>

        {/* Featured Games Grid */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Flame className="w-6 h-6 text-orange-500 fill-orange-500" />
              Populares
            </h2>
            <button className="text-sm text-primary hover:underline font-medium">Ver Todos</button>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="aspect-[3/4] bg-white/5 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {topGames?.map((game) => (
                <motion.div
                  key={game.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3 }}
                >
                  <GameCard game={game} />
                </motion.div>
              ))}
            </div>
          )}
        </section>
        
        {/* Footer info */}
        <footer className="mt-20 border-t border-white/5 pt-12 pb-8 text-center">
          <div className="flex justify-center gap-8 mb-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Payment Logos Placeholders */}
            <div className="h-8 w-12 bg-white/20 rounded" title="PIX"></div>
            <div className="h-8 w-12 bg-white/20 rounded" title="Visa"></div>
            <div className="h-8 w-12 bg-white/20 rounded" title="Mastercard"></div>
            <div className="h-8 w-12 bg-white/20 rounded" title="Crypto"></div>
          </div>
          <p className="text-xs text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            BetWin é operado por BW Group N.V., registrado sob o número 123456, com endereço em Heelsumstraat 51, Curaçao. 
            Esta empresa é licenciada e regulamentada pelas leis de Curaçao sob a licença mestre de Gaming Services Provider N.V. #365/JAZ.
          </p>
          <p className="text-xs text-muted-foreground mt-4">
            &copy; 2025 BetWin. Todos os direitos reservados. 18+ Jogue com responsabilidade.
          </p>
        </footer>
      </main>
    </div>
  );
}
