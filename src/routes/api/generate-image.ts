import { createFileRoute } from "@tanstack/react-router";

const PLATFORM_STYLES: Record<string, string> = {
  amazon: "clean white background, professional product photography, studio lighting, Amazon listing style",
  temu: "vibrant colorful promotional banner, deal badge, eye-catching, Temu marketplace style",
  tiktok: "trendy social media ad, dynamic, youth-oriented, TikTok style vertical format",
  facebook: "Facebook ad format, lifestyle photography, social engagement optimized",
  instagram: "Instagram aesthetic, beautiful composition, aspirational lifestyle, square format",
};

export const Route = createFileRoute("/api/generate-image")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = await request.json();
          const { name, sellingPoints, platform, quantity } = body;

          if (!name) {
            return Response.json({ error: "Product name required" }, { status: 400 });
          }

          const style = PLATFORM_STYLES[platform] || "e-commerce product ad";
          const count = Math.min(Math.max(Number(quantity) || 3, 1), 10);

          const variations = [
            "hero product shot",
            "lifestyle usage scene",
            "promotional banner with text overlay",
            "minimalist product display",
            "comparison infographic",
            "social media carousel slide",
            "unboxing experience",
            "close-up detail shot",
            "seasonal promotional",
            "user testimonial visual",
          ];

          const images: string[] = [];
          for (let i = 0; i < count; i++) {
            const variation = variations[i % variations.length];
            const prompt = `${variation} for ${name}, ${sellingPoints || ""}, ${style}, high quality commercial photography, 4k`;
            const seed = Math.floor(Math.random() * 999999);
            const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=1024&seed=${seed}&nologo=true`;
            images.push(url);
          }

          return Response.json({ images });
        } catch (error) {
          return Response.json({ error: "Image generation failed" }, { status: 500 });
        }
      },
    },
  },
});
