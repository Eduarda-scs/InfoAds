import { Link } from "react-router-dom";
import { MapPin, Home, Bath, Car } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface PropertyCardProps {
  id: string;
  title: string;
  location: string;
  image: string;
  bedrooms: number;
  bathrooms: number;
  parking: number;
  area: string;
  description: string;
}

const PropertyCard = ({
  id,
  title,
  location,
  image,
  bedrooms,
  bathrooms,
  parking,
  area,
  description,
}: PropertyCardProps) => {
  return (
    <Card className="overflow-hidden hover-lift group border-border/50">
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-xl font-bold text-foreground mb-2">{title}</h3>
          <div className="flex items-center text-muted-foreground text-sm">
            <MapPin className="w-4 h-4 mr-1" />
            <span>{location}</span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>

        <div className="flex items-center gap-4 text-sm text-muted-foreground border-t border-border pt-4">
          <div className="flex items-center gap-1">
            <Home className="w-4 h-4" />
            <span>{bedrooms}</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath className="w-4 h-4" />
            <span>{bathrooms}</span>
          </div>
          <div className="flex items-center gap-1">
            <Car className="w-4 h-4" />
            <span>{parking}</span>
          </div>
          <div className="ml-auto font-medium text-foreground">{area}</div>
        </div>

        <Button variant="hero" className="w-full" size="lg" asChild>
          <Link to={`/empreendimento/${id}`}>Ver Detalhes</Link>
        </Button>
      </div>
    </Card>
  );
};

export default PropertyCard;
