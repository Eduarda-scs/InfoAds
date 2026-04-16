import { SidebarTrigger } from "@/components/ui/sidebar";
import { Bell, ChevronDown, Settings, CreditCard, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useState } from "react";

export function AppHeader() {
  const [planOpen, setPlanOpen] = useState(false);

  return (
    <>
      <header className="h-14 border-b border-border flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-2">
          <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-muted-foreground">Conta ativa</span>
          </div>
          <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
            <Bell className="h-4 w-4" />
            <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-destructive rounded-full text-[9px] flex items-center justify-center text-destructive-foreground">3</span>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 hover:bg-accent/50 rounded-lg px-2 py-1.5 transition-colors">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-semibold">
                  U
                </div>
                <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem>
                <Settings className="h-4 w-4 mr-2" />
                Configurações da conta
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setPlanOpen(true)}>
                <CreditCard className="h-4 w-4 mr-2" />
                Plano
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <HelpCircle className="h-4 w-4 mr-2" />
                Suporte
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <Dialog open={planOpen} onOpenChange={setPlanOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Seu Plano</DialogTitle>
            <DialogDescription>
              Entre em contato com nossa equipe para upgrade ou dúvidas sobre seu plano.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div className="rounded-lg bg-accent/50 p-4">
              <p className="text-sm font-medium">Plano Atual: <span className="text-primary">Pro</span></p>
              <p className="text-xs text-muted-foreground mt-1">3 plataformas · Relatórios ilimitados</p>
            </div>
            <div className="text-sm text-muted-foreground">
              Para alterações, entre em contato:
            </div>
            <Button className="w-full">Falar com a equipe</Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
