import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Package, Target } from "lucide-react";
import { cn } from "@/lib/utils";

const PLATFORMS = [
  { value: "amazon", label: "Amazon", color: "bg-[#FF9900]/10 border-[#FF9900]/30 text-[#FF9900]", activeColor: "bg-[#FF9900]/20 border-[#FF9900] ring-1 ring-[#FF9900]/40" },
  { value: "temu", label: "Temu", color: "bg-[#FB7701]/10 border-[#FB7701]/30 text-[#FB7701]", activeColor: "bg-[#FB7701]/20 border-[#FB7701] ring-1 ring-[#FB7701]/40" },
  { value: "tiktok", label: "TikTok", color: "bg-[#010101]/10 border-[#010101]/30 text-[#010101] dark:bg-white/10 dark:border-white/30 dark:text-white", activeColor: "bg-[#010101]/20 border-[#010101] ring-1 ring-[#010101]/40 dark:bg-white/20 dark:border-white dark:ring-white/40" },
  { value: "facebook", label: "Facebook", color: "bg-[#1877F2]/10 border-[#1877F2]/30 text-[#1877F2]", activeColor: "bg-[#1877F2]/20 border-[#1877F2] ring-1 ring-[#1877F2]/40" },
  { value: "instagram", label: "Instagram", color: "bg-[#E4405F]/10 border-[#E4405F]/30 text-[#E4405F]", activeColor: "bg-[#E4405F]/20 border-[#E4405F] ring-1 ring-[#E4405F]/40" },
  { value: "youtube", label: "YouTube", color: "bg-[#FF0000]/10 border-[#FF0000]/30 text-[#FF0000]", activeColor: "bg-[#FF0000]/20 border-[#FF0000] ring-1 ring-[#FF0000]/40" },
];

function PlatformIcon({ platform, className }: { platform: string; className?: string }) {
  const size = "h-5 w-5";
  switch (platform) {
    case "amazon":
      return (
        <svg className={cn(size, className)} viewBox="0 0 24 24" fill="currentColor">
          <path d="M.045 18.02c.072-.116.187-.124.348-.022 3.636 2.11 7.594 3.166 11.87 3.166 2.852 0 5.668-.533 8.447-1.595l.315-.14c.138-.06.234-.1.293-.13.226-.088.39-.046.493.124.104.17.044.332-.18.493-.9.656-2.02 1.218-3.36 1.684-1.34.466-2.6.753-3.78.862-.38.036-.94.054-1.68.054-1.62 0-3.22-.166-4.8-.497-1.58-.33-3.04-.81-4.38-1.44-.94-.44-1.78-.93-2.52-1.47-.2-.14-.28-.29-.24-.45l.017-.06z"/>
          <path d="M6.394 14.736c0 .752.18 1.395.54 1.927.36.533.85.924 1.47 1.174.665.27 1.503.458 2.513.563 1.172.13 2.012.244 2.52.34V15.6c-1.087-.09-1.93-.344-2.533-.762-.604-.418-.905-1.19-.905-2.318V7.46c0-.753.196-1.336.588-1.752.393-.415.973-.71 1.74-.883.58-.13 1.25-.217 2.01-.264.76-.046 1.31-.074 1.65-.084V3.51l-.36-.024c-1.092-.073-2.25.01-3.47.247-1.222.237-2.24.627-3.058 1.17-.735.497-1.27 1.1-1.608 1.81-.338.71-.507 1.5-.507 2.37v5.65z"/>
          <path d="M21.605 19.61c.24-.16.5-.26.78-.297.28-.036.47.03.57.2.1.168.04.378-.18.627-.66.73-1.49 1.222-2.49 1.478-.1.024-.2-.003-.3-.08-.08-.06-.1-.147-.06-.26.58-1.07.96-1.55 1.14-1.44l.54-.23z"/>
        </svg>
      );
    case "temu":
      return <span className={cn("text-sm font-black", className)}>T</span>;
    case "tiktok":
      return (
        <svg className={cn(size, className)} viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.97a8.21 8.21 0 004.77 1.52V7.04a4.83 4.83 0 01-1-.35z"/>
        </svg>
      );
    case "facebook":
      return (
        <svg className={cn(size, className)} viewBox="0 0 24 24" fill="currentColor">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      );
    case "instagram":
      return (
        <svg className={cn(size, className)} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
        </svg>
      );
    case "youtube":
      return (
        <svg className={cn(size, className)} viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      );
    default:
      return null;
  }
}

export interface ProductInput {
  name: string;
  sellingPoints: string;
  platform: string;
  language: string;
}

interface Props {
  value: ProductInput;
  onChange: (v: ProductInput) => void;
}

export function ProductInputPanel({ value, onChange }: Props) {
  const update = (partial: Partial<ProductInput>) => onChange({ ...value, ...partial });

  return (
    <div className="flex flex-col gap-5">
      <div className="mb-1">
        <h2 className="text-lg font-semibold text-foreground">产品信息</h2>
        <p className="text-sm text-muted-foreground">填写产品详情，AI将为您生成专业广告素材</p>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="name" className="flex items-center gap-1.5 text-sm font-medium">
          <Package className="h-3.5 w-3.5 text-primary" />产品名称
        </Label>
        <Input
          id="name"
          placeholder="例如：无线蓝牙降噪耳机"
          value={value.name}
          onChange={(e) => update({ name: e.target.value })}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="points" className="flex items-center gap-1.5 text-sm font-medium">
          <Target className="h-3.5 w-3.5 text-primary" />核心卖点
        </Label>
        <Textarea
          id="points"
          placeholder="例如：40小时超长续航、主动降噪、Hi-Fi音质、轻量舒适佩戴"
          rows={3}
          value={value.sellingPoints}
          onChange={(e) => update({ sellingPoints: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label className="flex items-center gap-1.5 text-sm font-medium">
          <Target className="h-3.5 w-3.5 text-primary" />投放平台
        </Label>
        <div className="grid grid-cols-3 gap-2">
          {PLATFORMS.map((p) => (
            <button
              key={p.value}
              onClick={() => update({ platform: p.value })}
              className={cn(
                "flex flex-col items-center gap-1 rounded-lg border px-2 py-2.5 text-xs font-medium transition-all",
                value.platform === p.value ? p.activeColor : p.color,
                "hover:scale-105"
              )}
            >
              <PlatformIcon platform={p.value} />
              <span>{p.label}</span>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}
