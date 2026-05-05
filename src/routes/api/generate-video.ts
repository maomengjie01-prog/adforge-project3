import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/generate-video")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = await request.json();
          const { name, sellingPoints, platform, quantity } = body;

          if (!name) {
            return Response.json({ error: "Product name required" }, { status: 400 });
          }

          const count = Math.min(Math.max(Number(quantity) || 2, 1), 5);

          const videoStyles = [
            "product showcase 360 rotation with dramatic lighting",
            "lifestyle usage demonstration in modern setting",
            "unboxing and first impressions review style",
            "before and after comparison demonstration",
            "fast-paced promotional montage with text overlays",
          ];

          const videos: string[] = [];
          for (let i = 0; i < count; i++) {
            const style = videoStyles[i % videoStyles.length];
            const prompt = `${style} for ${name}, ${sellingPoints || ""}, ${platform} ad, professional commercial quality`;
            const seed = Math.floor(Math.random() * 999999);
            const url = `https://video.pollinations.ai/generate?prompt=${encodeURIComponent(prompt)}&seed=${seed}`;
            videos.push(url);
          }

          return Response.json({ videos });
        } catch (error) {
          return Response.json({ error: "Video generation failed" }, { status: 500 });
        }
      },
    },
  },
});
