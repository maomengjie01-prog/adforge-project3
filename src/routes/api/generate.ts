import { createFileRoute } from "@tanstack/react-router";

const PLATFORM_PROMPTS: Record<string, string> = {
  amazon: "Amazon listing style, professional product photography, white background, high conversion",
  temu: "Temu marketplace style, vibrant colors, deal-focused, eye-catching promotional",
  tiktok: "TikTok ad style, trendy, youth-oriented, dynamic and engaging",
  facebook: "Facebook ad style, social media optimized, lifestyle oriented",
  instagram: "Instagram aesthetic, visually stunning, lifestyle and aspirational",
};

const LANG_MAP: Record<string, string> = {
  en: "English", zh: "Chinese", es: "Spanish", fr: "French", de: "German", ja: "Japanese", ar: "Arabic"
};

export const Route = createFileRoute("/api/generate")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = await request.json();
          const { name, sellingPoints, platform, language, quantity } = body;

          if (!name || !sellingPoints) {
            return Response.json({ error: "Missing required fields" }, { status: 400 });
          }

          const lang = LANG_MAP[language] || "English";
          const platStyle = PLATFORM_PROMPTS[platform] || "e-commerce";
          const count = Math.min(Math.max(Number(quantity) || 3, 1), 10);

          const copies: string[] = [];
          for (let i = 0; i < count; i++) {
            const styles = ["professional and persuasive", "casual and trendy", "data-driven and factual", "emotional and storytelling", "urgent and action-oriented", "humorous and catchy", "minimalist and elegant", "benefit-focused", "comparison style", "question-hook style"];
            const style = styles[i % styles.length];

            const prompt = `Write a ${style} e-commerce ad copy in ${lang} for "${name}" on ${platform}. Key selling points: ${sellingPoints}. Style: ${platStyle}. Keep it under 200 characters, include emojis where appropriate. Output ONLY the ad copy text, nothing else.`;
            
            try {
              const res = await fetch("https://text.pollinations.ai/" + encodeURIComponent(prompt), {
                method: "GET",
              });
              const text = await res.text();
              copies.push(text.trim());
            } catch {
              copies.push(`${name} - ${sellingPoints} | Shop now on ${platform}!`);
            }
          }

          return Response.json({ copies });
        } catch (error) {
          return Response.json({ error: "Generation failed" }, { status: 500 });
        }
      },
    },
  },
});
