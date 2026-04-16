import { Link } from "react-router-dom";
import { ArrowRight, Building2, MapPin, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import heroImage from "@/assets/hero-bc.jpg";
import bcBeach from "@/assets/bc-beach.jpg";
import luxuryApt from "@/assets/luxury-apartment.jpg";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";

const Index = () => {
  const featuredProperties = [
    {
      id: "1",
      title: "Edifício Mar Azul",
      location: "Praia Central",
      image: property1,
      bedrooms: 3,
      bathrooms: 2,
      parking: 2,
      area: "120m²",
      description: "Apartamento de alto padrão com vista para o mar, acabamento premium e localização privilegiada.",
    },
    {
      id: "2",
      title: "Residencial Vista Mar",
      location: "Barra Sul",
      image: property2,
      bedrooms: 4,
      bathrooms: 3,
      parking: 3,
      area: "180m²",
      description: "Cobertura duplex com piscina privativa, churrasqueira gourmet e vista panorâmica.",
    },
    {
      id: "3",
      title: "Edifício Bella Vista",
      location: "Centro",
      image: property3,
      bedrooms: 2,
      bathrooms: 2,
      parking: 1,
      area: "85m²",
      description: "Moderno apartamento em localização estratégica, próximo a tudo que você precisa.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero z-10" />
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Balneário Camboriú"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-20 container mx-auto px-4 text-center text-primary-foreground animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight">
            Seu Lar dos Sonhos em
            <br />
            <span className="text-accent">Balneário Camboriú</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Descubra imóveis exclusivos na cidade mais encantadora do litoral catarinense
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" asChild>
              <Link to="/cidade">
                Conheça a Cidade <ArrowRight className="ml-2" />
              </Link>
            </Button>
            <Button variant="elegant" size="lg" asChild>
              <Link to="/empreendimentos">Ver Empreendimentos</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-slide-up">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
                Bem-vindo a <span className="text-accent">Balneário Camboriú</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Conhecida como o "Dubai Brasileiro", Balneário Camboriú é uma cidade cosmopolita
                que combina praias paradisíacas, infraestrutura moderna e qualidade de vida
                excepcional. Com seus arranha-céus icônicos e vida urbana vibrante, é o destino
                perfeito para quem busca investimento e lifestyle premium.
              </p>
              <Button variant="hero" size="lg" asChild>
                <Link to="/cidade">
                  Saiba Mais <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img
                src={bcBeach}
                alt="BC Vista"
                className="rounded-lg shadow-elegant w-full h-64 object-cover hover-lift"
              />
              <img
                src={luxuryApt}
                alt="BC Praia"
                className="rounded-lg shadow-elegant w-full h-64 object-cover hover-lift mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <Building2 className="w-12 h-12 mx-auto text-accent" />
              <div className="text-4xl font-bold">50+</div>
              <div className="text-primary-foreground/80">Empreendimentos</div>
            </div>
            <div className="space-y-2">
              <MapPin className="w-12 h-12 mx-auto text-accent" />
              <div className="text-4xl font-bold">15+</div>
              <div className="text-primary-foreground/80">Bairros Atendidos</div>
            </div>
            <div className="space-y-2">
              <Award className="w-12 h-12 mx-auto text-accent" />
              <div className="text-4xl font-bold">10+</div>
              <div className="text-primary-foreground/80">Anos de Experiência</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
              Empreendimentos em <span className="text-accent">Destaque</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Conheça nossos imóveis mais exclusivos e encontre o lar perfeito para você
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>

          <div className="text-center">
            <Button variant="hero" size="lg" asChild>
              <Link to="/empreendimentos">
                Ver Todos os Empreendimentos <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <img
              src={luxuryApt}
              alt="Sobre"
              className="rounded-lg shadow-elegant w-full h-96 object-cover"
            />

            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
                Especialistas em <span className="text-accent">Imóveis Premium</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Com anos de experiência no mercado imobiliário de Balneário Camboriú, nossa
                missão é conectar pessoas aos seus imóveis dos sonhos. Trabalhamos com os
                melhores empreendimentos da cidade, oferecendo atendimento personalizado e
                consultoria especializada.
              </p>
              <Button variant="hero" size="lg" asChild>
                <Link to="/sobre">
                  Conheça Nossa História <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
