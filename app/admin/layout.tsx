"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ClipboardList,
  Database,
  Flame,
  FolderKanban,
  Layers,
  LayoutDashboard,
  Lock,
  LogOut,
  Settings,
} from "lucide-react";
import {
  useAdminLogin,
  useAdminLogout,
  useAdminOverview,
  useAdminSession,
} from "@/app/hooks/use-admin";
import { BRAND_CONFIG } from "@/app/config/brand";
import { cn } from "@/app/lib/utils";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";

const ADMIN_NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/quotes", label: "Quote Requests", icon: ClipboardList },
  { href: "/admin/projects", label: "Portfolio Projects", icon: FolderKanban },
  { href: "/admin/services", label: "Services & Specs", icon: Layers },
  { href: "/admin/settings", label: "Brand & Contact", icon: Settings },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { data: session, isLoading: sessionLoading } = useAdminSession();
  const isAuthenticated = Boolean(session?.authenticated);

  const login = useAdminLogin();
  const logout = useAdminLogout();
  const [password, setPassword] = useState("");
  const { data: overview } = useAdminOverview(isAuthenticated);

  if (sessionLoading) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-24 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
        Verifying Engineering Admin Session...
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="mx-auto flex min-h-[80vh] max-w-md items-center px-6 py-16">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            login.mutate(password);
          }}
          className="w-full space-y-6 border border-border bg-surface-elevated p-8 shadow-sm"
        >
          <div className="space-y-2">
            <Badge variant="orange">Restricted Access</Badge>
            <h1 className="font-display text-3xl font-bold">
              {BRAND_CONFIG.name} Admin
            </h1>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Manage portfolio projects, aluminum &amp; building services,
              client quote requests, and brand identity settings.
            </p>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="admin-password">Admin Password</Label>
            <Input
              id="admin-password"
              type="password"
              required
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {login.isError && (
            <p className="text-xs font-medium text-red-600">
              {login.error.message}
            </p>
          )}

          <Button
            type="submit"
            variant="orange"
            className="w-full"
            disabled={login.isPending}
          >
            <Lock className="h-4 w-4" />
            {login.isPending ? "Signing In..." : "Enter Control Room"}
          </Button>
          <p className="font-mono text-[10px] text-muted-foreground">
            Configured via{" "}
            <code className="text-foreground">ADMIN_PASSWORD</code> in{" "}
            <code className="text-foreground">.env</code> or{" "}
            <code className="text-foreground">.env.local</code>
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Admin Sidebar */}
          <aside className="space-y-6 lg:col-span-3">
            <div className="border border-charcoal bg-charcoal p-6 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-white/95 p-1">
                  <img
                    src="/logo-no-bg.png"
                    alt={`${BRAND_CONFIG.name} logo`}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-orange">
                    Control Room
                  </p>
                  <h2 className="mt-0.5 font-display text-xl font-bold">
                    {BRAND_CONFIG.name}
                  </h2>
                </div>
              </div>
              <div className="mt-4 space-y-2 border-t border-white/10 pt-4 font-mono text-[10px]">
                <p className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-aluminum">
                    <Database className="h-3 w-3 text-orange" />
                    MongoDB
                  </span>
                  <span
                    className={
                      overview?.mongoConnected
                        ? "text-emerald-400"
                        : "text-amber-300"
                    }
                  >
                    {overview?.mongoConnected
                      ? "Connected"
                      : overview?.mongoConfigured
                        ? "Error"
                        : "Unset"}
                  </span>
                </p>
                <p className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-aluminum">
                    <Flame className="h-3 w-3 text-orange" />
                    Firebase
                  </span>
                  <span
                    className={
                      overview?.firebaseConfigured
                        ? "text-emerald-400"
                        : "text-amber-300"
                    }
                  >
                    {overview?.firebaseConfigured ? "Ready" : "Unset"}
                  </span>
                </p>
              </div>
            </div>

            <nav className="flex flex-col border border-border bg-surface-elevated">
              {ADMIN_NAV.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 border-b border-border px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors last:border-b-0",
                      active
                        ? "bg-navy text-white"
                        : "text-muted-foreground hover:bg-surface hover:text-foreground"
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0",
                        active ? "text-orange" : "text-navy"
                      )}
                    />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex flex-col gap-2">
              <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                <Link href="/">
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to Website
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-muted-foreground hover:text-foreground"
                onClick={() => logout.mutate()}
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </Button>
            </div>
          </aside>

          {/* Sub-page Content */}
          <div className="lg:col-span-9">{children}</div>
        </div>
      </div>
    </div>
  );
}
