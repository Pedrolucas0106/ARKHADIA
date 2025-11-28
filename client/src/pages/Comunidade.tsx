import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import {
  Heart,
  MessageCircle,
  Send,
  Image as ImageIcon,
  User,
} from "lucide-react";
import { toast } from "sonner";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";

// Mock data
const mockPosts = [
  {
    id: 1,
    userId: 1,
    userName: "GamerPro123",
    userAvatar: "",
    content: "Acabei de zerar Elden Ring pela terceira vez! Esse jogo é simplesmente incrível. Alguém mais viciado nisso? 🎮",
    image: "/images/esports-bg-1.jpg",
    likes: 42,
    commentsCount: 8,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    comments: [
      {
        id: 1,
        userId: 2,
        userName: "DarkSoul99",
        userAvatar: "",
        content: "Melhor jogo dos últimos anos! Já estou na minha quinta run 😄",
        createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000)
      }
    ]
  },
  {
    id: 2,
    userId: 2,
    userName: "TechGamer",
    userAvatar: "",
    content: "Montei meu novo setup! Teclado mecânico, mouse de 16000 DPI e monitor 240Hz. Pronto para dominar! 💪",
    image: "/images/peripherals-1.jpg",
    likes: 156,
    commentsCount: 23,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    comments: []
  },
  {
    id: 3,
    userId: 3,
    userName: "RPGFanatic",
    userAvatar: "",
    content: "Alguém tem dicas para The Witcher 3? Estou começando agora e o jogo é gigante! Por onde vocês recomendam começar?",
    image: "",
    likes: 28,
    commentsCount: 15,
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
    comments: [
      {
        id: 2,
        userId: 4,
        userName: "WitcherMaster",
        userAvatar: "",
        content: "Faz todas as side quests! Elas são tão boas quanto a história principal.",
        createdAt: new Date(Date.now() - 7 * 60 * 60 * 1000)
      }
    ]
  }
];

export default function Comunidade() {
  const { user, isAuthenticated } = useAuth();
  const [posts, setPosts] = useState(mockPosts);
  const [newPostContent, setNewPostContent] = useState("");
  const [expandedComments, setExpandedComments] = useState<number[]>([]);
  const [commentInputs, setCommentInputs] = useState<Record<number, string>>({});

  const handleCreatePost = () => {
    if (!newPostContent.trim()) {
      toast.error("Digite algo para postar!");
      return;
    }

    const newPost = {
      id: posts.length + 1,
      userId: user?.id || 0,
      userName: user?.name || "Usuário",
      userAvatar: "",
      content: newPostContent,
      image: "",
      likes: 0,
      commentsCount: 0,
      createdAt: new Date(),
      comments: []
    };

    setPosts([newPost, ...posts]);
    setNewPostContent("");
    toast.success("Postagem criada com sucesso!");
  };

  const handleLikePost = (postId: number) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, likes: post.likes + 1 }
        : post
    ));
    toast.success("Curtido!");
  };

  const toggleComments = (postId: number) => {
    setExpandedComments(prev => 
      prev.includes(postId) 
        ? prev.filter(id => id !== postId)
        : [...prev, postId]
    );
  };

  const handleAddComment = (postId: number) => {
    const commentText = commentInputs[postId];
    if (!commentText?.trim()) {
      toast.error("Digite um comentário!");
      return;
    }

    setPosts(posts.map(post => {
      if (post.id === postId) {
        const newComment = {
          id: post.comments.length + 1,
          userId: user?.id || 0,
          userName: user?.name || "Usuário",
          userAvatar: "",
          content: commentText,
          createdAt: new Date()
        };
        return {
          ...post,
          comments: [...post.comments, newComment],
          commentsCount: post.commentsCount + 1
        };
      }
      return post;
    }));

    setCommentInputs({ ...commentInputs, [postId]: "" });
    toast.success("Comentário adicionado!");
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map(n => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-3xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">
            <span className="text-gradient-primary">Comunidade</span> Gamer
          </h1>
          <p className="text-muted-foreground text-lg">
            Conecte-se com outros gamers e compartilhe suas experiências
          </p>
        </div>

        {/* Create Post */}
        {isAuthenticated ? (
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={user?.avatar || ""} />
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {getInitials(user?.name || "U")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{user?.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {user?.gamertag ? `@${user.gamertag}` : "Gamer"}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Compartilhe algo com a comunidade..."
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                className="min-h-[100px] resize-none"
              />
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="ghost" size="sm" disabled>
                <ImageIcon className="h-4 w-4 mr-2" />
                Imagem
              </Button>
              <Button onClick={handleCreatePost}>
                <Send className="h-4 w-4 mr-2" />
                Publicar
              </Button>
            </CardFooter>
          </Card>
        ) : (
          <Card className="mb-8 bg-muted/50">
            <CardContent className="pt-6 text-center">
              <p className="text-muted-foreground mb-4">
                Faça login para criar postagens e interagir com a comunidade
              </p>
              <Button asChild>
                <a href={getLoginUrl()}>Entrar</a>
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Posts Feed */}
        <div className="space-y-6">
          {posts.map((post) => (
            <Card key={post.id} className="overflow-hidden">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={post.userAvatar} />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {getInitials(post.userName)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-semibold">{post.userName}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatDistanceToNow(post.createdAt, {
                        addSuffix: true,
                        locale: ptBR
                      })}
                    </p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-foreground whitespace-pre-wrap">{post.content}</p>
                
                {post.image && (
                  <div className="rounded-lg overflow-hidden border border-border">
                    <img
                      src={post.image}
                      alt="Post image"
                      className="w-full h-auto"
                    />
                  </div>
                )}
              </CardContent>

              <CardFooter className="flex-col items-stretch gap-4">
                {/* Actions */}
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleLikePost(post.id)}
                    disabled={!isAuthenticated}
                  >
                    <Heart className="h-4 w-4 mr-2" />
                    {post.likes}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleComments(post.id)}
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    {post.commentsCount}
                  </Button>
                </div>

                {/* Comments Section */}
                {expandedComments.includes(post.id) && (
                  <div className="space-y-4 pt-4 border-t border-border">
                    {/* Existing Comments */}
                    {post.comments.map((comment) => (
                      <div key={comment.id} className="flex gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={comment.userAvatar} />
                          <AvatarFallback className="bg-primary/10 text-primary text-xs">
                            {getInitials(comment.userName)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 bg-muted rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-semibold text-sm">{comment.userName}</p>
                            <p className="text-xs text-muted-foreground">
                              {formatDistanceToNow(comment.createdAt, {
                                addSuffix: true,
                                locale: ptBR
                              })}
                            </p>
                          </div>
                          <p className="text-sm">{comment.content}</p>
                        </div>
                      </div>
                    ))}

                    {/* Add Comment */}
                    {isAuthenticated && (
                      <div className="flex gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={user?.avatar || ""} />
                          <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                            {getInitials(user?.name || "U")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 flex gap-2">
                          <Input
                            placeholder="Escreva um comentário..."
                            value={commentInputs[post.id] || ""}
                            onChange={(e) => setCommentInputs({
                              ...commentInputs,
                              [post.id]: e.target.value
                            })}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault();
                                handleAddComment(post.id);
                              }
                            }}
                          />
                          <Button
                            size="icon"
                            onClick={() => handleAddComment(post.id)}
                          >
                            <Send className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {posts.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <User className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">
                Nenhuma postagem ainda. Seja o primeiro a compartilhar algo!
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
