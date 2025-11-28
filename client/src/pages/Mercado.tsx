import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Heart, ShoppingCart, Star, Filter } from "lucide-react";
import { toast } from "sonner";

// Mock data - em produção viria do banco de dados
const mockProducts = [
  {
    id: 1,
    name: "Teclado Mecânico RGB Pro",
    slug: "teclado-mecanico-rgb-pro",
    description: "Teclado mecânico com switches Cherry MX, iluminação RGB personalizável e construção em alumínio premium.",
    image: "/images/peripherals-1.jpg",
    price: 45900,
    category: "Teclado",
    brand: "HyperX",
    rating: 5,
    stock: 15
  },
  {
    id: 2,
    name: "Mouse Gamer Wireless Elite",
    slug: "mouse-gamer-wireless-elite",
    description: "Mouse sem fio com sensor óptico de 16000 DPI, 8 botões programáveis e bateria de longa duração.",
    image: "/images/peripherals-2.jpg",
    price: 32900,
    category: "Mouse",
    brand: "Logitech",
    rating: 5,
    stock: 23
  },
  {
    id: 3,
    name: "Headset Surround 7.1",
    slug: "headset-surround-71",
    description: "Headset com áudio surround 7.1, microfone com cancelamento de ruído e almofadas confortáveis.",
    image: "/images/peripherals-3.jpg",
    price: 28900,
    category: "Headset",
    brand: "Razer",
    rating: 4,
    stock: 18
  },
  {
    id: 4,
    name: "Mousepad XXL RGB",
    slug: "mousepad-xxl-rgb",
    description: "Mousepad extra grande com iluminação RGB nas bordas e superfície otimizada para sensores ópticos.",
    image: "/images/gaming-gear.jpg",
    price: 15900,
    category: "Mousepad",
    brand: "Corsair",
    rating: 4,
    stock: 30
  },
  {
    id: 5,
    name: "Webcam Full HD Pro",
    slug: "webcam-full-hd-pro",
    description: "Webcam 1080p 60fps com foco automático, microfone integrado e correção de luz.",
    image: "/images/esports-equipment.jpg",
    price: 42900,
    category: "Webcam",
    brand: "Logitech",
    rating: 5,
    stock: 12
  },
  {
    id: 6,
    name: "Cadeira Gamer Ergonômica",
    slug: "cadeira-gamer-ergonomica",
    description: "Cadeira com design ergonômico, apoio lombar ajustável, reclinável até 180° e material respirável.",
    image: "/images/esports-equipment.jpg",
    price: 129900,
    category: "Cadeira",
    brand: "DXRacer",
    rating: 5,
    stock: 8
  }
];

export default function Mercado() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [priceRange, setPriceRange] = useState("all");

  const categories = ["all", "Teclado", "Mouse", "Headset", "Mousepad", "Webcam", "Cadeira"];
  const brands = ["all", "HyperX", "Logitech", "Razer", "Corsair", "DXRacer"];

  const filteredProducts = mockProducts.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesBrand = selectedBrand === "all" || product.brand === selectedBrand;
    
    let matchesPrice = true;
    if (priceRange === "low") matchesPrice = product.price < 30000;
    else if (priceRange === "medium") matchesPrice = product.price >= 30000 && product.price < 60000;
    else if (priceRange === "high") matchesPrice = product.price >= 60000;

    return matchesSearch && matchesCategory && matchesBrand && matchesPrice;
  });

  const formatPrice = (price: number) => {
    return `R$ ${(price / 100).toFixed(2).replace(".", ",")}`;
  };

  const handleAddToCart = (productName: string) => {
    toast.success(`${productName} adicionado ao carrinho!`);
  };

  const handleAddToFavorites = (productName: string) => {
    toast.success(`${productName} adicionado aos favoritos!`);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">
            <span className="text-gradient-primary">Mercado</span> Gamer
          </h1>
          <p className="text-muted-foreground text-lg">
            Encontre os melhores periféricos e equipamentos para seu setup
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Buscar produtos..."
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

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Categoria" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas Categorias</SelectItem>
                {categories.slice(1).map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedBrand} onValueChange={setSelectedBrand}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Marca" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas Marcas</SelectItem>
                {brands.slice(1).map((brand) => (
                  <SelectItem key={brand} value={brand}>
                    {brand}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={priceRange} onValueChange={setPriceRange}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Faixa de Preço" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Preços</SelectItem>
                <SelectItem value="low">Até R$ 300</SelectItem>
                <SelectItem value="medium">R$ 300 - R$ 600</SelectItem>
                <SelectItem value="high">Acima de R$ 600</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-sm text-muted-foreground">
            {filteredProducts.length} produto(s) encontrado(s)
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:border-primary/50 transition-all group">
              <CardContent className="p-0">
                {/* Product Image */}
                <div className="relative h-48 overflow-hidden bg-muted">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {product.stock < 10 && (
                    <Badge className="absolute top-2 right-2 bg-destructive">
                      Últimas unidades
                    </Badge>
                  )}
                  <Button
                    size="icon"
                    variant="secondary"
                    className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => handleAddToFavorites(product.name)}
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <Badge variant="outline" className="mb-2">
                        {product.category}
                      </Badge>
                      <h3 className="font-semibold text-lg line-clamp-1">
                        {product.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">{product.brand}</p>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                    {product.description}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < product.rating
                            ? "fill-yellow-500 text-yellow-500"
                            : "text-muted-foreground"
                        }`}
                      />
                    ))}
                    <span className="text-sm text-muted-foreground ml-1">
                      ({product.rating}.0)
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary">
                      {formatPrice(product.price)}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {product.stock} em estoque
                    </span>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="p-4 pt-0 gap-2">
                <Button
                  className="flex-1"
                  onClick={() => handleAddToCart(product.name)}
                >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Adicionar
                </Button>
                <Button variant="outline" size="icon">
                  <Heart className="h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              Nenhum produto encontrado com os filtros selecionados.
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("all");
                setSelectedBrand("all");
                setPriceRange("all");
              }}
            >
              Limpar Filtros
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
