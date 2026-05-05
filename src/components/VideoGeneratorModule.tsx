import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Video, Sparkles, Download, Upload } from "lucide-react";
import { useState, useRef } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { ProductInput } from "./ProductInputPanel";
import { LanguageTranslateSelector } from "./LanguageTranslateSelector";

interface Props {
  input: ProductInput;
}

async function downloadAllVideos(videos: string[], productName: string) {
  for (let i = 0; i < videos.length; i++) {
    try {
      const res = await fetch(videos[i]);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `ad-video-${productName || "export"}-${i + 1}.mp4`;
      a.click();
      URL.revokeObjectURL(url);
      if (i < videos.length - 1) await new Promise((r) => setTimeout(r, 500));
    } catch {
      window.open(videos[i], "_blank");
    }
  }
}

export function VideoGeneratorModule({ input }: Props) {
  const [loading, setLoading] = useState(false);
  const [videos, setVideos] = useState<string[]>([]);
  const [fromLang, setFromLang] = useState("zh");
  const [toLang, setToLang] = useState("en");
  const [quantity, setQuantity] = useState(1);
  const [uploadedVideo, setUploadedVideo] = useState<string | null>(null);
  const [uploadedName, setUploadedName] = useState<string>("");
  const fileRef = useRef<HTMLInputElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedName(file.name);
    const reader = new FileReader();
    reader.onload = () => setUploadedVideo(reader.result as string);
    reader.readAsDataURL(file);
  };

  const generate = async () => {
    if (!input.name) return;
    setLoading(true);
    setVideos([]);
    try {
      const res = await fetch("/api/generate-video", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, quantity, language: toLang, fromLanguage: fromLang }),
      });
      const data = await res.json();
      setVideos(data.videos || []);
    } catch {
      setVideos([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <CardTitle className="flex items-center gap-2 text-base">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-chart-4/10">
              <Video className="h-4 w-4 text-chart-4" />
            </div>
            推广视频
          </CardTitle>
          <div className="flex items-center gap-2 flex-wrap">
            <LanguageTranslateSelector fromLang={fromLang} toLang={toLang} onFromChange={setFromLang} onToChange={setToLang} />
            <Select value={String(quantity)} onValueChange={(v) => setQuantity(Number(v))}>
              <SelectTrigger className="h-7 w-[70px] text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 3 }, (_, i) => i + 1).map((n) => (
                  <SelectItem key={n} value={String(n)} className="text-xs">{n}条</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
              <Upload className="mr-1.5 h-3.5 w-3.5" />上传初稿
            </Button>
            <Button size="sm" onClick={generate} disabled={loading || !input.name}>
              <Sparkles className="mr-1.5 h-3.5 w-3.5" />
              {loading ? "生成中..." : "生成视频"}
            </Button>
            {videos.length > 0 && (
              <Button variant="outline" size="sm" onClick={() => downloadAllVideos(videos, input.name)}>
                <Download className="mr-1.5 h-3.5 w-3.5" />批量下载
              </Button>
            )}
          </div>
        </div>
        <input ref={fileRef} type="file" accept="video/*" className="hidden" onChange={handleUpload} />
      </CardHeader>
      <CardContent>
        {uploadedVideo && (
          <div className="mb-3 flex items-center gap-2 rounded-lg border bg-secondary/30 p-2">
            <Video className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">已上传视频初稿：{uploadedName}</span>
            <button onClick={() => { setUploadedVideo(null); setUploadedName(""); }} className="ml-auto text-xs text-destructive hover:underline">移除</button>
          </div>
        )}
        {loading && (
          <div className="space-y-3">
            {Array.from({ length: quantity }).map((_, i) => (
              <div key={i} className="animate-shimmer aspect-video rounded-lg" />
            ))}
          </div>
        )}
        {!loading && videos.length === 0 && !uploadedVideo && (
          <div className="flex h-32 items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">
            可上传初稿让AI优化，或直接生成推广视频
          </div>
        )}
        {!loading && videos.length > 0 && (
          <div className="space-y-3">
            {videos.map((url, i) => (
              <div key={i} className="group relative overflow-hidden rounded-lg border">
                <video src={url} controls className="aspect-video w-full rounded-lg" />
                <a
                  href={url}
                  download={`ad-video-${i + 1}.mp4`}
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
