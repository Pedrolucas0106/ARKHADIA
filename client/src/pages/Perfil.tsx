import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Trophy,
  Gamepad2,
  Star,
  Clock,
  Award,
  TrendingUp,
  User,
} from "lucide-react";
import { useLocation } from "wouter";

// Mock data
const mockAchievements = [
  {
    id: 1,
    name: "Primeira Vitória",
    description: "Ganhe sua primeira partida",
    icon: "🏆",
    unlockedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    xpReward: 100
  },
  {
    id: 2,
    name: "Maratonista",
    description: "Jogue por 10 horas seguidas",
    icon: "⏱️",
    unlockedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
    xpReward: 250
  },
  {
    id: 3,
    name: "Colecionador",
    description: "Adicione 20 jogos à sua biblioteca",
    icon: "📚",
    unlockedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    xpReward: 500
  },
  {
    id: 4,
    name: "Social",
    description: "Faça 10 amigos na comunidade",
    icon: "👥",
    unlockedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    xpReward: 200
  }
];

const mockUserGames = [
  {
    id: 1,
    gameTitle: "Elden Ring",
    gameCover: "/images/esports-bg-1.jpg",
    hoursPlayed: 145,
    status: "completed"
  },
  {
    id: 2,
    gameTitle: "Cyberpunk 2077",
    gameCover: "/images/game-covers.webp",
    hoursPlayed: 87,
    status: "playing"
  },
  {
    id: 3,
    gameTitle: "Red Dead Redemption 2",
    gameCover: "/images/bg-gaming-2.jpg",
    hoursPlayed: 203,
    status: "completed"
  },
  {
    id: 4,
    gameTitle: "God of War",
    gameCover: "/images/esports-equipment.jpg",
    hoursPlayed: 42,
    status: "wishlist"
  }
];

export default function Perfil() {
  const { user, isAuthenticated, loading } = useAuth();
  const [, setLocation] = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Carregando perfil...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6 text-center">
            <User className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-2xl font-bold mb-2">Acesso Restrito</h2>
            <p className="text-muted-foreground mb-6">
              Você precisa estar logado para ver seu perfil
            </p>
            <Button asChild className="w-full">
              <a href={getLoginUrl()}>Fazer Login</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentLevel = user?.level || 1;
  const currentXP = user?.xp || 0;
  const xpForNextLevel = currentLevel * 1000;
  const xpProgress = (currentXP / xpForNextLevel) * 100;

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map(n => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "playing":
        return <Badge className="bg-green-500">Jogando</Badge>;
      case "completed":
        return <Badge className="bg-blue-500">Completado</Badge>;
      case "wishlist":
        return <Badge variant="outline">Lista de Desejos</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-6xl">
        {/* Profile Header */}
        <Card className="mb-8 overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-primary/20 via-primary/10 to-background relative">
            <div className="absolute inset-0 bg-[url('/images/bg-gaming-3.webp')] bg-cover bg-center opacity-20"></div>
          </div>
          <CardContent className="pt-0">
            <div className="flex flex-col md:flex-row items-center md:items-end gap-6 -mt-16 md:-mt-12">
              <Avatar className="h-32 w-32 border-4 border-background">
                <AvatarImage src={user?.avatar || ""} />
                <AvatarFallback className="bg-primary text-primary-foreground text-3xl">
                  {getInitials(user?.name || "U")}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 text-center md:text-left">
                <h1 className="text-3xl font-bold mb-1">{user?.name}</h1>
                <p className="text-muted-foreground mb-2">
                  {user?.gamertag ? `@${user.gamertag}` : user?.email}
                </p>
                <p className="text-sm text-muted-foreground">
                  {user?.bio || "Gamer apaixonado por aventuras épicas e desafios impossíveis."}
                </p>
              </div>

              <div className="flex flex-col items-center gap-2">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <span className="text-2xl font-bold">Nível {currentLevel}</span>
                </div>
                <Badge variant="outline" className="text-xs">
                  {currentXP} / {xpForNextLevel} XP
                </Badge>
              </div>
            </div>

            {/* XP Progress Bar */}
            <div className="mt-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Progresso para o próximo nível</span>
                <span className="font-semibold">{Math.round(xpProgress)}%</span>
              </div>
              <Progress value={xpProgress} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Left Column - Stats */}
          <div className="space-y-6">
            {/* Stats Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-primary" />
                  Estatísticas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Gamepad2 className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Jogos</span>
                  </div>
                  <span className="font-bold">{mockUserGames.length}</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Horas Jogadas</span>
                  </div>
                  <span className="font-bold">
                    {mockUserGames.reduce((acc, game) => acc + game.hoursPlayed, 0)}h
                  </span>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Conquistas</span>
                  </div>
                  <span className="font-bold">{mockAchievements.length}</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Nível</span>
                  </div>
                  <span className="font-bold">{currentLevel}</span>
                </div>
              </CardContent>
            </Card>

            {/* Achievements Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  Conquistas Recentes
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockAchievements.slice(0, 4).map((achievement) => (
                  <div
                    key={achievement.id}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="text-2xl">{achievement.icon}</div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm truncate">
                        {achievement.name}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {achievement.description}
                      </p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      +{achievement.xpReward} XP
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Games */}
          <div className="md:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gamepad2 className="h-5 w-5 text-primary" />
                  Meus Jogos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4">
                  {mockUserGames.map((game) => (
                    <Card key={game.id} className="overflow-hidden hover:border-primary/50 transition-all">
                      <div className="relative h-32 overflow-hidden">
                        <img
                          src={game.gameCover}
                          alt={game.gameTitle}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                        <div className="absolute bottom-2 left-2 right-2">
                          <h3 className="font-bold text-white text-sm truncate">
                            {game.gameTitle}
                          </h3>
                        </div>
                        <div className="absolute top-2 right-2">
                          {getStatusBadge(game.status)}
                        </div>
                      </div>
                      <CardContent className="p-3">
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            <span>{game.hoursPlayed}h jogadas</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {mockUserGames.length === 0 && (
                  <div className="text-center py-12">
                    <Gamepad2 className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground mb-4">
                      Você ainda não adicionou nenhum jogo
                    </p>
                    <Button onClick={() => setLocation("/jogos")}>
                      Explorar Jogos
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
