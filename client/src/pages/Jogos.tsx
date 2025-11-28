import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Star, ExternalLink, Filter } from "lucide-react";
import { Separator } from "@/components/ui/separator";

// Mock data
const mockGames = [
  {
    id: 1,
    title: "Cyberpunk 2077",
    slug: "cyberpunk-2077",
    description: "Cyberpunk 2077 é um RPG de ação e aventura em mundo aberto que se passa em Night City, uma megalópole obcecada por poder, glamour e biomodificação.",
    coverImage: "/images/game-covers.webp",
    screenshots: "/images/bg-gaming-3.webp",
    genre: "RPG",
    platform: "PC, PS5, Xbox",
    developer: "CD Projekt Red",
    releaseYear: 2020,
    rating: 4,
    minRequirements: "OS: Windows 10 64-bit\nProcessor: Intel Core i5-3570K or AMD FX-8310\nMemory: 8 GB RAM\nGraphics: NVIDIA GeForce GTX 780 or AMD Radeon RX 470\nStorage: 70 GB",
    buyLink: "https://store.steampowered.com"
  },
  {
    id: 2,
    title: "Elden Ring",
    slug: "elden-ring",
    description: "Um novo RPG de fantasia sombria da FromSoftware e George R. R. Martin. Explore um vasto mundo repleto de perigos e mistérios.",
    coverImage: "/images/esports-bg-1.jpg",
    screenshots: "/images/esports-bg-2.jpg",
    genre: "Action RPG",
    platform: "PC, PS5, Xbox",
    developer: "FromSoftware",
    releaseYear: 2022,
    rating: 5,
    minRequirements: "OS: Windows 10\nProcessor: Intel Core i5-8400 or AMD Ryzen 3 3300X\nMemory: 12 GB RAM\nGraphics: NVIDIA GeForce GTX 1060 or AMD Radeon RX 580\nStorage: 60 GB",
    buyLink: "https://store.steampowered.com"
  },
  {
    id: 3,
    title: "Red Dead Redemption 2",
    slug: "red-dead-redemption-2",
    description: "América, 1899. O fim da era do velho oeste começou. Depois de um assalto dar errado, Arthur Morgan e a gangue Van der Linde são forçados a fugir.",
    coverImage: "/images/bg-gaming-2.jpg",
    screenshots: "/images/bg-gaming-1.jpg",
    genre: "Action-Adventure",
    platform: "PC, PS4, Xbox",
    developer: "Rockstar Games",
    releaseYear: 2018,
    rating: 5,
    minRequirements: "OS: Windows 7 SP1 64-bit\nProcessor: Intel Core i5-2500K or AMD FX-6300\nMemory: 8 GB RAM\nGraphics: NVIDIA GeForce GTX 770 or AMD Radeon R9 280\nStorage: 150 GB",
    buyLink: "https://store.steampowered.com"
  },
  {
    id: 4,
    title: "God of War",
    slug: "god-of-war",
    description: "Kratos e seu filho Atreus enfrentam os desafios das terras nórdicas enquanto buscam cumprir o último desejo de uma mulher.",
    coverImage: "/images/esports-equipment.jpg",
    screenshots: "/images/gaming-gear.jpg",
    genre: "Action-Adventure",
    platform: "PC, PS4, PS5",
    developer: "Santa Monica Studio",
    releaseYear: 2018,
    rating: 5,
    minRequirements: "OS: Windows 10 64-bit\nProcessor: Intel Core i5-2500K or AMD Ryzen 3 1200\nMemory: 8 GB RAM\nGraphics: NVIDIA GeForce GTX 960 or AMD Radeon R9 290X\nStorage: 70 GB",
    buyLink: "https://store.steampowered.com"
  },
  {
    id: 5,
    title: "Valorant",
    slug: "valorant",
    description: "Valorant é um FPS tático 5v5 com personagens únicos e habilidades estratégicas. Precisão e trabalho em equipe são essenciais.",
    coverImage: "/images/peripherals-1.jpg",
    screenshots: "/images/peripherals-2.jpg",
    genre: "FPS",
    platform: "PC",
    developer: "Riot Games",
    releaseYear: 2020,
    rating: 4,
    minRequirements: "OS: Windows 7/8/10 64-bit\nProcessor: Intel Core 2 Duo E8400\nMemory: 4 GB RAM\nGraphics: Intel HD 4000\nStorage: 8 GB",
    buyLink: "https://playvalorant.com"
  },
  {
    id: 6,
    title: "The Witcher 3",
    slug: "the-witcher-3",
    description: "Você é Geralt de Rívia, caçador de monstros mercenário. Explore um mundo aberto vasto e rico em histórias.",
    coverImage: "/images/peripherals-3.jpg",
    screenshots: "/images/bg-gaming-3.webp",
    genre: "RPG",
    platform: "PC, PS4, Xbox, Switch",
    developer: "CD Projekt Red",
    releaseYear: 2015,
    rating: 5,
    minRequirements: "OS: Windows 7 64-bit\nProcessor: Intel Core i5-2500K or AMD Phenom II X4 940\nMemory: 6 GB RAM\nGraphics: NVIDIA GeForce GTX 660 or AMD Radeon HD 7870\nStorage: 50 GB",
    buyLink: "https://store.steampowered.com"
  }
];

export default function Jogos() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("all");
  const [selectedPlatform, setSelectedPlatform] = useState("all");
  const [selectedGame, setSelectedGame] = useState<typeof mockGames[0] | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const genres = ["all", "RPG", "Action RPG", "Action-Adventure", "FPS"];
  const platforms = ["all", "PC", "PS4", "PS5", "Xbox", "Switch"];

  const filteredGames = mockGames.filter((game) => {
    const matchesSearch = game.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         game.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = selectedGenre === "all" || game.genre === selectedGenre;
    const matchesPlatform = selectedPlatform === "all" || game.platform.includes(selectedPlatform);

    return matchesSearch && matchesGenre && matchesPlatform;
  });

  const openGameDetails = (game: typeof mockGames[0]) => {
    setSelectedGame(game);
    setDialogOpen(true);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">
            Catálogo de <span className="text-gradient-primary">Jogos</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Descubra os melhores jogos e encontre sua próxima aventura
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Buscar jogos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm font-medium">Filtros:</span>
            </div>

            <Select value={selectedGenre} onValueChange={setSelectedGenre}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Gênero" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Gêneros</SelectItem>
                {genres.slice(1).map((genre) => (
                  <SelectItem key={genre} value={genre}>
                    {genre}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Plataforma" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas Plataformas</SelectItem>
                {platforms.slice(1).map((platform) => (
                  <SelectItem key={platform} value={platform}>
                    {platform}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-sm text-muted-foreground">
            {filteredGames.length} jogo(s) encontrado(s)
          </p>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGames.map((game) => (
            <Card
              key={game.id}
              className="overflow-hidden hover:border-primary/50 transition-all group cursor-pointer"
              onClick={() => openGameDetails(game)}
            >
              <CardContent className="p-0">
                {/* Game Cover */}
                <div className="relative h-64 overflow-hidden bg-muted">
                  <img
                    src={game.coverImage}
                    alt={game.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Rating */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < game.rating
                            ? "fill-yellow-500 text-yellow-500"
                            : "text-white/50"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Genre Badge */}
                  <Badge className="absolute top-3 right-3 bg-primary">
                    {game.genre}
                  </Badge>
                </div>

                {/* Game Info */}
                <div className="p-4">
                  <h3 className="font-bold text-xl mb-2 line-clamp-1">
                    {game.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {game.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{game.developer}</span>
                    <span className="text-muted-foreground">{game.releaseYear}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredGames.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              Nenhum jogo encontrado com os filtros selecionados.
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setSearchTerm("");
                setSelectedGenre("all");
                setSelectedPlatform("all");
              }}
            >
              Limpar Filtros
            </Button>
          </div>
        )}
      </div>

      {/* Game Details Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedGame && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">{selectedGame.title}</DialogTitle>
              </DialogHeader>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Left Side - Info */}
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <span className="text-primary">●</span> Enredo
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {selectedGame.description}
                    </p>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <span className="text-primary">●</span> Informações
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Gênero:</span>
                        <Badge variant="outline">{selectedGame.genre}</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Plataforma:</span>
                        <span>{selectedGame.platform}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Desenvolvedora:</span>
                        <span>{selectedGame.developer}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Ano:</span>
                        <span>{selectedGame.releaseYear}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Avaliação:</span>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < selectedGame.rating
                                  ? "fill-yellow-500 text-yellow-500"
                                  : "text-muted-foreground"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <span className="text-primary">●</span> Requisitos Mínimos
                    </h3>
                    <pre className="text-sm text-muted-foreground whitespace-pre-wrap font-sans">
                      {selectedGame.minRequirements}
                    </pre>
                  </div>

                  <Button asChild className="w-full">
                    <a href={selectedGame.buyLink} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Onde Comprar
                    </a>
                  </Button>
                </div>

                {/* Right Side - Image */}
                <div className="space-y-4">
                  <div className="rounded-lg overflow-hidden border border-border">
                    <img
                      src={selectedGame.screenshots}
                      alt={`${selectedGame.title} screenshot`}
                      className="w-full h-auto"
                    />
                  </div>
                  <div className="rounded-lg overflow-hidden border border-border">
                    <img
                      src={selectedGame.coverImage}
                      alt={`${selectedGame.title} cover`}
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
