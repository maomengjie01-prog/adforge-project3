import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight } from "lucide-react";

const LANGUAGES = [
  { value: "zh", label: "中文" },
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
  { value: "ja", label: "日本語" },
  { value: "ar", label: "العربية" },
];

interface Props {
  fromLang: string;
  toLang: string;
  onFromChange: (v: string) => void;
  onToChange: (v: string) => void;
}

export function LanguageTranslateSelector({ fromLang, toLang, onFromChange, onToChange }: Props) {
  return (
    <div className="flex items-center gap-1.5">
      <Select value={fromLang} onValueChange={onFromChange}>
        <SelectTrigger className="h-7 w-[90px] text-xs">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {LANGUAGES.map((l) => (
            <SelectItem key={l.value} value={l.value} className="text-xs">{l.label}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
      <Select value={toLang} onValueChange={onToChange}>
        <SelectTrigger className="h-7 w-[90px] text-xs">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {LANGUAGES.map((l) => (
            <SelectItem key={l.value} value={l.value} className="text-xs">{l.label}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
