import { useParams, Link } from "react-router-dom";
import { MapPin, Home, Bath, Car, Ruler, Phone, Mail, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import luxuryApt from "@/assets/luxury-apartment.jpg";

const EmpreendimentoDetalhes = () => {
  const { id } = useParams();

  // Mock data - in real app, fetch based on id
  const property = {
    title: "Edifício Mar Azul",
    location: "Praia Central, Balneário Camboriú",
    bedrooms: 3,
    bathrooms: 2,
    parking: 2,
    area: "120m²",
    description:
      "Apartamento de alto padrão localizado na Praia Central de Balneário Camboriú, com vista privilegiada para o mar. O empreendimento conta com acabamento premium, materiais de primeira qualidade e uma localização que proporciona fácil acesso a todos os pontos da cidade.",
    features: [
      "Vista panorâmica para o mar",
      "Piscina adulto e infantil",
      "Academia completa",
      "Salão de festas gourmet",
      "Brinquedoteca",
      "Espaço pet",
      "Segurança 24 horas",
      "Elevadores de alta velocidade",
      "Portaria remota",
      "Gerador de emergência",
    ],
    images: [
      luxuryApt,
      luxuryApt,
      luxuryApt,
      luxuryApt,
    ],
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="pt-20">
        {/* Back Button */}
        <div className="container mx-auto px-4 py-6">
          <Button variant="ghost" asChild>
            <Link to="/empreendimentos">
              <ArrowLeft className="mr-2" />
              Voltar para Empreendimentos
            </Link>
          </Button>
        </div>

        {/* Hero Image */}
        <section className="relative h-[60vh] overflow-hidden">
          <img
            src={property.images[0]}
            alt={property.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-overlay" />
          <div className="absolute bottom-0 left-0 right-0 p-8 text-primary-foreground">
            <div className="container mx-auto">
              <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">
                {property.title}
              </h1>
              <div className="flex items-center text-lg">
                <MapPin className="w-5 h-5 mr-2" />
                <span>{property.location}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Property Info */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-card p-6 rounded-lg shadow-card text-center">
                    <Home className="w-8 h-8 text-accent mx-auto mb-2" />
                    <div className="text-2xl font-bold text-foreground">{property.bedrooms}</div>
                    <div className="text-sm text-muted-foreground">Quartos</div>
                  </div>
                  <div className="bg-card p-6 rounded-lg shadow-card text-center">
                    <Bath className="w-8 h-8 text-accent mx-auto mb-2" />
                    <div className="text-2xl font-bold text-foreground">{property.bathrooms}</div>
                    <div className="text-sm text-muted-foreground">Banheiros</div>
                  </div>
                  <div className="bg-card p-6 rounded-lg shadow-card text-center">
                    <Car className="w-8 h-8 text-accent mx-auto mb-2" />
                    <div className="text-2xl font-bold text-foreground">{property.parking}</div>
                    <div className="text-sm text-muted-foreground">Vagas</div>
                  </div>
                  <div className="bg-card p-6 rounded-lg shadow-card text-center">
                    <Ruler className="w-8 h-8 text-accent mx-auto mb-2" />
                    <div className="text-2xl font-bold text-foreground">{property.area}</div>
                    <div className="text-sm text-muted-foreground">Área</div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h2 className="text-3xl font-display font-bold text-foreground mb-4">
                    Sobre o Imóvel
                  </h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {property.description}
                  </p>
                </div>

                {/* Features */}
                <div>
                  <h2 className="text-3xl font-display font-bold text-foreground mb-4">
                    Diferenciais
                  </h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {property.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Gallery */}
                <div>
                  <h2 className="text-3xl font-display font-bold text-foreground mb-4">
                    Galeria de Fotos
                  </h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {property.images.slice(1).map((image, index) => (
                      <img
                        key={index}
                        src={image}
                        alt={`${property.title} ${index + 1}`}
                        className="w-full h-64 object-cover rounded-lg shadow-card hover-lift"
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar - Contact */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 bg-card p-8 rounded-lg shadow-elegant space-y-6">
                  <h3 className="text-2xl font-display font-bold text-foreground">
                    Interessado?
                  </h3>
                  <p className="text-muted-foreground">
                    Entre em contato conosco para agendar uma visita ou obter mais informações
                    sobre este imóvel.
                  </p>

                  <div className="space-y-4">
                    <Button variant="hero" className="w-full" size="lg" asChild>
                      <a
                        href="https://wa.me/5547999999999"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Phone className="mr-2" />
                        WhatsApp
                      </a>
                    </Button>

                    <Button variant="outline" className="w-full" size="lg" asChild>
                      <Link to="/contato">
                        <Mail className="mr-2" />
                        Enviar Mensagem
                      </Link>
                    </Button>
                  </div>

                  <div className="pt-6 border-t border-border space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <Phone className="w-4 h-4 text-accent" />
                      <span className="text-muted-foreground">(47) 99999-9999</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Mail className="w-4 h-4 text-accent" />
                      <span className="text-muted-foreground">contato@bcpremium.com</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default EmpreendimentoDetalhes;
