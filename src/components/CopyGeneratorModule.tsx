import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Sparkles, Copy, Check, Upload, Download } from "lucide-react";
import { useState, useRef } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { ProductInput } from "./ProductInputPanel";
import { LanguageTranslateSelector } from "./LanguageTranslateSelector";

interface Props {
  input: ProductInput;
}

export function CopyGeneratorModule({ input }: Props) {
  const [loading, setLoading] = useState(false);
  const [copies, setCopies] = useState<string[]>([]);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [fromLang, setFromLang] = useState("zh");
  const [toLang, setToLang] = useState("en");
  const [quantity, setQuantity] = useState(3);
  const [uploadedDraft, setUploadedDraft] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setUploadedDraft(reader.result as string);
    reader.readAsText(file);
  };

  const generate = async () => {
    if (!input.name || !input.sellingPoints) return;
    setLoading(true);
    setCopies([]);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, quantity, language: toLang, fromLanguage: fromLang, draft: uploadedDraft }),
      });
      const data = await res.json();
      setCopies(data.copies || []);
    } catch {
      setCopies(["生成失败，请重试。"]);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  const exportAll = () => {
    if (copies.length === 0) return;
    const content = copies.map((c, i) => `--- 文案 ${i + 1} ---\n${c}`).join("\n\n");
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ad-copies-${input.name || "export"}-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <CardTitle className="flex items-center gap-2 text-base">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10">
              <FileText className="h-4 w-4 text-primary" />
            </div>
            广告文案
          </CardTitle>
          <div className="flex items-center gap-2 flex-wrap">
            <LanguageTranslateSelector fromLang={fromLang} toLang={toLang} onFromChange={setFromLang} onToChange={setToLang} />
            <Select value={String(quantity)} onValueChange={(v) => setQuantity(Number(v))}>
              <SelectTrigger className="h-7 w-[70px] text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                  <SelectItem key={n} value={String(n)} className="text-xs">{n}条</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
              <Upload className="mr-1.5 h-3.5 w-3.5" />上传初稿
            </Button>
            <Button size="sm" onClick={generate} disabled={loading || !input.name}>
              <Sparkles className="mr-1.5 h-3.5 w-3.5" />
              {loading ? "生成中..." : "生成文案"}
            </Button>
            {copies.length > 0 && (
              <Button variant="outline" size="sm" onClick={exportAll}>
                <Download className="mr-1.5 h-3.5 w-3.5" />批量导出
              </Button>
            )}
          </div>
        </div>
        <input ref={fileRef} type="file" accept=".txt,.doc,.docx,.md" className="hidden" onChange={handleUpload} />
      </CardHeader>
      <CardContent>
        {uploadedDraft && (
          <div className="mb-3 flex items-center gap-2 rounded-lg border bg-secondary/30 p-2">
            <FileText className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">已上传文案初稿</span>
            <button onClick={() => setUploadedDraft(null)} className="ml-auto text-xs text-destructive hover:underline">移除</button>
          </div>
        )}
        {loading && (
          <div className="space-y-3">
            {Array.from({ length: Math.min(quantity, 3) }).map((_, i) => (
              <div key={i} className="animate-shimmer h-20 rounded-lg" />
            ))}
          </div>
        )}
        {!loading && copies.length === 0 && !uploadedDraft && (
          <div className="flex h-32 items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">
            填写产品信息后点击"生成文案"，也可上传初稿优化
          </div>
        )}
        {!loading && copies.length > 0 && (
          <div className="space-y-3">
            {copies.map((c, i) => (
              <div key={i} className="group relative rounded-lg border bg-secondary/30 p-3.5 text-sm leading-relaxed">
                {c}
                <button
                  onClick={() => copyToClipboard(c, i)}
                  className="absolute right-2 top-2 rounded-md p-1.5 opacity-0 transition-opacity hover:bg-muted group-hover:opacity-100"
                >
                  {copiedIdx === i ? <Check className="h-3.5 w-3.5 text-success" /> : <Copy className="h-3.5 w-3.5 text-muted-foreground" />}
                </button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
