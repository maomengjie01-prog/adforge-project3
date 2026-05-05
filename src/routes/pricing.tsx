import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Zap, Star, Crown, CreditCard, Globe, ShieldCheck } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "套餐定价 — AdForge" },
      { name: "description", content: "选择适合您的AdForge套餐，标准版、专业版、旗舰版，满足不同规模需求" },
    ],
  }),
  component: PricingPage,
});

const PLANS = [
  {
    name: "标准版",
    price: 49,
    priceUsd: 7,
    credits: 1000,
    icon: Zap,
    features: ["1000 AI积分", "文案生成", "图片生成", "基础视频", "5个平台支持", "7种语言"],
    popular: false,
  },
  {
    name: "专业版",
    price: 199,
    priceUsd: 29,
    credits: 5000,
    icon: Star,
    features: ["5000 AI积分", "高级文案生成", "高清图片生成", "专业视频", "全平台支持", "7种语言", "批量生成", "优先支持"],
    popular: true,
  },
  {
    name: "旗舰版",
    price: 499,
    priceUsd: 69,
    credits: 8000,
    icon: Crown,
    features: ["8000 AI积分", "企业级文案", "4K图片生成", "高清视频", "全平台支持", "7种语言", "无限批量", "专属客服", "API接入"],
    popular: false,
  },
];

const PAYMENT_METHODS = {
  domestic: [
    { name: "微信支付", icon: "💬", color: "bg-[#07C160]" },
    { name: "支付宝", icon: "🔵", color: "bg-[#1677FF]" },
  ],
  international: [
    { name: "Stripe", icon: "💳", color: "bg-[#635BFF]" },
    { name: "PayPal", icon: "🅿️", color: "bg-[#003087]" },
    { name: "信用卡", icon: "💎", color: "bg-[#1A1A2E]" },
  ],
};

function PricingPage() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [region, setRegion] = useState<"domestic" | "international">("domestic");

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            选择适合您的套餐
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
            灵活的积分制，按需充值，用多少算多少
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-3">
          {PLANS.map((plan) => {
            const Icon = plan.icon;
            const isSelected = selectedPlan === plan.name;
            return (
              <Card
                key={plan.name}
                className={`relative cursor-pointer overflow-hidden border shadow-sm transition-all hover:shadow-md ${
                  plan.popular ? "border-primary ring-2 ring-primary/20" : ""
                } ${isSelected ? "ring-2 ring-primary border-primary" : ""}`}
                onClick={() => setSelectedPlan(plan.name)}
              >
                {plan.popular && (
                  <div className="absolute right-0 top-0 rounded-bl-lg bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    最受欢迎
                  </div>
                )}
                <CardHeader className="pb-4">
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{plan.name}</CardTitle>
                  <div className="mt-2">
                    <span className="text-3xl font-extrabold text-foreground">
                      {region === "domestic" ? `¥${plan.price}` : `$${plan.priceUsd}`}
                    </span>
                    <span className="ml-1 text-sm text-muted-foreground">/ {plan.credits} 积分</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="mb-6 space-y-2.5">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-foreground/80">
                        <Check className="h-4 w-4 shrink-0 text-success" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full"
                    variant={plan.popular || isSelected ? "default" : "outline"}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPlan(plan.name);
                    }}
                  >
                    {isSelected ? "✓ 已选择" : "选择套餐"}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Payment Section */}
        <div className="mx-auto mt-16 max-w-2xl">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-foreground flex items-center justify-center gap-2">
              <CreditCard className="h-6 w-6 text-primary" />
              选择支付方式
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">支持国内外多种主流支付渠道，安全便捷</p>
          </div>

          {/* Region Toggle */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <Button
              variant={region === "domestic" ? "default" : "outline"}
              size="sm"
              onClick={() => setRegion("domestic")}
              className="gap-1.5"
            >
              🇨🇳 国内支付
            </Button>
            <Button
              variant={region === "international" ? "default" : "outline"}
              size="sm"
              onClick={() => setRegion("international")}
              className="gap-1.5"
            >
              <Globe className="h-4 w-4" /> 海外支付
            </Button>
          </div>

          <Card className="border shadow-sm">
            <CardContent className="pt-6">
              <div className="grid gap-3 sm:grid-cols-2">
                {PAYMENT_METHODS[region].map((method) => (
                  <button
                    key={method.name}
                    className="flex items-center gap-3 rounded-xl border bg-secondary/30 p-4 text-left transition-all hover:bg-secondary/60 hover:shadow-sm hover:border-primary/30"
                    onClick={() => {
                      if (!selectedPlan) {
                        alert("请先选择一个套餐");
                        return;
                      }
                      alert(`即将跳转至 ${method.name} 支付 ${selectedPlan}，功能开发中...`);
                    }}
                  >
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg text-white text-lg ${method.color}`}>
                      {method.icon}
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{method.name}</div>
                      <div className="text-xs text-muted-foreground">安全快捷支付</div>
                    </div>
                  </button>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <ShieldCheck className="h-4 w-4 text-success" />
                所有支付均经过SSL加密，安全有保障
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}
