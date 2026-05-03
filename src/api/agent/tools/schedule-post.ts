import { tool } from "ai";
import type { UIToolInvocation } from "ai";
import { z } from "zod";
import { env } from "cloudflare:workers";
import { drizzle } from "drizzle-orm/d1";
import { schedules, posts } from "../../database/schema";
import { eq } from "drizzle-orm";

export const schedulePostTool = tool({
  description: "Schedule a post for publication at a specific date and time. Uses optimal posting times for each platform.",
  inputSchema: z.object({
    postId: z.string().describe("The post ID to schedule"),
    platform: z.enum(["facebook", "instagram", "tiktok", "linkedin"]),
    scheduledAt: z.string().describe("ISO datetime string in SAST (UTC+2) e.g. 2026-05-04T09:00:00+02:00"),
    reason: z.string().optional().describe("Why this time was chosen (e.g. peak engagement window for SA audience)"),
  }),
  async execute({ postId, platform, scheduledAt, reason }) {
    try {
      const db = drizzle(env.DB);
      const id = `sched_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const now = new Date().toISOString();

      await db.insert(schedules).values({
        id,
        postId,
        platform,
        scheduledAt,
        status: "pending",
        createdAt: now,
      });

      // Update post status to scheduled
      await db.update(posts).set({ status: "scheduled", scheduledAt, updatedAt: now }).where(eq(posts.id, postId));

      const scheduledDate = new Date(scheduledAt);
      const formatted = scheduledDate.toLocaleString("en-ZA", {
        timeZone: "Africa/Johannesburg",
        weekday: "long",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });

      return {
        success: true,
        scheduleId: id,
        postId,
        platform,
        scheduledAt,
        formattedTime: formatted,
        reason,
        message: `Scheduled for ${formatted} SAST.${reason ? ` Reason: ${reason}` : ""}`,
      };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },
});

export type SchedulePostToolResult = UIToolInvocation<typeof schedulePostTool>;
