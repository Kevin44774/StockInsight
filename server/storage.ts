import { type User, type InsertUser, type BlogPost, type InsertBlogPost, type PortfolioReturns, type InsertPortfolioReturns, type EquityData, type InsertEquityData } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getBlogPosts(): Promise<BlogPost[]>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;
  getPortfolioReturns(): Promise<PortfolioReturns[]>;
  createPortfolioReturns(returns: InsertPortfolioReturns): Promise<PortfolioReturns>;
  getEquityData(): Promise<EquityData[]>;
  createEquityData(data: InsertEquityData): Promise<EquityData>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private blogPosts: Map<string, BlogPost>;
  private portfolioReturns: Map<string, PortfolioReturns>;
  private equityData: Map<string, EquityData>;

  constructor() {
    this.users = new Map();
    this.blogPosts = new Map();
    this.portfolioReturns = new Map();
    this.equityData = new Map();
    
    // Initialize with sample data
    this.initializeSampleData();
  }

  private async initializeSampleData() {
    // Blog posts
    const blogPosts = [
      {
        title: "CM Fixed Income: Exiting Banking & PSU to Add a New Gilt Fund",
        excerpt: "We are increasing the duration of our Fixed Income portfolio to reflect the current macro conditions. We want to take advantage of increased higher rates to further increase the duration of the Gilt funds we hold. Read more...",
        content: "Full content of the blog post...",
        date: new Date("2024-04-18"),
        author: "Capitalanand Team"
      },
      {
        title: "Craftsman Automation: Poised for Growth Amid Temporary Headwinds",
        excerpt: "Unlock this post by trail. Craftsman Automation excels in making precise parts for cars and machines. Amidst temporary headwinds, looks resilient with a focus on growth and innovation...",
        content: "Full content of the blog post...",
        date: new Date("2024-04-05"),
        author: "Capitalanand Team"
      },
      {
        title: "The Focused Way of Investing: Our Four-Quadrant Strategy and FY24 Review",
        excerpt: "FY24 brought us a 42% gain in our Capitalanand Focused portfolio, gently outperforming the Nifty's 29%. It's been a bit of a rollercoaster, especially those last few months, but that's part of the equity investing. It's the having a compass...",
        content: "Full content of the blog post...",
        date: new Date("2024-04-03"),
        author: "Capitalanand Team"
      },
      {
        title: "Poonawalla Fincorp: One right step at a time",
        excerpt: "There are some patterns that are worth repeating. One such pattern is when a big company buys a struggling company, fixes old problems, and brings in new management...",
        content: "Full content of the blog post...",
        date: new Date("2024-03-25"),
        author: "Capitalanand Team"
      },
      {
        title: "A Small CAD for India, Yet Again",
        excerpt: "Yet again, India's Current Account Deficit is mere 10 bln in the quarter (Dec 2023), less than levels more than a decade back, and less than 2017-18 too. Why net of gold (it's net really a current account export...",
        content: "Full content of the blog post...",
        date: new Date("2024-03-18"),
        author: "Capitalanand Team"
      },
      {
        title: "CM Focused: Reducing our allocation to smallcaps & increasing weights",
        excerpt: "In the last few days, we have seen increased volatility in the mid and small-cap stocks. We have decided to rebalance our portfolio to reduce our allocation to smallcaps...",
        content: "Full content of the blog post...",
        date: new Date("2024-03-27"),
        author: "Capitalanand Team"
      }
    ];

    for (const post of blogPosts) {
      await this.createBlogPost(post);
    }

    // Portfolio returns data from Excel analysis
    const returnsData = [
      {
        name: "Focused",
        ytd: 14.35,
        oneDay: 0.89,
        oneWeek: 2.52,
        oneMonth: 7.71,
        threeMonth: 10.90,
        sixMonth: 34.60,
        oneYear: 53.56,
        threeYear: 107.38,
        fiveYear: 258.39,
        dd: 0.00,
        maxDD: -36.24
      },
      {
        name: "NIFTY50",
        ytd: 15.2,
        oneDay: 0.5,
        oneWeek: 2.1,
        oneMonth: 3.8,
        threeMonth: 8.5,
        sixMonth: 18.3,
        oneYear: 28.6,
        threeYear: 16.8,
        fiveYear: 15.2,
        dd: -2.1,
        maxDD: -24.8
      }
    ];

    for (const returns of returnsData) {
      await this.createPortfolioReturns(returns);
    }

    // Real equity curve data from Excel analysis
    const realEquityData = [
      { date: "2015-05", portfolioValue: 100.0, niftyValue: 100.0, drawdown: 0.0 },
      { date: "2015-06", portfolioValue: 99.27, niftyValue: 101.85, drawdown: -0.73 },
      { date: "2015-07", portfolioValue: 105.65, niftyValue: 103.68, drawdown: 0.0 },
      { date: "2015-08", portfolioValue: 99.97, niftyValue: 105.46, drawdown: -5.74 },
      { date: "2015-09", portfolioValue: 100.94, niftyValue: 107.17, drawdown: -4.82 },
      { date: "2015-10", portfolioValue: 100.49, niftyValue: 108.79, drawdown: -5.25 },
      { date: "2015-11", portfolioValue: 106.25, niftyValue: 110.3, drawdown: 0.0 },
      { date: "2015-12", portfolioValue: 108.3, niftyValue: 111.68, drawdown: 0.0 },
      { date: "2016-01", portfolioValue: 102.13, niftyValue: 112.92, drawdown: -6.86 },
      { date: "2016-02", portfolioValue: 89.54, niftyValue: 113.99, drawdown: -18.34 },
      { date: "2016-03", portfolioValue: 99.08, niftyValue: 114.88, drawdown: -9.64 },
      { date: "2016-04", portfolioValue: 104.33, niftyValue: 115.59, drawdown: -4.85 },
      { date: "2016-05", portfolioValue: 105.57, niftyValue: 116.1, drawdown: -3.72 },
      { date: "2016-06", portfolioValue: 108.12, niftyValue: 116.42, drawdown: -1.4 },
      { date: "2016-07", portfolioValue: 109.53, niftyValue: 116.53, drawdown: -0.52 },
      { date: "2016-08", portfolioValue: 113.08, niftyValue: 116.44, drawdown: -0.2 },
      { date: "2016-09", portfolioValue: 112.85, niftyValue: 116.15, drawdown: -1.94 },
      { date: "2016-10", portfolioValue: 115.75, niftyValue: 115.67, drawdown: -1.17 },
      { date: "2016-11", portfolioValue: 108.14, niftyValue: 115.0, drawdown: -7.66 },
      { date: "2016-12", portfolioValue: 106.65, niftyValue: 114.15, drawdown: -8.93 },
      { date: "2017-01", portfolioValue: 109.54, niftyValue: 113.14, drawdown: -6.47 },
      { date: "2017-02", portfolioValue: 113.96, niftyValue: 111.99, drawdown: -2.69 },
      { date: "2017-03", portfolioValue: 119.47, niftyValue: 110.7, drawdown: 0.0 },
      { date: "2017-04", portfolioValue: 123.94, niftyValue: 109.31, drawdown: -0.19 },
      { date: "2017-05", portfolioValue: 124.16, niftyValue: 107.82, drawdown: -1.36 },
      { date: "2017-06", portfolioValue: 125.58, niftyValue: 106.26, drawdown: -1.43 },
      { date: "2017-07", portfolioValue: 129.57, niftyValue: 104.65, drawdown: 0.0 },
      { date: "2017-08", portfolioValue: 131.04, niftyValue: 103.02, drawdown: -0.88 },
      { date: "2017-09", portfolioValue: 130.48, niftyValue: 101.39, drawdown: -4.43 },
      { date: "2017-10", portfolioValue: 138.08, niftyValue: 99.79, drawdown: -0.22 },
      { date: "2017-11", portfolioValue: 142.34, niftyValue: 98.23, drawdown: -0.94 },
      { date: "2017-12", portfolioValue: 147.44, niftyValue: 96.74, drawdown: -0.22 },
      { date: "2018-01", portfolioValue: 146.99, niftyValue: 95.34, drawdown: -2.42 },
      { date: "2018-02", portfolioValue: 146.02, niftyValue: 94.05, drawdown: -3.07 },
      { date: "2018-03", portfolioValue: 142.01, niftyValue: 92.89, drawdown: -5.73 },
      { date: "2018-04", portfolioValue: 148.37, niftyValue: 91.88, drawdown: -1.51 },
      { date: "2018-05", portfolioValue: 144.39, niftyValue: 91.03, drawdown: -4.15 },
      { date: "2018-06", portfolioValue: 142.66, niftyValue: 90.35, drawdown: -5.3 },
      { date: "2018-07", portfolioValue: 148.33, niftyValue: 89.86, drawdown: -1.53 },
      { date: "2018-08", portfolioValue: 153.75, niftyValue: 89.57, drawdown: 0.0 },
      { date: "2018-09", portfolioValue: 143.09, niftyValue: 89.47, drawdown: -7.05 },
      { date: "2018-10", portfolioValue: 140.05, niftyValue: 89.58, drawdown: -9.03 },
      { date: "2018-11", portfolioValue: 145.14, niftyValue: 89.89, drawdown: -5.72 },
      { date: "2018-12", portfolioValue: 145.56, niftyValue: 90.4, drawdown: -5.45 },
      { date: "2019-01", portfolioValue: 142.3, niftyValue: 91.1, drawdown: -7.57 },
      { date: "2019-02", portfolioValue: 137.54, niftyValue: 91.99, drawdown: -10.66 },
      { date: "2019-03", portfolioValue: 149.64, niftyValue: 93.06, drawdown: -2.8 },
      { date: "2019-04", portfolioValue: 148.42, niftyValue: 94.28, drawdown: -3.59 },
      { date: "2019-05", portfolioValue: 152.78, niftyValue: 95.66, drawdown: -1.21 },
      { date: "2019-06", portfolioValue: 150.92, niftyValue: 97.17, drawdown: -2.41 },
      { date: "2019-07", portfolioValue: 141.24, niftyValue: 98.78, drawdown: -8.67 },
      { date: "2019-08", portfolioValue: 138.81, niftyValue: 100.49, drawdown: -10.24 },
      { date: "2019-09", portfolioValue: 144.07, niftyValue: 102.27, drawdown: -6.84 },
      { date: "2019-10", portfolioValue: 158.72, niftyValue: 104.1, drawdown: 0.0 },
      { date: "2019-11", portfolioValue: 156.19, niftyValue: 105.95, drawdown: -1.6 },
      { date: "2019-12", portfolioValue: 151.34, niftyValue: 107.8, drawdown: -4.65 },
      { date: "2020-01", portfolioValue: 153.2, niftyValue: 109.63, drawdown: -3.48 },
      { date: "2020-02", portfolioValue: 142.62, niftyValue: 111.42, drawdown: -10.14 },
      { date: "2020-03", portfolioValue: 112.37, niftyValue: 113.13, drawdown: -29.21 },
      { date: "2020-04", portfolioValue: 131.23, niftyValue: 114.75, drawdown: -17.32 },
      { date: "2020-05", portfolioValue: 135.14, niftyValue: 116.27, drawdown: -14.86 },
      { date: "2020-06", portfolioValue: 148.43, niftyValue: 117.65, drawdown: -6.48 },
      { date: "2020-07", portfolioValue: 167.21, niftyValue: 118.89, drawdown: 0.0 },
      { date: "2020-08", portfolioValue: 174.11, niftyValue: 119.96, drawdown: -4.71 },
      { date: "2020-09", portfolioValue: 181.61, niftyValue: 120.86, drawdown: -3.23 },
      { date: "2020-10", portfolioValue: 183.02, niftyValue: 121.58, drawdown: -2.48 },
      { date: "2020-11", portfolioValue: 195.2, niftyValue: 122.1, drawdown: 0.0 },
      { date: "2020-12", portfolioValue: 217.25, niftyValue: 122.42, drawdown: -0.08 },
      { date: "2021-01", portfolioValue: 215.37, niftyValue: 122.53, drawdown: -6.88 },
      { date: "2021-02", portfolioValue: 232.22, niftyValue: 122.45, drawdown: -1.24 },
      { date: "2021-03", portfolioValue: 245.05, niftyValue: 122.17, drawdown: -0.93 },
      { date: "2021-04", portfolioValue: 266.39, niftyValue: 121.69, drawdown: 0.0 },
      { date: "2021-05", portfolioValue: 290.46, niftyValue: 121.02, drawdown: 0.0 },
      { date: "2021-06", portfolioValue: 292.51, niftyValue: 120.18, drawdown: -0.93 },
      { date: "2021-07", portfolioValue: 313.78, niftyValue: 119.18, drawdown: 0.0 },
      { date: "2021-08", portfolioValue: 314.48, niftyValue: 118.03, drawdown: -1.76 },
      { date: "2021-09", portfolioValue: 329.08, niftyValue: 116.74, drawdown: -1.36 },
      { date: "2021-10", portfolioValue: 330.28, niftyValue: 115.35, drawdown: -7.26 },
      { date: "2021-11", portfolioValue: 332.41, niftyValue: 113.86, drawdown: -6.67 },
      { date: "2021-12", portfolioValue: 338.14, niftyValue: 112.3, drawdown: -5.06 },
      { date: "2022-01", portfolioValue: 338.96, niftyValue: 110.7, drawdown: -4.83 },
      { date: "2022-02", portfolioValue: 318.81, niftyValue: 109.07, drawdown: -10.48 },
      { date: "2022-03", portfolioValue: 347.45, niftyValue: 107.44, drawdown: -2.44 },
      { date: "2022-04", portfolioValue: 347.1, niftyValue: 105.83, drawdown: -4.99 },
      { date: "2022-05", portfolioValue: 322.65, niftyValue: 104.27, drawdown: -11.69 },
      { date: "2022-06", portfolioValue: 303.19, niftyValue: 102.78, drawdown: -17.01 },
      { date: "2022-07", portfolioValue: 334.62, niftyValue: 101.38, drawdown: -8.41 },
      { date: "2022-08", portfolioValue: 352.23, niftyValue: 100.08, drawdown: -3.59 },
      { date: "2022-09", portfolioValue: 354.61, niftyValue: 98.92, drawdown: -5.71 },
      { date: "2022-10", portfolioValue: 365.68, niftyValue: 97.9, drawdown: -2.77 },
      { date: "2022-11", portfolioValue: 379.85, niftyValue: 97.05, drawdown: 0.0 },
      { date: "2022-12", portfolioValue: 373.44, niftyValue: 96.37, drawdown: -4.31 },
      { date: "2023-01", portfolioValue: 352.67, niftyValue: 95.88, drawdown: -9.64 },
      { date: "2023-02", portfolioValue: 335.18, niftyValue: 95.58, drawdown: -14.12 },
      { date: "2023-03", portfolioValue: 336.33, niftyValue: 95.47, drawdown: -13.82 },
      { date: "2023-04", portfolioValue: 357.61, niftyValue: 95.58, drawdown: -8.37 },
      { date: "2023-05", portfolioValue: 362.39, niftyValue: 95.88, drawdown: -7.15 },
      { date: "2023-06", portfolioValue: 378.61, niftyValue: 96.38, drawdown: -2.99 },
      { date: "2023-07", portfolioValue: 402.34, niftyValue: 97.08, drawdown: 0.0 },
      { date: "2023-08", portfolioValue: 406.95, niftyValue: 97.97, drawdown: 0.0 },
      { date: "2023-09", portfolioValue: 415.5, niftyValue: 99.03, drawdown: -2.54 },
      { date: "2023-10", portfolioValue: 399.67, niftyValue: 100.25, drawdown: -6.26 },
      { date: "2023-11", portfolioValue: 431.57, niftyValue: 101.62, drawdown: 0.0 },
      { date: "2023-12", portfolioValue: 466.35, niftyValue: 103.13, drawdown: 0.0 },
      { date: "2024-01", portfolioValue: 498.94, niftyValue: 104.74, drawdown: 0.0 },
      { date: "2024-02", portfolioValue: 502.75, niftyValue: 106.45, drawdown: -2.01 },
      { date: "2024-03", portfolioValue: 503.27, niftyValue: 108.23, drawdown: -2.91 },
      { date: "2024-04", portfolioValue: 535.98, niftyValue: 110.05, drawdown: 0.0 }
    ];

    for (const dataPoint of realEquityData) {
      await this.createEquityData(dataPoint);
    }
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values()).sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  async createBlogPost(insertPost: InsertBlogPost): Promise<BlogPost> {
    const id = randomUUID();
    const post: BlogPost = { ...insertPost, id };
    this.blogPosts.set(id, post);
    return post;
  }

  async getPortfolioReturns(): Promise<PortfolioReturns[]> {
    return Array.from(this.portfolioReturns.values());
  }

  async createPortfolioReturns(insertReturns: InsertPortfolioReturns): Promise<PortfolioReturns> {
    const id = randomUUID();
    const returns: PortfolioReturns = { ...insertReturns, id };
    this.portfolioReturns.set(id, returns);
    return returns;
  }

  async getEquityData(): Promise<EquityData[]> {
    return Array.from(this.equityData.values()).sort(
      (a, b) => a.date.localeCompare(b.date)
    );
  }

  async createEquityData(insertData: InsertEquityData): Promise<EquityData> {
    const id = randomUUID();
    const data: EquityData = { ...insertData, id };
    this.equityData.set(id, data);
    return data;
  }
}

export const storage = new MemStorage();
