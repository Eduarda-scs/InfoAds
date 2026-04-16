import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { AppHeader } from "./AppHeader";
import { Outlet } from "react-router-dom";

export function AppLayout() {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-h-screen">
          <AppHeader />
          <main className="flex-1 p-6 overflow-auto">
            <Outlet />
          </main>
          <footer className="border-t border-border px-6 py-4 text-xs text-muted-foreground flex items-center justify-between">
            <span>© 2026 InfoAds v1.0 — Todos os direitos reservados</span>
            <span>Suporte · Termos · Privacidade</span>
          </footer>
        </div>
      </div>
    </SidebarProvider>
  );
}
