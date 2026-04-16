import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Play, Pause, Copy, Edit, TrendingUp, DollarSign, MousePointerClick, Target, Users, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";

const performanceData = [
  { day: "01", roas: 3.8, cpa: 42, ctr: 2.8, spend: 180 },
  { day: "02", roas: 4.1, cpa: 39, ctr: 3.0, spend: 190 },
  { day: "03", roas: 3.5, cpa: 45, ctr: 2.6, spend: 170 },
  { day: "04", roas: 4.5, cpa: 35, ctr: 3.4, spend: 200 },
  { day: "05", roas: 4.8, cpa: 32, ctr: 3.6, spend: 210 },
  { day: "06", roas: 4.2, cpa: 38, ctr: 3.1, spend: 195 },
  { day: "07", roas: 4.6, cpa: 34, ctr: 3.5, spend: 205 },
];

const campaignData: Record<string, any> = {
  "1": { name: "Leads Premium - SP", platform: "Meta", status: "active", objective: "Lead Generation", budget: 5000, spent: 3420, roas: 4.2, cpa: 38.5, ctr: 3.1, cpm: 18.5, impressions: 125000, clicks: 3875, conversions: 89, reach: 98000, frequency: 1.27 },
  "2": { name: "Search - Marca Principal", platform: "Google", status: "active", objective: "Search", budget: 3500, spent: 2100, roas: 6.1, cpa: 22, ctr: 4.8, cpm: 12.3, impressions: 89000, clicks: 4272, conversions: 95, qualityScore: 8.2, searchImprShare: "72%" },
  "3": { name: "Conversão - Gen Z", platform: "TikTok", status: "active", objective: "Conversions", budget: 2800, spent: 1950, roas: 5.3, cpa: 28, ctr: 2.9, cpm: 5.7, impressions: 340000, clicks: 9860, conversions: 70, videoViews: 280000, avgWatchTime: "4.2s" },
};

const tooltipStyle = { background: "hsl(217,33%,17%)", border: "1px solid hsl(217,33%,25%)", borderRadius: 8, color: "hsl(210,40%,98%)" };

export default function CampaignDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const campaign = campaignData[id || "1"] || campaignData["1"];

  const platformBadge: Record<string, string> = {
    Meta: "bg-primary/20 text-primary",
    Google: "bg-success/20 text-success",
    TikTok: "bg-chart-5/20 text-chart-5",
  };

  const metrics = [
    { label: "ROAS", value: `${campaign.roas}×`, icon: TrendingUp },
    { label: "CPA", value: `R$ ${campaign.cpa}`, icon: Target },
    { label: "CTR", value: `${campaign.ctr}%`, icon: MousePointerClick },
    { label: "CPM", value: `R$ ${campaign.cpm}`, icon: DollarSign },
    { label: "Impressões", value: campaign.impressions.toLocaleString(), icon: BarChart3 },
    { label: "Cliques", value: campaign.clicks.toLocaleString(), icon: MousePointerClick },
    { label: "Conversões", value: campaign.conversions, icon: Target },
    ...(campaign.reach ? [{ label: "Alcance", value: campaign.reach.toLocaleString(), icon: Users }] : []),
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Hero */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}><ArrowLeft className="h-4 w-4" /></Button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold">{campaign.name}</h1>
              <Badge className={platformBadge[campaign.platform]}>{campaign.platform}</Badge>
              <Badge className={campaign.status === "active" ? "bg-success/20 text-success" : "bg-warning/20 text-warning"}>
                {campaign.status === "active" ? "Ativa" : "Pausada"}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mt-1">{campaign.objective} · Orçamento: R$ {campaign.budget.toLocaleString()}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm"><Edit className="h-3.5 w-3.5 mr-1.5" />Editar</Button>
          <Button variant="outline" size="sm">
            {campaign.status === "active" ? <><Pause className="h-3.5 w-3.5 mr-1.5" />Pausar</> : <><Play className="h-3.5 w-3.5 mr-1.5" />Ativar</>}
          </Button>
          <Button variant="outline" size="sm"><Copy className="h-3.5 w-3.5 mr-1.5" />Duplicar</Button>
        </div>
      </div>

      {/* Budget bar */}
      <Card className="bg-card border-border">
        <CardContent className="p-4">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-muted-foreground">Orçamento utilizado</span>
            <span className="font-medium">R$ {campaign.spent.toLocaleString()} / R$ {campaign.budget.toLocaleString()}</span>
          </div>
          <div className="w-full h-2 rounded-full bg-accent/50">
            <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${(campaign.spent / campaign.budget) * 100}%` }} />
          </div>
        </CardContent>
      </Card>

      {/* Metrics grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <Card key={m.label} className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{m.label}</span>
                <m.icon className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="text-xl font-bold mt-1">{m.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Evolução ROAS & CPA</CardTitle></CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(217,33%,25%)" />
                  <XAxis dataKey="day" tick={{ fill: "hsl(215,20%,65%)", fontSize: 12 }} stroke="hsl(217,33%,25%)" />
                  <YAxis tick={{ fill: "hsl(215,20%,65%)", fontSize: 12 }} stroke="hsl(217,33%,25%)" />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Line type="monotone" dataKey="roas" stroke="hsl(217,91%,60%)" strokeWidth={2} dot={false} name="ROAS" />
                  <Line type="monotone" dataKey="cpa" stroke="hsl(0,84%,60%)" strokeWidth={2} dot={false} name="CPA" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Investimento Diário</CardTitle></CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(217,33%,25%)" />
                  <XAxis dataKey="day" tick={{ fill: "hsl(215,20%,65%)", fontSize: 12 }} stroke="hsl(217,33%,25%)" />
                  <YAxis tick={{ fill: "hsl(215,20%,65%)", fontSize: 12 }} stroke="hsl(217,33%,25%)" />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Area type="monotone" dataKey="spend" stroke="hsl(142,71%,45%)" fill="hsl(142,71%,45%,0.15)" strokeWidth={2} name="Gasto (R$)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Platform-specific extras */}
      {campaign.platform === "Meta" && (
        <Card className="bg-card border-border">
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Métricas Meta Ads</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="rounded-lg bg-accent/30 p-3"><p className="text-xs text-muted-foreground">Frequência</p><p className="text-lg font-bold">{campaign.frequency}</p></div>
              <div className="rounded-lg bg-accent/30 p-3"><p className="text-xs text-muted-foreground">Alcance</p><p className="text-lg font-bold">{campaign.reach?.toLocaleString()}</p></div>
              <div className="rounded-lg bg-accent/30 p-3"><p className="text-xs text-muted-foreground">Conversões Pixel</p><p className="text-lg font-bold">{campaign.conversions}</p></div>
            </div>
          </CardContent>
        </Card>
      )}
      {campaign.platform === "Google" && (
        <Card className="bg-card border-border">
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Métricas Google Ads</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="rounded-lg bg-accent/30 p-3"><p className="text-xs text-muted-foreground">Quality Score</p><p className="text-lg font-bold">{campaign.qualityScore}/10</p></div>
              <div className="rounded-lg bg-accent/30 p-3"><p className="text-xs text-muted-foreground">Search Impr. Share</p><p className="text-lg font-bold">{campaign.searchImprShare}</p></div>
              <div className="rounded-lg bg-accent/30 p-3"><p className="text-xs text-muted-foreground">Conversões</p><p className="text-lg font-bold">{campaign.conversions}</p></div>
            </div>
          </CardContent>
        </Card>
      )}
      {campaign.platform === "TikTok" && (
        <Card className="bg-card border-border">
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Métricas TikTok Ads</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="rounded-lg bg-accent/30 p-3"><p className="text-xs text-muted-foreground">Video Views</p><p className="text-lg font-bold">{campaign.videoViews?.toLocaleString()}</p></div>
              <div className="rounded-lg bg-accent/30 p-3"><p className="text-xs text-muted-foreground">Avg Watch Time</p><p className="text-lg font-bold">{campaign.avgWatchTime}</p></div>
              <div className="rounded-lg bg-accent/30 p-3"><p className="text-xs text-muted-foreground">Conversões</p><p className="text-lg font-bold">{campaign.conversions}</p></div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
