import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ImageIcon, Sparkles, Upload, Download } from "lucide-react";
import { useState, useRef } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { ProductInput } from "./ProductInputPanel";
import { LanguageTranslateSelector } from "./LanguageTranslateSelector";

interface Props {
  input: ProductInput;
}

async function downloadAllImages(images: string[], productName: string) {
  for (let i = 0; i < images.length; i++) {
    try {
      const res = await fetch(images[i]);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `ad-image-${productName || "export"}-${i + 1}.jpg`;
      a.click();
      URL.revokeObjectURL(url);
      // Small delay between downloads to avoid browser blocking
      if (i < images.length - 1) await new Promise((r) => setTimeout(r, 300));
    } catch {
      // fallback: open in new tab
      window.open(images[i], "_blank");
    }
  }
}

export function ImageGeneratorModule({ input }: Props) {
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [fromLang, setFromLang] = useState("zh");
  const [toLang, setToLang] = useState("en");
  const [quantity, setQuantity] = useState(3);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setUploadedImage(reader.result as string);
    reader.readAsDataURL(file);
  };

  const generate = async () => {
    if (!input.name) return;
    setLoading(true);
    setImages([]);
    try {
      const res = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, quantity, language: toLang, fromLanguage: fromLang, referenceImage: uploadedImage }),
      });
      const data = await res.json();
      setImages(data.images || []);
    } catch {
      setImages([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <CardTitle className="flex items-center gap-2 text-base">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-chart-5/10">
              <ImageIcon className="h-4 w-4 text-chart-5" />
            </div>
            广告图片
          </CardTitle>
          <div className="flex items-center gap-2 flex-wrap">
            <LanguageTranslateSelector fromLang={fromLang} toLang={toLang} onFromChange={setFromLang} onToChange={setToLang} />
            <Select value={String(quantity)} onValueChange={(v) => setQuantity(Number(v))}>
              <SelectTrigger className="h-7 w-[70px] text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                  <SelectItem key={n} value={String(n)} className="text-xs">{n}张</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
              <Upload className="mr-1.5 h-3.5 w-3.5" />上传初稿
            </Button>
            <Button size="sm" onClick={generate} disabled={loading || !input.name}>
              <Sparkles className="mr-1.5 h-3.5 w-3.5" />
              {loading ? "生成中..." : "生成图片"}
            </Button>
            {images.length > 0 && (
              <Button variant="outline" size="sm" onClick={() => downloadAllImages(images, input.name)}>
                <Download className="mr-1.5 h-3.5 w-3.5" />批量下载
              </Button>
            )}
          </div>
        </div>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
      </CardHeader>
      <CardContent>
        {uploadedImage && (
          <div className="mb-3 flex items-center gap-2 rounded-lg border bg-secondary/30 p-2">
            <img src={uploadedImage} alt="参考图" className="h-12 w-12 rounded-md object-cover" />
            <span className="text-xs text-muted-foreground">已上传参考图</span>
            <button onClick={() => setUploadedImage(null)} className="ml-auto text-xs text-destructive hover:underline">移除</button>
          </div>
        )}
        {loading && (
          <div className="grid grid-cols-2 gap-3">
            {Array.from({ length: Math.min(quantity, 4) }).map((_, i) => (
              <div key={i} className="animate-shimmer aspect-square rounded-lg" />
            ))}
          </div>
        )}
        {!loading && images.length === 0 && (
          <div className="flex h-32 items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">
            可上传初稿让AI优化，或直接生成广告图片
          </div>
        )}
        {!loading && images.length > 0 && (
          <div className="grid grid-cols-2 gap-3">
            {images.map((url, i) => (
              <div key={i} className="group relative overflow-hidden rounded-lg border">
                <img src={url} alt={`广告图 ${i + 1}`} className="aspect-square w-full object-cover" />
                <a
                  href={url}
                  download={`ad-image-${i + 1}.jpg`}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute bottom-2 right-2 rounded-md bg-card/80 p-1.5 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
                >
                  <Download className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
