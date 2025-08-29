import { sql } from "drizzle-orm";
import { pgTable, text, varchar, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const blogPosts = pgTable("blog_posts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  date: timestamp("date").notNull(),
  author: text("author").notNull(),
});

export const portfolioReturns = pgTable("portfolio_returns", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  ytd: real("ytd").notNull(),
  oneDay: real("one_day").notNull(),
  oneWeek: real("one_week").notNull(),
  oneMonth: real("one_month").notNull(),
  threeMonth: real("three_month").notNull(),
  sixMonth: real("six_month").notNull(),
  oneYear: real("one_year").notNull(),
  threeYear: real("three_year").notNull(),
  fiveYear: real("five_year").notNull(),
  dd: real("dd").notNull(),
  maxDD: real("max_dd").notNull(),
});

export const equityData = pgTable("equity_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: text("date").notNull(),
  portfolioValue: real("portfolio_value").notNull(),
  niftyValue: real("nifty_value").notNull(),
  drawdown: real("drawdown").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertBlogPostSchema = createInsertSchema(blogPosts).omit({
  id: true,
});

export const insertPortfolioReturnsSchema = createInsertSchema(portfolioReturns).omit({
  id: true,
});

export const insertEquityDataSchema = createInsertSchema(equityData).omit({
  id: true,
});

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type BlogPost = typeof blogPosts.$inferSelect;
export type InsertBlogPost = z.infer<typeof insertBlogPostSchema>;

export type PortfolioReturns = typeof portfolioReturns.$inferSelect;
export type InsertPortfolioReturns = z.infer<typeof insertPortfolioReturnsSchema>;

export type EquityData = typeof equityData.$inferSelect;
export type InsertEquityData = z.infer<typeof insertEquityDataSchema>;
