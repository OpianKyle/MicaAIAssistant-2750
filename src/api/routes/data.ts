import { Hono } from "hono";
import { drizzle } from "drizzle-orm/d1";
import { env } from "cloudflare:workers";
import { campaigns, posts, schedules, contentIdeas, chatMessages } from "../database/schema";
import { eq, desc } from "drizzle-orm";

export const dataRoutes = new Hono();

// Campaigns
dataRoutes.get("/campaigns", async (c) => {
  const db = drizzle(env.DB);
  const data = await db.select().from(campaigns).orderBy(desc(campaigns.createdAt)).limit(50);
  return c.json(data);
});

dataRoutes.patch("/campaigns/:id/status", async (c) => {
  const db = drizzle(env.DB);
  const { id } = c.req.param();
  const { status } = await c.req.json();
  await db.update(campaigns).set({ status, updatedAt: new Date().toISOString() }).where(eq(campaigns.id, id));
  return c.json({ success: true });
});

// Posts
dataRoutes.get("/posts", async (c) => {
  const db = drizzle(env.DB);
  const data = await db.select().from(posts).orderBy(desc(posts.createdAt)).limit(100);
  return c.json(data);
});

dataRoutes.patch("/posts/:id/status", async (c) => {
  const db = drizzle(env.DB);
  const { id } = c.req.param();
  const { status } = await c.req.json();
  await db.update(posts).set({ status, updatedAt: new Date().toISOString() }).where(eq(posts.id, id));
  return c.json({ success: true });
});

dataRoutes.delete("/posts/:id", async (c) => {
  const db = drizzle(env.DB);
  const { id } = c.req.param();
  await db.delete(posts).where(eq(posts.id, id));
  return c.json({ success: true });
});

// Schedules
dataRoutes.get("/schedules", async (c) => {
  const db = drizzle(env.DB);
  const data = await db.select().from(schedules).orderBy(desc(schedules.scheduledAt)).limit(100);
  return c.json(data);
});

// Content Ideas
dataRoutes.get("/ideas", async (c) => {
  const db = drizzle(env.DB);
  const data = await db.select().from(contentIdeas).orderBy(desc(contentIdeas.createdAt)).limit(50);
  return c.json(data);
});

// Stats
dataRoutes.get("/stats", async (c) => {
  const db = drizzle(env.DB);
  const allPosts = await db.select().from(posts).limit(1000);
  const allCampaigns = await db.select().from(campaigns).limit(100);
  const allIdeas = await db.select().from(contentIdeas).limit(100);

  return c.json({
    totalCampaigns: allCampaigns.length,
    activeCampaigns: allCampaigns.filter(c => c.status === "active").length,
    totalPosts: allPosts.length,
    scheduledPosts: allPosts.filter(p => p.status === "scheduled").length,
    publishedPosts: allPosts.filter(p => p.status === "published").length,
    draftPosts: allPosts.filter(p => p.status === "draft").length,
    pendingApproval: allPosts.filter(p => p.status === "pending_approval").length,
    totalIdeas: allIdeas.length,
    avgViralScore: allPosts.length > 0
      ? Math.round(allPosts.reduce((a, p) => a + (p.engagementScore || 0), 0) / allPosts.length)
      : 0,
  });
});
