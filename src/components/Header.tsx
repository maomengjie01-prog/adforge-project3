import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Zap, User, Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass-card border-b">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Zap className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            Ad<span className="gradient-text">Forge</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link to="/" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            工作台
          </Link>
          <Link to="/pricing" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            套餐定价
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" size="sm">
            <User className="mr-1.5 h-4 w-4" />
            登录
          </Button>
          <Button size="sm">免费试用</Button>
        </div>

        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t bg-card px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            <Link to="/" className="text-sm font-medium text-foreground">工作台</Link>
            <Link to="/pricing" className="text-sm font-medium text-foreground">套餐定价</Link>
            <Button variant="outline" size="sm" className="w-full">
              <User className="mr-1.5 h-4 w-4" />登录
            </Button>
            <Button size="sm" className="w-full">免费试用</Button>
          </nav>
        </div>
      )}
    </header>
  );
}
