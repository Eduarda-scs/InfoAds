import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import heroImage from "@/assets/hero-bc.jpg";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";
import property5 from "@/assets/property-5.jpg";
import property6 from "@/assets/property-6.jpg";

const Empreendimentos = () => {
  const properties = [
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
    {
      id: "4",
      title: "Residencial Horizonte",
      location: "Barra Norte",
      image: property4,
      bedrooms: 3,
      bathrooms: 3,
      parking: 2,
      area: "140m²",
      description: "Apartamento sofisticado com varanda gourmet, área de lazer completa e segurança 24h.",
    },
    {
      id: "5",
      title: "Edifício Oceano",
      location: "Praia dos Amores",
      image: property5,
      bedrooms: 4,
      bathrooms: 4,
      parking: 3,
      area: "200m²",
      description: "Cobertura de luxo com acabamento italiano, spa privativo e vista espetacular.",
    },
    {
      id: "6",
      title: "Residencial Sunset",
      location: "Pioneiros",
      image: property6,
      bedrooms: 2,
      bathrooms: 2,
      parking: 2,
      area: "95m²",
      description: "Apartamento contemporâneo com automação residencial e design moderno.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden mt-20">
        <div className="absolute inset-0 bg-gradient-hero z-10" />
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Empreendimentos"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-20 container mx-auto px-4 text-center text-primary-foreground animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">
            Nossos <span className="text-accent">Empreendimentos</span>
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto">
            Encontre o imóvel perfeito em Balneário Camboriú
          </p>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
              Imóveis <span className="text-accent">Exclusivos</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Cada empreendimento é cuidadosamente selecionado para oferecer o melhor em conforto,
              localização e investimento
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Não Encontrou o que Procura?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Entre em contato conosco e nossa equipe especializada ajudará você a encontrar o
            imóvel dos seus sonhos em Balneário Camboriú
          </p>
          <a
            href="https://wa.me/5547999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-all duration-300 shadow-elegant"
          >
            Falar com Especialista
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Empreendimentos;
