import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useNavigate } from "react-router-dom";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const platforms = [
  { id: "tiktok", name: "TikTok Ads", color: "bg-chart-5/20 hover:bg-chart-5/30 border-chart-5/30", icon: "🎵", route: "/app/criar-campanha/tiktok" },
  { id: "meta", name: "Meta Ads", color: "bg-primary/20 hover:bg-primary/30 border-primary/30", icon: "📘", route: "/app/criar-campanha/meta" },
  { id: "google", name: "Google Ads", color: "bg-success/20 hover:bg-success/30 border-success/30", icon: "🔍", route: "/app/criar-campanha/google" },
];

export function CreateCampaignDialog({ open, onOpenChange }: Props) {
  const navigate = useNavigate();

  const handleSelect = (route: string) => {
    onOpenChange(false);
    navigate(route);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Criar Campanha</DialogTitle>
          <DialogDescription>Selecione a plataforma para sua nova campanha</DialogDescription>
        </DialogHeader>
        <div className="grid gap-3 pt-2">
          {platforms.map((p) => (
            <button
              key={p.id}
              onClick={() => handleSelect(p.route)}
              className={`flex items-center gap-3 p-4 rounded-lg border transition-colors ${p.color}`}
            >
              <span className="text-2xl">{p.icon}</span>
              <span className="font-medium text-sm">{p.name}</span>
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
