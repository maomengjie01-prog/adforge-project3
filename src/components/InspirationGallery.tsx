import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, ImageIcon, Video, Lightbulb } from "lucide-react";

const COPY_EXAMPLES = [
  { platform: "Amazon", text: "🔥 Flash Deal! Premium Wireless Earbuds - 40H Battery, ANC, Hi-Fi Sound. Limited Time 30% OFF. Free Prime Delivery. ⭐ 4.8/5 Stars from 10K+ Reviews!" },
  { platform: "TikTok", text: "POV: You finally found earbuds that don't die mid-workout 🎧💪 40 hours battery + noise cancelling = chef's kiss. Link in bio! #TikTokMadeMeBuyIt" },
  { platform: "Facebook", text: "Tired of earbuds that die after 2 hours? Our wireless earbuds last 40 HOURS with active noise cancellation. Perfect for commutes, workouts & WFH. Shop now →" },
  { platform: "Instagram", text: "Sound meets style ✨ Premium wireless earbuds with 40h battery life & crystal clear ANC. Your daily companion for music, calls & focus. 🎵 Tap to shop!" },
  { platform: "Temu", text: "【工厂直销】无线蓝牙降噪耳机 | 40小时超长续航 | Hi-Fi级音质 | 限时特惠 $19.99 原价$59.99 | 🔥已售50000+" },
];

const IMAGE_STYLES = [
  { name: "极简白底", desc: "干净白色背景，产品居中，专业打光" },
  { name: "场景化", desc: "生活场景中使用产品，增强代入感" },
  { name: "对比图", desc: "Before/After 或竞品对比，突出优势" },
  { name: "信息图", desc: "产品特性标注，数据可视化展示" },
];

const VIDEO_STYLES = [
  { name: "产品展示", desc: "360°旋转展示，细节特写，专业转场" },
  { name: "使用场景", desc: "真实场景演示，展示产品使用体验" },
  { name: "口播种草", desc: "KOL风格推荐，适合TikTok/Instagram" },
  { name: "对比测评", desc: "与竞品对比测试，数据说话" },
];

export function InspirationGallery() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="mb-10 text-center">
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
          <Lightbulb className="h-3 w-3" /> 创意灵感库
        </div>
        <h2 className="text-2xl font-bold text-foreground sm:text-3xl">优秀广告素材案例</h2>
        <p className="mt-2 text-muted-foreground">参考各平台高转化广告风格，为您的产品找到最佳表达方式</p>
      </div>

      <Tabs defaultValue="copy" className="mx-auto max-w-4xl">
        <TabsList className="mx-auto mb-6 grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="copy" className="gap-1.5">
            <FileText className="h-3.5 w-3.5" />文案
          </TabsTrigger>
          <TabsTrigger value="image" className="gap-1.5">
            <ImageIcon className="h-3.5 w-3.5" />图片
          </TabsTrigger>
          <TabsTrigger value="video" className="gap-1.5">
            <Video className="h-3.5 w-3.5" />视频
          </TabsTrigger>
        </TabsList>

        <TabsContent value="copy">
          <div className="grid gap-3 sm:grid-cols-2">
            {COPY_EXAMPLES.map((ex, i) => (
              <Card key={i} className="border shadow-none">
                <CardHeader className="pb-2">
                  <CardTitle className="text-xs font-semibold text-primary">{ex.platform}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-foreground/80">{ex.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="image">
          <div className="grid gap-3 sm:grid-cols-2">
            {IMAGE_STYLES.map((s, i) => (
              <Card key={i} className="border shadow-none">
                <CardContent className="p-5">
                  <div className="mb-3 flex h-28 items-center justify-center rounded-lg bg-gradient-to-br from-secondary to-accent">
                    <ImageIcon className="h-8 w-8 text-primary/40" />
                  </div>
                  <h4 className="text-sm font-semibold text-foreground">{s.name}</h4>
                  <p className="mt-1 text-xs text-muted-foreground">{s.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="video">
          <div className="grid gap-3 sm:grid-cols-2">
            {VIDEO_STYLES.map((s, i) => (
              <Card key={i} className="border shadow-none">
                <CardContent className="p-5">
                  <div className="mb-3 flex h-28 items-center justify-center rounded-lg bg-gradient-to-br from-secondary to-accent">
                    <Video className="h-8 w-8 text-primary/40" />
                  </div>
                  <h4 className="text-sm font-semibold text-foreground">{s.name}</h4>
                  <p className="mt-1 text-xs text-muted-foreground">{s.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
