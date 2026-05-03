import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";

export const campaigns = sqliteTable("campaigns", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  goal: text("goal").notNull(), // awareness | leads | sales | engagement | followers
  platforms: text("platforms").notNull(), // JSON array
  status: text("status").notNull().default("draft"), // draft | active | paused | completed
  startDate: text("start_date"),
  endDate: text("end_date"),
  budget: real("budget"),
  targetAudience: text("target_audience"),
  tone: text("tone"),
  notes: text("notes"),
  postsCreated: integer("posts_created").default(0),
  postsPublished: integer("posts_published").default(0),
  createdAt: text("created_at").notNull().default(""),
  updatedAt: text("updated_at").notNull().default(""),
});

export const posts = sqliteTable("posts", {
  id: text("id").primaryKey(),
  campaignId: text("campaign_id"),
  platform: text("platform").notNull(), // facebook | instagram | tiktok | linkedin
  contentType: text("content_type").notNull(), // image | carousel | video_script | story | long_form | ad_copy
  status: text("status").notNull().default("draft"), // draft | scheduled | published | pending_approval | rejected
  caption: text("caption"),
  hook: text("hook"),
  hashtags: text("hashtags"), // JSON array
  imageUrl: text("image_url"),
  videoScript: text("video_script"),
  adCopy: text("ad_copy"),
  isPaidAd: integer("is_paid_ad", { mode: "boolean" }).default(false),
  scheduledAt: text("scheduled_at"),
  publishedAt: text("published_at"),
  platformPostId: text("platform_post_id"),
  engagementScore: real("engagement_score"), // Mica's viral potential score 0-100
  notes: text("notes"),
  createdAt: text("created_at").notNull().default(""),
  updatedAt: text("updated_at").notNull().default(""),
});

export const schedules = sqliteTable("schedules", {
  id: text("id").primaryKey(),
  postId: text("post_id").notNull(),
  platform: text("platform").notNull(),
  scheduledAt: text("scheduled_at").notNull(),
  status: text("status").notNull().default("pending"), // pending | published | failed | cancelled
  publishedAt: text("published_at"),
  error: text("error"),
  createdAt: text("created_at").notNull().default(""),
});

export const chatMessages = sqliteTable("chat_messages", {
  id: text("id").primaryKey(),
  role: text("role").notNull(), // user | assistant
  content: text("content").notNull(),
  toolCalls: text("tool_calls"), // JSON
  metadata: text("metadata"), // JSON - any extra data
  createdAt: text("created_at").notNull().default(""),
});

export const contentIdeas = sqliteTable("content_ideas", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  platform: text("platform"),
  contentType: text("content_type"),
  viralScore: real("viral_score"),
  hook: text("hook"),
  status: text("status").default("idea"), // idea | in_progress | done
  campaignId: text("campaign_id"),
  createdAt: text("created_at").notNull().default(""),
});
