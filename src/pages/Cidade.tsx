import { MapPin, Umbrella, Building2, TrendingUp, Heart, Coffee } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-bc.jpg";
import bcBeach from "@/assets/bc-beach.jpg";
import cidade1 from "@/assets/cidade-1.jpg";
import cidade2 from "@/assets/cidade-2.jpg";
import cidade3 from "@/assets/cidade-3.jpg";
import cidade4 from "@/assets/cidade-4.jpg";
import cidade5 from "@/assets/cidade-5.jpg";
import cidade6 from "@/assets/cidade-6.jpg";

const Cidade = () => {
  const features = [
    {
      icon: Umbrella,
      title: "Praias Paradisíacas",
      description: "7km de orla com areia branca e mar cristalino, perfeito para todos os momentos",
    },
    {
      icon: Building2,
      title: "Arquitetura Moderna",
      description: "Skyline impressionante com arranha-céus de design contemporâneo",
    },
    {
      icon: TrendingUp,
      title: "Valorização Constante",
      description: "Mercado imobiliário em crescimento com alto potencial de investimento",
    },
    {
      icon: Heart,
      title: "Qualidade de Vida",
      description: "Infraestrutura completa, segurança e serviços de excelência",
    },
    {
      icon: Coffee,
      title: "Gastronomia e Cultura",
      description: "Restaurantes premiados, vida noturna vibrante e eventos culturais",
    },
    {
      icon: MapPin,
      title: "Localização Estratégica",
      description: "Fácil acesso a aeroportos, rodovias e principais cidades do sul",
    },
  ];

  const attractions = [
    "Teleférico Parque Unipraias",
    "Cristo Luz",
    "Parque Natural Municipal Raimundo Gonçalez Malta",
    "Barra Sul",
    "Molhe da Barra Sul",
    "Avenida Atlântica",
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden mt-20">
        <div className="absolute inset-0 bg-gradient-hero z-10" />
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Balneário Camboriú"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-20 container mx-auto px-4 text-center text-primary-foreground animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">
            Balneário <span className="text-accent">Camboriú</span>
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto">
            O Dubai Brasileiro: onde o luxo encontra o paraíso
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
              A Cidade que <span className="text-accent">Encanta o Mundo</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Balneário Camboriú é uma cidade litorânea do estado de Santa Catarina, reconhecida
              internacionalmente por sua infraestrutura moderna, belezas naturais e qualidade de
              vida excepcional. Com uma das praias mais famosas do Brasil e um skyline que
              impressiona, a cidade se tornou referência em desenvolvimento urbano e turismo de
              alto padrão.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Considerada o "Dubai Brasileiro", Balneário Camboriú combina o charme praiano com a
              sofisticação cosmopolita, oferecendo aos seus moradores e visitantes uma experiência
              única de lifestyle premium em meio a cenários deslumbrantes.
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-center text-foreground mb-16">
            Por que <span className="text-accent">Investir</span> em BC?
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-lg shadow-card hover-lift group"
              >
                <feature.icon className="w-12 h-12 text-accent mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-center text-foreground mb-16">
            Conheça os <span className="text-accent">Encantos</span> da Cidade
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[cidade1, cidade2, cidade3, cidade4, cidade5, cidade6].map((img, index) => (
              <div key={index} className="relative h-80 rounded-lg overflow-hidden group">
                <img
                  src={img}
                  alt={`Balneário Camboriú ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Attractions */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-12">
              Principais <span className="text-accent">Atrações</span>
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {attractions.map((attraction, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 bg-primary-foreground/10 p-6 rounded-lg backdrop-blur-sm hover:bg-primary-foreground/20 transition-colors duration-300"
                >
                  <MapPin className="w-6 h-6 text-accent flex-shrink-0" />
                  <span className="text-lg font-medium">{attraction}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Infrastructure */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <img
              src={bcBeach}
              alt="Infraestrutura"
              className="rounded-lg shadow-elegant w-full h-96 object-cover"
            />

            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
                Infraestrutura de <span className="text-accent">Primeiro Mundo</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Balneário Camboriú possui uma infraestrutura completa e moderna, com hospitais de
                excelência, escolas e universidades renomadas, shopping centers de alto padrão,
                restaurantes gourmet e uma rede de serviços que atende aos mais altos padrões de
                qualidade.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                A cidade também investe constantemente em mobilidade urbana, segurança pública e
                projetos de sustentabilidade, garantindo o bem-estar de seus moradores e
                consolidando sua posição como um dos melhores lugares para se viver no Brasil.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Cidade;
