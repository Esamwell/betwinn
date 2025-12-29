import { Link, useLocation } from "wouter";
import { Home, Gamepad2, Tv, Trophy, LifeBuoy, ShieldCheck, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { icon: Home, label: "Início", href: "/" },
  { icon: Gamepad2, label: "Cassino", href: "/casino" },
  { icon: Tv, label: "Ao Vivo", href: "/live" },
  { icon: Trophy, label: "Esportes", href: "/sports" },
];

const SECONDARY_NAV = [
  { icon: CreditCard, label: "Carteira", href: "/wallet" },
  { icon: LifeBuoy, label: "Suporte", href: "/support" },
  { icon: ShieldCheck, label: "Jogo Responsável", href: "/responsible-gaming" },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="hidden lg:flex flex-col w-64 h-screen fixed left-0 top-0 bg-card border-r border-border/50 z-50">
      {/* Logo */}
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2">
           <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center shadow-lg shadow-primary/20">
             <Gamepad2 className="w-5 h-5 text-black" />
           </div>
           <span className="text-xl font-extrabold tracking-tight text-white font-display">
             BET<span className="text-primary">WIN</span>
           </span>
        </Link>
      </div>

      {/* Main Nav */}
      <nav className="flex-1 px-4 space-y-8 overflow-y-auto py-4">
        <div>
          <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4 px-2">Menu Principal</h4>
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group",
                  location === item.href 
                    ? "bg-primary text-black font-bold shadow-lg shadow-primary/20" 
                    : "text-muted-foreground hover:text-white hover:bg-white/5"
                )}>
                  <item.icon className={cn("w-5 h-5", location === item.href ? "text-black" : "group-hover:text-primary transition-colors")} />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4 px-2">Outros</h4>
          <ul className="space-y-1">
            {SECONDARY_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group",
                  location === item.href 
                    ? "bg-white/10 text-white font-bold" 
                    : "text-muted-foreground hover:text-white hover:bg-white/5"
                )}>
                  <item.icon className="w-5 h-5 group-hover:text-white transition-colors" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Footer / CTA */}
      <div className="p-4 border-t border-white/5">
        <div className="bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl p-4 relative overflow-hidden group cursor-pointer">
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          <h5 className="font-bold text-white relative z-10">Bônus Diário</h5>
          <p className="text-xs text-white/80 mt-1 relative z-10">Resgate suas rodadas grátis agora!</p>
        </div>
      </div>
    </aside>
  );
}
