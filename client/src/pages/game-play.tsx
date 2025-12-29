import { useParams, useLocation } from "wouter";
import { useGame } from "@/hooks/use-games";
import { usePlaceBet } from "@/hooks/use-bets";
import { useAuth } from "@/hooks/use-auth";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, ArrowLeft, Trophy, AlertTriangle } from "lucide-react";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";
import Confetti from "react-confetti";
import useWindowSize from "react-use/lib/useWindowSize";

export default function GamePlay() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { data: game, isLoading: loadingGame } = useGame(Number(id));
  const { mutate: placeBet, isPending: spinning } = usePlaceBet();
  const { user } = useAuth();
  const { width, height } = useWindowSize();

  const [betAmount, setBetAmount] = useState<string>("10");
  const [lastWin, setLastWin] = useState<number | null>(null);

  const handlePlay = () => {
    if (!user) {
      toast({ title: "Login necessário", description: "Faça login para jogar.", variant: "destructive" });
      return;
    }
    
    const amount = parseFloat(betAmount);
    if (isNaN(amount) || amount <= 0) {
      toast({ title: "Valor inválido", description: "Insira um valor de aposta válido.", variant: "destructive" });
      return;
    }

    if (amount > Number(user.balance)) {
      toast({ title: "Saldo insuficiente", description: "Faça um depósito para continuar.", variant: "destructive" });
      return;
    }

    setLastWin(null);

    placeBet(
      { gameId: Number(id), amount },
      {
        onSuccess: (result) => {
          if (Number(result.winAmount) > 0) {
            setLastWin(Number(result.winAmount));
            toast({
              title: "Parabéns!",
              description: `Você ganhou R$ ${Number(result.winAmount).toFixed(2)}!`,
              className: "bg-green-600 text-white border-none",
            });
          } else {
            setLastWin(0);
          }
        },
      }
    );
  };

  if (loadingGame) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background text-primary">
        <Loader2 className="w-10 h-10 animate-spin" />
      </div>
    );
  }

  if (!game) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background text-white gap-4">
        <h1 className="text-2xl font-bold">Jogo não encontrado</h1>
        <Button onClick={() => setLocation("/")}>Voltar para Início</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {lastWin && lastWin > 0 && <Confetti width={width} height={height} recycle={false} numberOfPieces={500} />}
      
      <Sidebar />
      <Header />
      
      <main className="lg:ml-64 pt-20 pb-8 px-4 h-[calc(100vh-80px)] flex flex-col">
        <div className="mb-4">
          <Button variant="ghost" onClick={() => setLocation("/")} className="text-muted-foreground hover:text-white pl-0">
            <ArrowLeft className="w-4 h-4 mr-2" /> Voltar ao Lobby
          </Button>
        </div>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
          {/* Game Window */}
          <div className="lg:col-span-2 bg-black rounded-2xl border border-white/10 relative overflow-hidden flex flex-col items-center justify-center shadow-2xl">
            {/* This is a simulation visualization */}
            <div className="text-center space-y-6 relative z-10 p-8">
              <img src={game.imageUrl} alt={game.title} className="w-32 h-32 rounded-xl mx-auto object-cover shadow-2xl mb-4 border-2 border-white/10" />
              
              <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">{game.title}</h1>
              
              <div className="h-24 flex items-center justify-center">
                 {spinning ? (
                   <div className="text-2xl font-bold text-primary animate-pulse flex items-center gap-3">
                     <Loader2 className="animate-spin w-8 h-8" /> Girando...
                   </div>
                 ) : lastWin !== null ? (
                   <div className={`text-3xl font-bold ${lastWin > 0 ? "text-green-500 scale-110" : "text-muted-foreground"} transition-all duration-300`}>
                     {lastWin > 0 ? `GANHOU R$ ${lastWin.toFixed(2)}!` : "Tente Novamente"}
                   </div>
                 ) : (
                   <div className="text-xl text-white/50">Faça sua aposta para começar</div>
                 )}
              </div>
            </div>

            {/* Background effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-500/5" />
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
          </div>

          {/* Controls Panel */}
          <div className="bg-card border border-white/5 rounded-2xl p-6 flex flex-col shadow-xl">
            <div className="flex-1 space-y-6">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <span className="text-sm font-bold text-muted-foreground uppercase">Seu Saldo</span>
                <span className="text-xl font-mono font-bold text-primary">R$ {user ? Number(user.balance).toFixed(2) : "0.00"}</span>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Valor da Aposta (R$)</label>
                <div className="relative">
                  <Input 
                    type="number" 
                    value={betAmount} 
                    onChange={(e) => setBetAmount(e.target.value)}
                    className="bg-secondary/50 border-white/10 text-white font-mono text-lg h-12 pl-4 pr-12 focus:ring-primary/50"
                  />
                  <div className="absolute right-2 top-2 flex gap-1">
                    <button onClick={() => setBetAmount((prev) => (parseFloat(prev) * 2).toString())} className="text-[10px] bg-white/10 hover:bg-white/20 text-white px-2 py-1 rounded">2x</button>
                    <button onClick={() => setBetAmount((prev) => (parseFloat(prev) / 2).toString())} className="text-[10px] bg-white/10 hover:bg-white/20 text-white px-2 py-1 rounded">1/2</button>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-2 mt-2">
                  {[10, 20, 50, 100].map((val) => (
                    <button 
                      key={val} 
                      onClick={() => setBetAmount(val.toString())}
                      className="text-xs bg-white/5 hover:bg-white/10 text-white/80 py-1 rounded border border-white/5 transition-colors"
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8">
              <Button 
                size="lg" 
                className="w-full h-16 text-xl font-bold uppercase tracking-widest bg-gradient-to-r from-primary to-amber-500 hover:from-primary/90 hover:to-amber-500/90 text-black shadow-lg shadow-amber-500/20 active:scale-95 transition-all"
                onClick={handlePlay}
                disabled={spinning || !user}
              >
                {spinning ? "Processando..." : "APOSTAR"}
              </Button>
              
              {!user && (
                <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg flex items-center gap-3">
                   <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                   <p className="text-xs text-yellow-200">Faça login para apostar com dinheiro real.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
