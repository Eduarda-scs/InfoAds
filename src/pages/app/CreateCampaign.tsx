import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const platformConfig: Record<string, { name: string; color: string; objectives: string[]; placements: string[] }> = {
  tiktok: {
    name: "TikTok Ads",
    color: "text-chart-5",
    objectives: ["Conversões", "Tráfego", "Visualizações de Vídeo", "Alcance", "Instalação de App", "Geração de Leads"],
    placements: ["Feed TikTok", "Pangle", "Automático"],
  },
  meta: {
    name: "Meta Ads",
    color: "text-primary",
    objectives: ["Conversões", "Tráfego", "Engajamento", "Geração de Leads", "Vendas do Catálogo", "Reconhecimento de Marca", "Alcance"],
    placements: ["Feed do Facebook", "Stories do Facebook", "Feed do Instagram", "Stories do Instagram", "Reels", "Audience Network", "Automático"],
  },
  google: {
    name: "Google Ads",
    color: "text-success",
    objectives: ["Search", "Display", "Shopping", "Video (YouTube)", "Performance Max", "App", "Discovery"],
    placements: ["Rede de Pesquisa", "Rede de Display", "YouTube", "Gmail", "Discover", "Automático"],
  },
};

export default function CreateCampaign() {
  const { platform } = useParams();
  const navigate = useNavigate();
  const config = platformConfig[platform || "meta"];

  if (!config) return <div>Plataforma não encontrada</div>;

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}><ArrowLeft className="h-4 w-4" /></Button>
        <div>
          <h1 className="text-2xl font-bold">Criar Campanha</h1>
          <p className={`text-sm mt-1 ${config.color}`}>{config.name}</p>
        </div>
      </div>

      <Card className="bg-card border-border">
        <CardHeader className="pb-3"><CardTitle className="text-sm font-medium">Informações Básicas</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label className="text-xs">Nome da Campanha</Label>
            <Input placeholder="Ex: Leads Premium - SP" className="h-9 text-sm" />
          </div>
          <div className="space-y-2">
            <Label className="text-xs">Objetivo</Label>
            <Select>
              <SelectTrigger className="h-9 text-sm"><SelectValue placeholder="Selecione o objetivo" /></SelectTrigger>
              <SelectContent>
                {config.objectives.map((obj) => <SelectItem key={obj} value={obj}>{obj}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card border-border">
        <CardHeader className="pb-3"><CardTitle className="text-sm font-medium">Público-Alvo</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-xs">Idade Mínima</Label>
              <Input type="number" defaultValue="18" className="h-9 text-sm" />
            </div>
            <div className="space-y-2">
              <Label className="text-xs">Idade Máxima</Label>
              <Input type="number" defaultValue="65" className="h-9 text-sm" />
            </div>
          </div>
          <div className="space-y-2">
            <Label className="text-xs">Localização</Label>
            <Input placeholder="Brasil, São Paulo..." className="h-9 text-sm" />
          </div>
          <div className="space-y-2">
            <Label className="text-xs">Interesses</Label>
            <Input placeholder="Marketing digital, Empreendedorismo..." className="h-9 text-sm" />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card border-border">
        <CardHeader className="pb-3"><CardTitle className="text-sm font-medium">Orçamento & Programação</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-xs">Orçamento Diário (R$)</Label>
              <Input type="number" placeholder="100" className="h-9 text-sm" />
            </div>
            <div className="space-y-2">
              <Label className="text-xs">Duração (dias)</Label>
              <Input type="number" placeholder="30" className="h-9 text-sm" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card border-border">
        <CardHeader className="pb-3"><CardTitle className="text-sm font-medium">Posicionamento</CardTitle></CardHeader>
        <CardContent>
          <Select>
            <SelectTrigger className="h-9 text-sm"><SelectValue placeholder="Selecione o posicionamento" /></SelectTrigger>
            <SelectContent>
              {config.placements.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <Card className="bg-card border-border">
        <CardHeader className="pb-3"><CardTitle className="text-sm font-medium">Criativos</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label className="text-xs">Título do Anúncio</Label>
            <Input placeholder="Título principal" className="h-9 text-sm" />
          </div>
          <div className="space-y-2">
            <Label className="text-xs">Descrição</Label>
            <Textarea placeholder="Descrição do anúncio..." className="text-sm min-h-[80px]" />
          </div>
          <div className="space-y-2">
            <Label className="text-xs">URL de Destino</Label>
            <Input placeholder="https://meusite.com.br/oferta" className="h-9 text-sm" />
          </div>
          <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
            <p className="text-sm text-muted-foreground">Arraste ou clique para fazer upload de mídia</p>
            <p className="text-xs text-muted-foreground mt-1">Imagem ou vídeo · Max 50MB</p>
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center gap-3 justify-end pb-6">
        <Button variant="outline" onClick={() => navigate(-1)}>Cancelar</Button>
        <Button>Criar Campanha</Button>
      </div>
    </div>
  );
}
