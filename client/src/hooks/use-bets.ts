import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, type Bet } from "@shared/routes";
import { useAuth } from "./use-auth";

// Place a bet on a game
export function usePlaceBet() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { gameId: number; amount: number }) => {
      const res = await fetch(api.bets.create.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to place bet");
      }
      return api.bets.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      // Invalidate user query to update balance
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      // Update bets list
      queryClient.invalidateQueries({ queryKey: [api.bets.list.path] });
    },
  });
}

// Get betting history
export function useBets() {
  return useQuery({
    queryKey: [api.bets.list.path],
    queryFn: async () => {
      const res = await fetch(api.bets.list.path);
      if (!res.ok) throw new Error("Failed to fetch history");
      return api.bets.list.responses[200].parse(await res.json());
    },
  });
}
