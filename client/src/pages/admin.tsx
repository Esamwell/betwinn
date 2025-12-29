import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertGameSchema, type InsertGame } from "@shared/schema";
import { useCreateGame } from "@/hooks/use-games";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { useLocation } from "wouter";
import { Loader2 } from "lucide-react";

export default function AdminPage() {
  const { user, isLoading } = useAuth();
  const [, setLocation] = useLocation();
  const createGame = useCreateGame();

  const form = useForm<InsertGame>({
    resolver: zodResolver(insertGameSchema),
    defaultValues: {
      title: "",
      description: "",
      category: "slots",
      provider: "",
      imageUrl: "",
      isNew: false,
      isHot: false,
    },
  });

  if (isLoading) return <div className="flex h-screen items-center justify-center"><Loader2 className="animate-spin" /></div>;

  // Simple admin check (in a real app, check isAdmin boolean from user object)
  // Assuming user object has isAdmin based on schema
  if (!user || !(user as any).isAdmin) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-background text-white gap-4">
        <h1 className="text-2xl font-bold text-red-500">Acesso Negado</h1>
        <p className="text-muted-foreground">Você não tem permissão para acessar esta página.</p>
        <Button onClick={() => setLocation("/")}>Voltar</Button>
      </div>
    );
  }

  function onSubmit(data: InsertGame) {
    createGame.mutate(data, {
      onSuccess: () => {
        form.reset();
        alert("Jogo criado com sucesso!");
      },
      onError: (err) => {
        alert(err.message);
      },
    });
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Header />
      
      <main className="lg:ml-64 pt-20 pb-12 px-4 md:px-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-white mb-8">Administração: Adicionar Jogo</h1>
          
          <div className="bg-card border border-white/5 rounded-xl p-6 shadow-xl">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Título do Jogo</FormLabel>
                      <FormControl>
                        <Input placeholder="Ex: Sweet Bonanza" {...field} className="bg-secondary/50 border-white/10 text-white" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Categoria</FormLabel>
                        <FormControl>
                          <select 
                            {...field} 
                            className="w-full h-10 rounded-md border border-white/10 bg-secondary/50 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                          >
                            <option value="slots">Slots</option>
                            <option value="live">Ao Vivo</option>
                            <option value="sports">Esportes</option>
                            <option value="table">Mesa</option>
                          </select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="provider"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Provedor</FormLabel>
                        <FormControl>
                          <Input placeholder="Ex: Pragmatic Play" {...field} className="bg-secondary/50 border-white/10 text-white" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="imageUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">URL da Imagem</FormLabel>
                      <FormControl>
                        <Input placeholder="https://..." {...field} className="bg-secondary/50 border-white/10 text-white" />
                      </FormControl>
                      <FormDescription className="text-xs">Use imagens do Unsplash ou hospedadas.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Descrição (Opcional)</FormLabel>
                      <FormControl>
                        <Input {...field} className="bg-secondary/50 border-white/10 text-white" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex gap-6">
                  <FormField
                    control={form.control}
                    name="isNew"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox checked={field.value} onCheckedChange={field.onChange} className="data-[state=checked]:bg-primary data-[state=checked]:text-black" />
                        </FormControl>
                        <FormLabel className="text-white font-normal cursor-pointer">
                          Marcar como NOVO
                        </FormLabel>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="isHot"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox checked={field.value} onCheckedChange={field.onChange} className="data-[state=checked]:bg-primary data-[state=checked]:text-black" />
                        </FormControl>
                        <FormLabel className="text-white font-normal cursor-pointer">
                          Marcar como HOT
                        </FormLabel>
                      </FormItem>
                    )}
                  />
                </div>

                <Button type="submit" disabled={createGame.isPending} className="w-full bg-primary text-black hover:bg-primary/90 font-bold">
                  {createGame.isPending ? "Salvando..." : "Adicionar Jogo"}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </main>
    </div>
  );
}
