import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

// Stock images from Unsplash
const SLIDES = [
  {
    id: 1,
    title: "Bônus de Boas-Vindas",
    description: "Receba até 100% de bônus no seu primeiro depósito e comece a ganhar hoje!",
    cta: "Resgatar Bônus",
    // casino chips and cards dark background
    image: "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?q=80&w=2070&auto=format&fit=crop", 
    accent: "from-yellow-500/80 to-amber-600/80"
  },
  {
    id: 2,
    title: "Torneio de Slots",
    description: "Participe do nosso torneio semanal e concorra a prêmios milionários.",
    cta: "Ver Detalhes",
    // slot machine neon lights
    image: "https://images.unsplash.com/photo-1518623489648-a173ef7824f3?q=80&w=2762&auto=format&fit=crop",
    accent: "from-purple-500/80 to-indigo-600/80"
  },
  {
    id: 3,
    title: "Cassino Ao Vivo",
    description: "A emoção de Vegas direto na sua tela com dealers reais 24h.",
    cta: "Jogar Agora",
    // roulette wheel close up
    image: "https://images.unsplash.com/photo-1605870445919-838d190e8e1b?q=80&w=2072&auto=format&fit=crop",
    accent: "from-red-500/80 to-rose-600/80"
  }
];

export function HeroCarousel() {
  const [emblaRef] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 5000 })]);

  return (
    <div className="w-full rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-white/5">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {SLIDES.map((slide) => (
            <div key={slide.id} className="relative flex-[0_0_100%] min-w-0 aspect-[21/9] md:aspect-[3/1]">
              {/* Background Image */}
              <img 
                src={slide.image} 
                alt={slide.title} 
                className="absolute inset-0 w-full h-full object-cover"
              />
              
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-r ${slide.accent} mix-blend-multiply opacity-80`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-16 max-w-3xl">
                <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 drop-shadow-lg font-display tracking-tight leading-tight">
                  {slide.title}
                </h2>
                <p className="text-white/90 text-sm md:text-lg mb-8 max-w-xl font-medium drop-shadow-md">
                  {slide.description}
                </p>
                <div>
                  <Button size="lg" className="bg-white text-black hover:bg-white/90 font-bold px-8 shadow-xl hover:scale-105 transition-transform duration-200">
                    {slide.cta} <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
