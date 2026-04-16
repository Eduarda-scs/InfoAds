import { useState } from "react";
import { CalendarDays, FileDown, Plus, TrendingUp, DollarSign, MousePointerClick, Target, Eye, AlertTriangle, Info, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { CreateCampaignDialog } from "@/components/app/CreateCampaignDialog";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

const lineData = [
  { name: "Seg", tiktok: 3.2, meta: 4.1, google: 3.8 },
  { name: "Ter", tiktok: 3.5, meta: 3.9, google: 4.0 },
  { name: "Qua", tiktok: 4.0, meta: 4.5, google: 3.6 },
  { name: "Qui", tiktok: 3.8, meta: 4.8, google: 4.2 },
  { name: "Sex", tiktok: 4.2, meta: 4.3, google: 4.5 },
  { name: "Sáb", tiktok: 3.9, meta: 5.0, google: 4.1 },
  { name: "Dom", tiktok: 4.5, meta: 4.7, google: 4.8 },
];

const pieData = [
  { name: "Meta", value: 42, color: "hsl(217, 91%, 60%)" },
  { name: "Google", value: 35, color: "hsl(142, 71%, 45%)" },
  { name: "TikTok", value: 23, color: "hsl(262, 83%, 58%)" },
];

const alerts = [
  { platform: "Meta", campaign: "Leads - SP Capital", message: "CPA subiu 32% nas últimas 24h. Considere pausar o conjunto 'Lookalike 1%'.", type: "warning" as const },
  { platform: "Google", campaign: "Search - Marca", message: "CTR abaixo de 2%. Revise os títulos dos anúncios.", type: "error" as const },
  { platform: "TikTok", campaign: "Conversão - Gen Z", message: "ROAS acima de 5x. Considere aumentar o orçamento.", type: "success" as const },
];

const campaigns = [
  { id: "1", name: "Leads Premium - SP", platform: "Meta", roas: 4.2, cpa: 38.50, budget: 5000, status: "active" },
  { id: "2", name: "Search - Marca Principal", platform: "Google", roas: 6.1, cpa: 22.00, budget: 3500, status: "active" },
  { id: "3", name: "Conversão - Gen Z", platform: "TikTok", roas: 5.3, cpa: 28.00, budget: 2800, status: "active" },
  { id: "4", name: "Remarketing - Carrinho", platform: "Meta", roas: 3.8, cpa: 45.00, budget: 1500, status: "paused" },
  { id: "5", name: "Display - Awareness", platform: "Google", roas: 1.9, cpa: 62.00, budget: 4200, status: "active" },
];

const platformColor: Record<string, string> = {
  Meta: "bg-primary/20 text-primary",
  Google: "bg-success/20 text-success",
  TikTok: "bg-chart-5/20 text-chart-5",
};

export default function Dashboard() {
  const [period, setPeriod] = useState("7d");
  const [dialogOpen, setDialogOpen] = useState(false);
  const navigate = useNavigate();

  const metrics = [
    { label: "ROAS Médio", value: "4.2×", change: "+12%", icon: TrendingUp, positive: true },
    { label: "CPA Médio", value: "R$ 38,50", change: "-8%", icon: Target, positive: true },
    { label: "Investimento", value: "R$ 17.000", change: "+5%", icon: DollarSign, positive: false },
    { label: "CTR Médio", value: "3.4%", change: "+0.3%", icon: MousePointerClick, positive: true },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Hero */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Painel Operacional</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Última atualização: hoje · <span className="text-primary">3 plataformas integradas</span>
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-36 h-9 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1d">Último dia</SelectItem>
              <SelectItem value="7d">7 dias</SelectItem>
              <SelectItem value="30d">30 dias</SelectItem>
              <SelectItem value="custom">Personalizado</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm"><FileDown className="h-3.5 w-3.5 mr-1.5" />Gerar PDF</Button>
          <Button size="sm" onClick={() => setDialogOpen(true)}><Plus className="h-3.5 w-3.5 mr-1.5" />Criar Campanha</Button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <Card key={m.label} className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{m.label}</span>
                <m.icon className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="mt-2 flex items-end gap-2">
                <span className="text-2xl font-bold">{m.value}</span>
                <span className={`text-xs font-medium ${m.positive ? "text-success" : "text-warning"}`}>{m.change}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Chart + Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2 bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">ROAS por Plataforma</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(217,33%,25%)" />
                  <XAxis dataKey="name" tick={{ fill: "hsl(215,20%,65%)", fontSize: 12 }} stroke="hsl(217,33%,25%)" />
                  <YAxis tick={{ fill: "hsl(215,20%,65%)", fontSize: 12 }} stroke="hsl(217,33%,25%)" />
                  <Tooltip contentStyle={{ background: "hsl(217,33%,17%)", border: "1px solid hsl(217,33%,25%)", borderRadius: 8, color: "hsl(210,40%,98%)" }} />
                  <Line type="monotone" dataKey="meta" stroke="hsl(217,91%,60%)" strokeWidth={2} dot={false} name="Meta" />
                  <Line type="monotone" dataKey="google" stroke="hsl(142,71%,45%)" strokeWidth={2} dot={false} name="Google" />
                  <Line type="monotone" dataKey="tiktok" stroke="hsl(262,83%,58%)" strokeWidth={2} dot={false} name="TikTok" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-warning" />Alertas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {alerts.map((a, i) => (
              <div key={i} className="rounded-lg bg-accent/30 p-3 space-y-1">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={`text-[10px] ${a.type === "warning" ? "border-warning text-warning" : a.type === "error" ? "border-destructive text-destructive" : "border-success text-success"}`}>
                    {a.platform}
                  </Badge>
                  <span className="text-xs text-muted-foreground truncate">{a.campaign}</span>
                </div>
                <p className="text-xs text-foreground/80">{a.message}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Campaign Table */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Campanhas Ativas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-muted-foreground text-xs">
                  <th className="text-left py-3 px-2 font-medium">Nome</th>
                  <th className="text-left py-3 px-2 font-medium">Plataforma</th>
                  <th className="text-right py-3 px-2 font-medium">ROAS</th>
                  <th className="text-right py-3 px-2 font-medium">CPA</th>
                  <th className="text-right py-3 px-2 font-medium">Verba</th>
                  <th className="text-center py-3 px-2 font-medium">Ação</th>
                </tr>
              </thead>
              <tbody>
                {campaigns.map((c) => (
                  <tr key={c.id} className="border-b border-border/50 hover:bg-accent/20 transition-colors">
                    <td className="py-3 px-2 font-medium">{c.name}</td>
                    <td className="py-3 px-2"><Badge className={platformColor[c.platform]}>{c.platform}</Badge></td>
                    <td className="py-3 px-2 text-right">{c.roas}×</td>
                    <td className="py-3 px-2 text-right">R$ {c.cpa.toFixed(2)}</td>
                    <td className="py-3 px-2 text-right">R$ {c.budget.toLocaleString()}</td>
                    <td className="py-3 px-2 text-center">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => navigate(`/app/campanha/${c.id}`)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Behavior Pattern Engine */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2"><Info className="h-4 w-4 text-primary" />Behavior Pattern Engine</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground mb-4">Padrão do gestor · 847 históricos analisados</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { label: "Budget médio", value: "R$ 3.4k" },
              { label: "Duração média", value: "14 dias" },
              { label: "CTR histórico", value: "3.2%" },
              { label: "Objetivo dominante", value: "Conversão" },
              { label: "CPA histórico", value: "R$ 42" },
              { label: "ROAS histórico", value: "4.1×" },
            ].map((item) => (
              <div key={item.label} className="rounded-lg bg-accent/30 p-3 text-center">
                <p className="text-xs text-muted-foreground">{item.label}</p>
                <p className="text-lg font-bold mt-1">{item.value}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* ROAS Pie + AI Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">% ROAS por Plataforma</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value" stroke="none">
                    {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Legend formatter={(value) => <span className="text-xs text-muted-foreground">{value}</span>} />
                  <Tooltip contentStyle={{ background: "hsl(217,33%,17%)", border: "1px solid hsl(217,33%,25%)", borderRadius: 8, color: "hsl(210,40%,98%)" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2"><Lightbulb className="h-4 w-4 text-warning" />Recomendações IA</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              "Aumente o orçamento do TikTok em 15% — ROAS está 28% acima da média histórica.",
              "Pause o conjunto 'Lookalike 1%' no Meta — CPA está 2× acima do alvo.",
              "Teste novos títulos no Google Search — CTR está caindo nos últimos 5 dias.",
              "Considere redistribuir 20% do budget de Display para Search.",
            ].map((rec, i) => (
              <div key={i} className="flex items-start gap-2 rounded-lg bg-accent/30 p-3">
                <span className="text-primary font-bold text-xs mt-0.5">{i + 1}</span>
                <p className="text-xs text-foreground/80">{rec}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <CreateCampaignDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}
