import { Zap } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-8 sm:flex-row sm:justify-between sm:px-6">
        <div className="flex items-center gap-2">
          <Zap className="h-4 w-4 text-primary" />
          <span className="text-sm font-semibold">AdForge</span>
          <span className="text-xs text-muted-foreground">— 跨境电商AI广告工具</span>
        </div>
        <p className="text-xs text-muted-foreground">© 2026 AdForge. All rights reserved.</p>
      </div>
    </footer>
  );
}
