import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductInputPanel, type ProductInput } from "@/components/ProductInputPanel";
import { CopyGeneratorModule } from "@/components/CopyGeneratorModule";
import { ImageGeneratorModule } from "@/components/ImageGeneratorModule";
import { VideoGeneratorModule } from "@/components/VideoGeneratorModule";
import { InspirationGallery } from "@/components/InspirationGallery";
import { useState } from "react";
import { Zap, Globe, BarChart3, Shield } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AdForge — 跨境电商AI广告生成工具" },
      { name: "description", content: "一站式AI广告素材生成平台，支持文案、图片、视频三合一，覆盖Amazon、Temu、TikTok等主流电商平台" },
      { property: "og:title", content: "AdForge — 跨境电商AI广告生成工具" },
      { property: "og:description", content: "一站式AI广告素材生成，覆盖多平台多语言" },
    ],
  }),
  component: Index,
});

function Index() {
  const [input, setInput] = useState<ProductInput>({
    name: "",
    sellingPoints: "",
    platform: "amazon",
    language: "en",
  });

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      {/* Hero */}
      <section className="gradient-hero px-4 py-16 text-center sm:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-primary-foreground/20 px-3 py-1 text-xs font-medium text-primary-foreground">
            <Zap className="h-3 w-3" /> AI驱动 · 三合一广告生成
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-primary-foreground sm:text-5xl">
            跨境电商广告
            <br />
            <span className="opacity-90">一键生成</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-primary-foreground/80">
            文案 · 图片 · 视频 三位一体，覆盖 Amazon、Temu、TikTok 等主流平台，支持7种语言
          </p>
        </div>
      </section>

      {/* Stats bar */}
      <div className="border-b bg-card">
        <div className="mx-auto grid max-w-4xl grid-cols-3 divide-x py-5 text-center">
          <div>
            <div className="flex items-center justify-center gap-1.5 text-primary">
              <Globe className="h-4 w-4" /><span className="text-lg font-bold">7</span>
            </div>
            <p className="text-xs text-muted-foreground">支持语言</p>
          </div>
          <div>
            <div className="flex items-center justify-center gap-1.5 text-primary">
              <BarChart3 className="h-4 w-4" /><span className="text-lg font-bold">5+</span>
            </div>
            <p className="text-xs text-muted-foreground">电商平台</p>
          </div>
          <div>
            <div className="flex items-center justify-center gap-1.5 text-primary">
              <Shield className="h-4 w-4" /><span className="text-lg font-bold">3合1</span>
            </div>
            <p className="text-xs text-muted-foreground">素材类型</p>
          </div>
        </div>
      </div>

      {/* Main workspace */}
      <section className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Left: Input */}
          <div className="w-full shrink-0 lg:w-80">
            <div className="sticky top-20 rounded-xl border bg-card p-5 shadow-sm">
              <ProductInputPanel value={input} onChange={setInput} />
            </div>
          </div>

          {/* Right: Output modules */}
          <div className="flex-1 space-y-6">
            <CopyGeneratorModule input={input} />
            <ImageGeneratorModule input={input} />
            <VideoGeneratorModule input={input} />
          </div>
        </div>
      </section>

      {/* Inspiration */}
      <section className="border-t bg-card">
        <InspirationGallery />
      </section>

      <Footer />
    </div>
  );
}
