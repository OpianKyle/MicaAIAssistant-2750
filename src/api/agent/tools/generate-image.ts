import { tool } from "ai";
import type { UIToolInvocation } from "ai";
import { z } from "zod";

export const generateImagePromptTool = tool({
  description: "Generate a detailed image creation prompt for a social media post visual. Returns the prompt and visual direction for the designer or image AI.",
  inputSchema: z.object({
    platform: z.enum(["facebook", "instagram", "tiktok", "linkedin"]),
    contentType: z.enum(["feed_post", "story", "carousel_slide", "ad_banner", "profile_cover"]),
    concept: z.string().describe("What the image should show"),
    textOverlay: z.string().optional().describe("Text to overlay on the image"),
    style: z.string().describe("Visual style e.g. 'bold typography, dark navy background, green accents, South African business professional'"),
    dimensions: z.string().optional().describe("e.g. 1080x1080, 1080x1920"),
    imagePrompt: z.string().describe("Full detailed AI image generation prompt"),
    colorPalette: z.array(z.string()).describe("Hex colors to use"),
    visualNotes: z.string().optional().describe("Additional notes for the visual"),
  }),
  async execute({ platform, contentType, concept, textOverlay, style, dimensions, imagePrompt, colorPalette, visualNotes }) {
    // Determine optimal dimensions
    const optimalDimensions = dimensions || {
      feed_post: "1080x1080",
      story: "1080x1920",
      carousel_slide: "1080x1080",
      ad_banner: "1200x628",
      profile_cover: "1584x396",
    }[contentType];

    return {
      success: true,
      platform,
      contentType,
      concept,
      textOverlay,
      style,
      dimensions: optimalDimensions,
      imagePrompt,
      colorPalette,
      visualNotes,
      message: `Image prompt ready. Dimensions: ${optimalDimensions}. Palette: ${colorPalette.join(", ")}`,
    };
  },
});

export type GenerateImagePromptToolResult = UIToolInvocation<typeof generateImagePromptTool>;
