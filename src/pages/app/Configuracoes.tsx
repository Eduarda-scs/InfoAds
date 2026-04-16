import { User, CreditCard, Link2, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function Configuracoes() {
  return (
    <div className="space-y-6 animate-fade-in max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold">Configurações</h1>
        <p className="text-sm text-muted-foreground mt-1">Gerencie sua conta e integrações</p>
      </div>

      {/* Account */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium flex items-center gap-2"><User className="h-4 w-4" />Dados da Conta</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-xs">Nome</Label>
              <Input defaultValue="Usuário Demo" className="h-9 text-sm" />
            </div>
            <div className="space-y-2">
              <Label className="text-xs">Email</Label>
              <Input defaultValue="demo@infoads.io" className="h-9 text-sm" />
            </div>
          </div>
          <Button size="sm">Salvar Alterações</Button>
        </CardContent>
      </Card>

      {/* Plan */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium flex items-center gap-2"><CreditCard className="h-4 w-4" />Plano</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 rounded-lg bg-accent/30">
            <div>
              <p className="text-sm font-medium">Plano Pro</p>
              <p className="text-xs text-muted-foreground">3 plataformas · Relatórios ilimitados · Alertas</p>
            </div>
            <Badge className="bg-primary/20 text-primary">Ativo</Badge>
          </div>
          <Button variant="outline" size="sm" className="mt-3">Alterar Plano</Button>
        </CardContent>
      </Card>

      {/* Integrations */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium flex items-center gap-2"><Link2 className="h-4 w-4" />Integrações</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            { name: "Meta Ads", status: "connected", icon: "📘" },
            { name: "Google Ads", status: "connected", icon: "🔍" },
            { name: "TikTok Ads", status: "disconnected", icon: "🎵" },
          ].map((int) => (
            <div key={int.name} className="flex items-center justify-between p-3 rounded-lg bg-accent/30">
              <div className="flex items-center gap-3">
                <span className="text-lg">{int.icon}</span>
                <span className="text-sm font-medium">{int.name}</span>
              </div>
              {int.status === "connected" ? (
                <Badge className="bg-success/20 text-success">Conectado</Badge>
              ) : (
                <Button size="sm" variant="outline">Conectar</Button>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Security */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium flex items-center gap-2"><Shield className="h-4 w-4" />Segurança</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label className="text-xs">Alterar Senha</Label>
            <Input type="password" placeholder="Nova senha" className="h-9 text-sm" />
          </div>
          <Button size="sm" variant="outline">Atualizar Senha</Button>
        </CardContent>
      </Card>
    </div>
  );
}
