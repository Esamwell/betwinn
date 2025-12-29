import { Search, Bell, Wallet, User, LogOut, Loader2 } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Header() {
  const { user, isLoading, logout } = useAuth();

  return (
    <header className="h-16 border-b border-white/5 bg-background/80 backdrop-blur-md fixed top-0 right-0 left-0 lg:left-64 z-40 px-4 flex items-center justify-between">
      {/* Search Bar */}
      <div className="hidden md:flex items-center relative w-full max-w-md ml-4">
        <Search className="w-4 h-4 text-muted-foreground absolute left-3" />
        <input 
          type="text" 
          placeholder="Buscar jogos, provedores..." 
          className="w-full bg-secondary/50 border-none rounded-full py-2 pl-10 pr-4 text-sm text-white placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all"
        />
      </div>

      {/* Mobile Logo (Visible only on small screens) */}
      <div className="lg:hidden font-display font-bold text-xl">
        BET<span className="text-primary">WIN</span>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-3 ml-auto">
        {isLoading ? (
          <Loader2 className="w-5 h-5 text-primary animate-spin" />
        ) : user ? (
          <>
            <div className="hidden sm:flex items-center gap-2 bg-secondary/50 rounded-full px-4 py-1.5 border border-white/5">
              <span className="text-xs text-muted-foreground uppercase font-bold mr-1">Saldo</span>
              <span className="text-primary font-mono font-bold">R$ {Number(user.balance || 0).toFixed(2)}</span>
              <div className="w-px h-4 bg-white/10 mx-2" />
              <Button size="sm" className="h-6 px-2 text-xs bg-primary text-black hover:bg-primary/90">Depósito</Button>
            </div>

            <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:text-white relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-background" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full overflow-hidden border border-primary/20 hover:border-primary/50 transition-colors">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`} alt="Avatar" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-card border-white/10 text-white">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.username}</p>
                    <p className="text-xs leading-none text-muted-foreground">ID: {user.id}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-white/10" />
                <DropdownMenuItem className="cursor-pointer focus:bg-white/10 focus:text-white">
                  <User className="mr-2 h-4 w-4" />
                  <span>Perfil</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer focus:bg-white/10 focus:text-white">
                  <Wallet className="mr-2 h-4 w-4" />
                  <span>Carteira</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-white/10" />
                <DropdownMenuItem onClick={() => logout()} className="cursor-pointer text-red-400 focus:text-red-400 focus:bg-red-500/10">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Sair</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        ) : (
          <div className="flex items-center gap-2">
            <Link href="/api/login">
              <Button variant="ghost" className="text-muted-foreground hover:text-white hover:bg-white/5">Entrar</Button>
            </Link>
            <Link href="/api/login">
              <Button className="bg-primary text-black hover:bg-primary/90 font-bold shadow-lg shadow-primary/20">Criar Conta</Button>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
