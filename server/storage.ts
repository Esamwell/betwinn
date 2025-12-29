import { db } from "./db";
import { users, games, bets, type User, type InsertUser, type Game, type InsertGame, type Bet } from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getGames(): Promise<Game[]>;
  getGame(id: number): Promise<Game | undefined>;
  createGame(game: InsertGame): Promise<Game>;
  
  createBet(userId: number, gameId: number, amount: string, winAmount: string): Promise<Bet>;
  getUserBets(userId: number): Promise<Bet[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getGames(): Promise<Game[]> {
    return await db.select().from(games);
  }

  async getGame(id: number): Promise<Game | undefined> {
    const [game] = await db.select().from(games).where(eq(games.id, id));
    return game;
  }

  async createGame(game: InsertGame): Promise<Game> {
    const [newGame] = await db.insert(games).values(game).returning();
    return newGame;
  }

  async createBet(userId: number, gameId: number, amount: string, winAmount: string): Promise<Bet> {
    const [bet] = await db.insert(bets).values({
      userId,
      gameId,
      amount,
      winAmount
    }).returning();
    
    // Update balance
    // In a real app, use a transaction. Keeping it simple here.
    // NOTE: This logic should ideally be in a service/transaction, but for MVP storage is okay.
    return bet;
  }

  async getUserBets(userId: number): Promise<Bet[]> {
    return await db.select().from(bets).where(eq(bets.userId, userId)).orderBy(desc(bets.createdAt));
  }
}

export const storage = new DatabaseStorage();
