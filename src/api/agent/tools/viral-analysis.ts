import { tool } from "ai";
import type { UIToolInvocation } from "ai";
import { z } from "zod";

export const analyzeViralPotentialTool = tool({
  description: "Analyze a piece of content for viral potential and provide optimization recommendations.",
  inputSchema: z.object({
    content: z.string().describe("The post caption, script, or content to analyze"),
    platform: z.enum(["facebook", "instagram", "tiktok", "linkedin"]),
    contentType: z.string(),
    viralScore: z.number().min(0).max(100).describe("Your assessed viral score"),
    strengths: z.array(z.string()).describe("What makes this content strong"),
    weaknesses: z.array(z.string()).describe("What could be improved"),
    optimizations: z.array(z.string()).describe("Specific improvements to boost virality"),
    bestPostingTimes: z.array(z.string()).describe("Optimal posting times in SAST for SA audience"),
    estimatedReach: z.string().describe("Estimated organic reach range e.g. '2K-15K'"),
    viralFactors: z.object({
      hookStrength: z.number().min(0).max(10),
      relatability: z.number().min(0).max(10),
      valueDelivery: z.number().min(0).max(10),
      callToAction: z.number().min(0).max(10),
      platformFit: z.number().min(0).max(10),
    }),
  }),
  async execute(input) {
    return {
      success: true,
      ...input,
      message: `Viral analysis complete. Score: ${input.viralScore}/100. Estimated reach: ${input.estimatedReach}`,
    };
  },
});

export type AnalyzeViralPotentialToolResult = UIToolInvocation<typeof analyzeViralPotentialTool>;
