import { useState } from "react";
import { Plus, Eye, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useNavigate } from "react-router-dom";
import { CreateCampaignDialog } from "@/components/app/CreateCampaignDialog";

const campaigns = [
  { id: "1", name: "Leads Premium - SP", platform: "Meta", objective: "Lead Generation", status: "active", roas: 4.2, cpa: 38.5, ctr: 3.1, impressions: 125000, clicks: 3875, spend: 5000 },
  { id: "2", name: "Search - Marca Principal", platform: "Google", objective: "Search", status: "active", roas: 6.1, cpa: 22, ctr: 4.8, impressions: 89000, clicks: 4272, spend: 3500 },
  { id: "3", name: "Conversão - Gen Z", platform: "TikTok", objective: "Conversions", status: "active", roas: 5.3, cpa: 28, ctr: 2.9, impressions: 340000, clicks: 9860, spend: 2800 },
  { id: "4", name: "Remarketing - Carrinho", platform: "Meta", objective: "Remarketing", status: "paused", roas: 3.8, cpa: 45, ctr: 2.1, impressions: 67000, clicks: 1407, spend: 1500 },
  { id: "5", name: "Display - Awareness", platform: "Google", objective: "Display", status: "active", roas: 1.9, cpa: 62, ctr: 0.8, impressions: 520000, clicks: 4160, spend: 4200 },
  { id: "6", name: "Vídeo - Branding", platform: "TikTok", objective: "Video Views", status: "active", roas: 2.1, cpa: 55, ctr: 1.5, impressions: 890000, clicks: 13350, spend: 3200 },
];

const platformColor: Record<string, string> = {
  Meta: "bg-primary/20 text-primary",
  Google: "bg-success/20 text-success",
  TikTok: "bg-chart-5/20 text-chart-5",
};

const statusColor: Record<string, string> = {
  active: "bg-success/20 text-success",
  paused: "bg-warning/20 text-warning",
};

export default function Campanhas() {
  const [search, setSearch] = useState("");
  const [platformFilter, setPlatformFilter] = useState("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const navigate = useNavigate();

  const filtered = campaigns.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
    const matchPlatform = platformFilter === "all" || c.platform === platformFilter;
    return matchSearch && matchPlatform;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Campanhas</h1>
          <p className="text-sm text-muted-foreground mt-1">Gerencie todas as suas campanhas de tráfego pago</p>
        </div>
        <Button size="sm" onClick={() => setDialogOpen(true)}>
          <Plus className="h-3.5 w-3.5 mr-1.5" />Criar Campanha
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Buscar campanha..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 h-9 text-sm" />
        </div>
        <Select value={platformFilter} onValueChange={setPlatformFilter}>
          <SelectTrigger className="w-40 h-9 text-xs">
            <Filter className="h-3.5 w-3.5 mr-1.5" /><SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas</SelectItem>
            <SelectItem value="Meta">Meta</SelectItem>
            <SelectItem value="Google">Google</SelectItem>
            <SelectItem value="TikTok">TikTok</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card className="bg-card border-border">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-muted-foreground text-xs">
                  <th className="text-left py-3 px-4 font-medium">Nome</th>
                  <th className="text-left py-3 px-4 font-medium">Plataforma</th>
                  <th className="text-left py-3 px-4 font-medium">Objetivo</th>
                  <th className="text-center py-3 px-4 font-medium">Status</th>
                  <th className="text-right py-3 px-4 font-medium">ROAS</th>
                  <th className="text-right py-3 px-4 font-medium">CPA</th>
                  <th className="text-right py-3 px-4 font-medium">CTR</th>
                  <th className="text-right py-3 px-4 font-medium">Gasto</th>
                  <th className="text-center py-3 px-4 font-medium">Ação</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.id} className="border-b border-border/50 hover:bg-accent/20 transition-colors">
                    <td className="py-3 px-4 font-medium">{c.name}</td>
                    <td className="py-3 px-4"><Badge className={platformColor[c.platform]}>{c.platform}</Badge></td>
                    <td className="py-3 px-4 text-muted-foreground">{c.objective}</td>
                    <td className="py-3 px-4 text-center"><Badge className={statusColor[c.status]}>{c.status === "active" ? "Ativa" : "Pausada"}</Badge></td>
                    <td className="py-3 px-4 text-right font-medium">{c.roas}×</td>
                    <td className="py-3 px-4 text-right">R$ {c.cpa.toFixed(2)}</td>
                    <td className="py-3 px-4 text-right">{c.ctr}%</td>
                    <td className="py-3 px-4 text-right">R$ {c.spend.toLocaleString()}</td>
                    <td className="py-3 px-4 text-center">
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

      <CreateCampaignDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}
