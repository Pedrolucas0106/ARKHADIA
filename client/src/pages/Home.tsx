import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { 
  ShoppingCart, 
  Gamepad2, 
  Users, 
  User,
  ChevronLeft,
  ChevronRight,
  ArrowUp
} from "lucide-react";
import { useState, useEffect } from "react";

const featuredGames = [
  {
    id: 1,
    title: "Cyberpunk Adventure",
    image: "/images/game-covers.webp",
    rating: 95
  },
  {
    id: 2,
    title: "Space Warriors",
    image: "/images/bg-gaming-2.jpg",
    rating: 92
  },
  {
    id: 3,
    title: "Fantasy Quest",
    image: "/images/esports-bg-1.jpg",
    rating: 88
  },
  {
    id: 4,
    title: "Racing Legends",
    image: "/images/esports-bg-2.jpg",
    rating: 90
  },
  {
    id: 5,
    title: "Battle Royale X",
    image: "/images/bg-gaming-3.webp",
    rating: 94
  }
];

const sections = [
  {
    title: "Mercado",
    description: "Encontre os melhores periféricos gamer, teclados mecânicos, mouses de alta precisão, headsets imersivos e muito mais. Tudo que você precisa para elevar seu setup ao próximo nível.",
    icon: ShoppingCart,
    href: "/mercado",
    image: "/images/peripherals-1.jpg"
  },
  {
    title: "Jogos",
    description: "Descubra uma biblioteca completa com os melhores jogos do mercado. Explore avaliações, requisitos de sistema, trailers e encontre sua próxima aventura épica.",
    icon: Gamepad2,
    href: "/jogos",
    image: "/images/game-covers.webp"
  },
  {
    title: "Comunidade",
    description: "Conecte-se com outros gamers, compartilhe suas experiências, participe de discussões, faça novas amizades e fique por dentro das últimas novidades do mundo gamer.",
    icon: Users,
    href: "/comunidade",
    image: "/images/esports-equipment.jpg"
  },
  {
    title: "Perfil",
    description: "Personalize seu perfil gamer, acompanhe suas conquistas, exiba seus jogos favoritos, suba de nível e mostre para todos o quanto você é dedicado.",
    icon: User,
    href: "/perfil",
    image: "/images/gaming-gear.jpg"
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredGames.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredGames.length) % featuredGames.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section com Carrossel */}
      <section className="relative h-[600px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background z-10" />
        
        {featuredGames.map((game, index) => (
          <div
            key={game.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={game.image}
              alt={game.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>
        ))}

        <div className="relative z-20 container h-full flex flex-col items-center justify-center text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gradient-primary glow-primary">
            ARKHADIA
          </h1>
          <p className="text-xl md:text-2xl text-foreground/90 mb-8 max-w-2xl">
            Sua plataforma gamer definitiva. Jogos, periféricos e comunidade em um só lugar.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button size="lg" asChild className="border-glow">
              <Link href="/jogos">
                <a className="flex items-center">
                  <Gamepad2 className="mr-2 h-5 w-5" />
                  Explorar Jogos
                </a>
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/mercado">
                <a className="flex items-center">
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Ver Mercado
                </a>
              </Link>
            </Button>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={prevSlide}
              className="bg-background/20 hover:bg-background/40 backdrop-blur"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            
            <div className="flex gap-2">
              {featuredGames.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentSlide
                      ? "bg-primary w-8"
                      : "bg-foreground/30 hover:bg-foreground/50"
                  }`}
                  aria-label={`Ir para slide ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={nextSlide}
              className="bg-background/20 hover:bg-background/40 backdrop-blur"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </section>

      {/* Sections Cards */}
      <section className="py-20 bg-background">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Explore o <span className="text-gradient-primary">Arkhadia</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <Card
                  key={section.title}
                  className="overflow-hidden border-border/40 hover:border-primary/50 transition-all duration-300 group"
                >
                  <CardContent className="p-0">
                    <div className="flex flex-col md:flex-row">
                      {/* Image */}
                      <div className="md:w-2/5 h-48 md:h-auto overflow-hidden">
                        <img
                          src={section.image}
                          alt={section.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>

                      {/* Content */}
                      <div className="md:w-3/5 p-6 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-primary/10 rounded-lg">
                              <Icon className="h-6 w-6 text-primary" />
                            </div>
                            <h3 className="text-2xl font-bold">{section.title}</h3>
                          </div>
                          <p className="text-muted-foreground mb-4">
                            {section.description}
                          </p>
                        </div>
                        <Button asChild className="w-full md:w-auto">
                          <Link href={section.href}>
                            <a>Acessar {section.title}</a>
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-background to-primary/5">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Pronto para começar sua jornada?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Junte-se à comunidade Arkhadia e descubra um mundo de possibilidades no universo gamer.
          </p>
          <Button size="lg" asChild className="border-glow">
            <Link href="/comunidade">
              <a className="flex items-center">
                <Users className="mr-2 h-5 w-5" />
                Entrar na Comunidade
              </a>
            </Link>
          </Button>
        </div>
      </section>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <Button
          size="icon"
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-40 rounded-full shadow-lg border-glow"
          aria-label="Voltar ao topo"
        >
          <ArrowUp className="h-5 w-5" />
        </Button>
      )}
    </div>
  );
}
