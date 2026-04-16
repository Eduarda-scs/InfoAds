import { Award, Target, Heart, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-bc.jpg";
import aboutPortrait from "@/assets/about-portrait.jpg";

const Sobre = () => {
  const values = [
    {
      icon: Heart,
      title: "Paixão",
      description: "Amamos o que fazemos e nos dedicamos a cada cliente com entusiasmo genuíno",
    },
    {
      icon: Award,
      title: "Excelência",
      description: "Buscamos constantemente os mais altos padrões de qualidade e profissionalismo",
    },
    {
      icon: Target,
      title: "Compromisso",
      description: "Nossa palavra é nosso maior ativo, cumprimos o que prometemos",
    },
    {
      icon: Users,
      title: "Parceria",
      description: "Construímos relacionamentos duradouros baseados em confiança e transparência",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mt-20">
        <div className="absolute inset-0 bg-gradient-hero z-10" />
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Sobre Nós"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-20 container mx-auto px-4 text-center text-primary-foreground animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">
            Nossa <span className="text-accent">História</span>
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto">
            Conectando pessoas aos seus sonhos em Balneário Camboriú
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <img
              src={aboutPortrait}
              alt="Equipe"
              className="rounded-lg shadow-elegant w-full h-96 object-cover"
            />

            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
                Especialistas em <span className="text-accent">Imóveis Premium</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Com mais de uma década de experiência no mercado imobiliário de Balneário
                Camboriú, a BCPremium nasceu do sonho de transformar a forma como as pessoas
                encontram seus lares ideais na cidade mais encantadora do litoral catarinense.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Somos apaixonados por Balneário Camboriú e conhecemos cada detalhe que faz desta
                cidade um lugar único para viver e investir. Nossa missão é conectar pessoas aos
                imóveis dos seus sonhos, oferecendo consultoria personalizada, conhecimento de
                mercado e um atendimento que vai além das expectativas.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Trabalhamos exclusivamente com os melhores empreendimentos da cidade, garantindo
                que cada cliente encontre não apenas um imóvel, mas um verdadeiro lar que reflita
                seu estilo de vida e aspirações.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-card p-10 rounded-lg shadow-card">
              <h3 className="text-3xl font-display font-bold text-foreground mb-6">
                Nossa Missão
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Facilitar a realização do sonho da casa própria em Balneário Camboriú, oferecendo
                atendimento personalizado, consultoria especializada e acesso aos melhores
                empreendimentos do mercado imobiliário premium.
              </p>
            </div>

            <div className="bg-card p-10 rounded-lg shadow-card">
              <h3 className="text-3xl font-display font-bold text-foreground mb-6">
                Nossa Visão
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Ser reconhecida como a referência em consultoria imobiliária de alto padrão em
                Balneário Camboriú, construindo relacionamentos duradouros baseados em confiança,
                transparência e resultados excepcionais.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-center text-foreground mb-16">
            Nossos <span className="text-accent">Valores</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-lg shadow-card hover-lift text-center"
              >
                <value.icon className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Equipe de <span className="text-accent">Especialistas</span>
            </h2>
            <p className="text-xl text-primary-foreground/90 leading-relaxed">
              Nossa equipe é formada por profissionais experientes e apaixonados pelo mercado
              imobiliário de Balneário Camboriú. Com conhecimento profundo da cidade, tendências
              do mercado e um compromisso inabalável com a satisfação dos nossos clientes,
              estamos prontos para ajudá-lo a encontrar o imóvel perfeito.
            </p>
            <p className="text-xl text-primary-foreground/90 leading-relaxed">
              Cada membro da nossa equipe traz uma combinação única de expertise local,
              profissionalismo e dedicação pessoal, garantindo que você receba o melhor
              atendimento em todas as etapas da sua jornada imobiliária.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
            Pronto para Encontrar seu <span className="text-accent">Imóvel dos Sonhos</span>?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Entre em contato conosco e descubra como podemos ajudá-lo a realizar o sonho de morar
            em Balneário Camboriú
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" asChild>
              <Link to="/contato">Entre em Contato</Link>
            </Button>
            <Button variant="elegant" size="lg" asChild>
              <Link to="/empreendimentos">Ver Empreendimentos</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Sobre;
