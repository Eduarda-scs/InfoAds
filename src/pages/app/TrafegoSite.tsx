import { useState } from "react";
import { ArrowLeft, Globe, Code, Plus, Trash2, BarChart3, Users, MousePointerClick, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

const sessionsData = [
  { day: "Seg", sessions: 1240, events: 3200, conversions: 45 },
  { day: "Ter", sessions: 1580, events: 4100, conversions: 62 },
  { day: "Qua", sessions: 1320, events: 3600, conversions: 51 },
  { day: "Qui", sessions: 1890, events: 5200, conversions: 78 },
  { day: "Sex", sessions: 2100, events: 5800, conversions: 85 },
  { day: "Sáb", sessions: 980, events: 2400, conversions: 32 },
  { day: "Dom", sessions: 750, events: 1800, conversions: 25 },
];

const sites = [
  { id: "1", name: "meusite.com.br", status: "active", sessions: 9860, events: 26100 },
  { id: "2", name: "loja.meusite.com.br", status: "active", sessions: 4520, events: 12800 },
];

const tooltipStyle = { background: "hsl(217,33%,17%)", border: "1px solid hsl(217,33%,25%)", borderRadius: 8, color: "hsl(210,40%,98%)" };

export default function TrafegoSite() {
  const [addSiteOpen, setAddSiteOpen] = useState(false);
  const [scriptOpen, setScriptOpen] = useState(false);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Tráfego de Site</h1>
          <p className="text-sm text-muted-foreground mt-1">Monitore sessões, eventos e conversões dos seus sites</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setScriptOpen(true)}><Code className="h-3.5 w-3.5 mr-1.5" />Script de Tracking</Button>
          <Button size="sm" onClick={() => setAddSiteOpen(true)}><Plus className="h-3.5 w-3.5 mr-1.5" />Cadastrar Site</Button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Sessões (7d)", value: "9.860", icon: Users },
          { label: "Eventos (7d)", value: "26.100", icon: MousePointerClick },
          { label: "Conversões (7d)", value: "378", icon: BarChart3 },
          { label: "Tempo Médio", value: "2m 34s", icon: Timer },
        ].map((m) => (
          <Card key={m.label} className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{m.label}</span>
                <m.icon className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="text-2xl font-bold mt-2">{m.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Sessões & Conversões</CardTitle></CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={sessionsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(217,33%,25%)" />
                  <XAxis dataKey="day" tick={{ fill: "hsl(215,20%,65%)", fontSize: 12 }} stroke="hsl(217,33%,25%)" />
                  <YAxis tick={{ fill: "hsl(215,20%,65%)", fontSize: 12 }} stroke="hsl(217,33%,25%)" />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Area type="monotone" dataKey="sessions" stroke="hsl(217,91%,60%)" fill="hsl(217,91%,60%,0.15)" strokeWidth={2} name="Sessões" />
                  <Area type="monotone" dataKey="conversions" stroke="hsl(142,71%,45%)" fill="hsl(142,71%,45%,0.15)" strokeWidth={2} name="Conversões" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Eventos por Dia</CardTitle></CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sessionsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(217,33%,25%)" />
                  <XAxis dataKey="day" tick={{ fill: "hsl(215,20%,65%)", fontSize: 12 }} stroke="hsl(217,33%,25%)" />
                  <YAxis tick={{ fill: "hsl(215,20%,65%)", fontSize: 12 }} stroke="hsl(217,33%,25%)" />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="events" fill="hsl(262,83%,58%)" radius={[4, 4, 0, 0]} name="Eventos" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sites list */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Sites Cadastrados</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            {sites.map((s) => (
              <div key={s.id} className="flex items-center justify-between p-3 rounded-lg bg-accent/30">
                <div className="flex items-center gap-3">
                  <Globe className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-sm font-medium">{s.name}</p>
                    <p className="text-xs text-muted-foreground">{s.sessions.toLocaleString()} sessões · {s.events.toLocaleString()} eventos</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-success/20 text-success">Ativo</Badge>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add Site Dialog */}
      <Dialog open={addSiteOpen} onOpenChange={setAddSiteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cadastrar Novo Site</DialogTitle>
            <DialogDescription>Adicione a URL do site que deseja monitorar</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <Input placeholder="https://meusite.com.br" />
            <Button className="w-full">Cadastrar</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Script Dialog */}
      <Dialog open={scriptOpen} onOpenChange={setScriptOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Script de Tracking</DialogTitle>
            <DialogDescription>Cole este script antes do &lt;/head&gt; do seu site</DialogDescription>
          </DialogHeader>
          <div className="bg-accent/50 rounded-lg p-4 mt-2">
            <code className="text-xs text-foreground/80 break-all">
              {`<script src="https://cdn.infoads.io/track.js" data-id="IA-XXXXX" async></script>`}
            </code>
          </div>
          <Button variant="outline" className="mt-2">Copiar Script</Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
