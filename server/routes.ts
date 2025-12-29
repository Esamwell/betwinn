import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth } from "./auth";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  setupAuth(app);

  app.get(api.games.list.path, async (req, res) => {
    const games = await storage.getGames();
    res.json(games);
  });

  app.get(api.games.get.path, async (req, res) => {
    const game = await storage.getGame(Number(req.params.id));
    if (!game) return res.status(404).json({ message: "Game not found" });
    res.json(game);
  });

  app.post(api.games.create.path, async (req, res) => {
    if (!req.isAuthenticated() || !(req.user as any).isAdmin) {
      return res.status(403).json({ message: "Unauthorized" });
    }
    try {
      const input = api.games.create.input.parse(req.body);
      const game = await storage.createGame(input);
      res.status(201).json(game);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json(err.errors);
      }
      throw err;
    }
  });

  app.post(api.bets.create.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send();
    
    // Simulate bet logic
    const input = api.bets.create.input.parse(req.body);
    const won = Math.random() > 0.5;
    const winAmount = won ? (input.amount * 2).toString() : "0";
    
    const bet = await storage.createBet(
      (req.user as any).id,
      input.gameId,
      input.amount.toString(),
      winAmount
    );
    
    res.status(201).json(bet);
  });

  app.get(api.bets.list.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send();
    const bets = await storage.getUserBets((req.user as any).id);
    res.json(bets);
  });

  // Seed data if empty
  const games = await storage.getGames();
  if (games.length === 0) {
    await storage.createGame({
      title: "Fortune Tiger",
      description: "O jogo do tigre!",
      category: "slots",
      provider: "PG Soft",
      imageUrl: "https://images.unsplash.com/photo-1632213702844-1e0615781374?auto=format&fit=crop&q=80&w=300&h=300",
      isHot: true
    });
    await storage.createGame({
      title: "Aviator",
      description: "Voe alto!",
      category: "crash",
      provider: "Spribe",
      imageUrl: "https://images.unsplash.com/photo-1559653066-681b4d08b3ba?auto=format&fit=crop&q=80&w=300&h=300",
      isHot: true
    });
    await storage.createGame({
      title: "Roulette Live",
      description: "Roleta ao vivo",
      category: "live",
      provider: "Evolution",
      imageUrl: "https://images.unsplash.com/photo-1606167668584-78701c57f13d?auto=format&fit=crop&q=80&w=300&h=300",
      isNew: true
    });
  }

  return httpServer;
}
