import { useState } from "react";
import { Link, router } from "@inertiajs/react";
import { Search, X, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { LazyImage } from "@/components/LazyImage";
import { GuestNav } from "@/components/GuestNav";
import { Pagination } from "@/components/Pagination";
import { AnimatedLine } from "@/components/react-bits/AnimatedText";
import { BackgroundGrid, AnimatedGridPattern } from "@/components/react-bits/BackgroundGrid";
import { GradientText, ShimmerText } from "@/components/react-bits/GradientText";
import { ShinyButton } from "@/components/react-bits/ShinyButton";
import { ScrollReveal, StaggerChildren, StaggerItem } from "@/components/react-bits/ScrollReveal";
import { FloatingCard } from "@/components/react-bits/FloatingCard";

interface Category {
  id: number;
  name: string;
  description?: string;
  image?: string;
  is_active: boolean;
  products_count?: number;
}

interface Product {
  id: number;
  name: string;
  slug?: string;
  description?: string;
  price: string | number;
  stock_quantity: number;
  category_id?: number;
  is_active: boolean;
  images: string[];
  category?: Category;
}

interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

interface ProductsData {
  data: Product[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  links: PaginationLink[];
}

interface HomeProps {
  products: ProductsData;
  categories: Category[];
  filters: {
    search?: string;
    category_id?: number;
  };
}

const Index = ({ products, categories, filters }: HomeProps) => {
  const [searchQuery, setSearchQuery] = useState(filters.search || "");
  const [selectedCategory, setSelectedCategory] = useState<number | "all">(
    filters.category_id || "all"
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params: Record<string, string | number> = {};

    if (searchQuery) {
      params.search = searchQuery;
    }

    if (selectedCategory !== "all") {
      params.category_id = selectedCategory;
    }

    router.get("/", params, {
      preserveScroll: true,
      replace: true
    });
  };

  const handleCategoryChange = (categoryId: number | "all") => {
    setSelectedCategory(categoryId);

    const params: Record<string, string | number> = {};

    if (searchQuery) {
      params.search = searchQuery;
    }

    if (categoryId !== "all") {
      params.category_id = categoryId;
    }

    router.get("/", params, {
      preserveScroll: true,
      replace: true
    });
  };

  const clearSearch = () => {
    setSearchQuery("");
    const params: Record<string, string | number> = {};

    if (selectedCategory !== "all") {
      params.category_id = selectedCategory;
    }

    router.get("/", params, {
      preserveScroll: true,
      replace: true
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <GuestNav />

      {/* Hero Section */}
      <section className="relative border-b border-border bg-secondary/30 overflow-hidden">
        <AnimatedGridPattern />
        <div className="container mx-auto px-4 py-12 md:py-20 text-center relative z-10">
          <AnimatedLine delay={0.1}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6 rounded-full bg-primary/10 border border-primary/20">
              <Sparkles className="h-3 w-3 md:h-4 md:w-4 text-primary" />
              <span className="text-xs md:text-sm font-medium">
                <GradientText colors={["from-blue-600", "via-purple-600", "to-pink-600"]}>
                  New Arrivals Available
                </GradientText>
              </span>
            </div>
          </AnimatedLine>

          <div className="w-full mb-4 md:mb-6">
            <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">Elite</span>
          </div>

          <AnimatedLine delay={0.5}>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground mb-6 md:mb-8 max-w-2xl mx-auto px-4">
              Discover our curated collection of <ShimmerText>modern products</ShimmerText>
            </p>
          </AnimatedLine>

          <AnimatedLine delay={0.7}>
            <form onSubmit={handleSearch} className="max-w-xl mx-auto relative">
              <Search onClick={handleSearch} className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 h-4 w-4 md:h-5 md:w-5 text-muted-foreground"  />
              <Input
                placeholder="Search products..."
                className="pl-10 md:pl-12 pr-10 md:pr-12 h-10 md:h-12 text-sm md:text-base backdrop-blur-sm bg-background/50"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="h-4 w-4 md:h-5 md:w-5" />
                </button>
              )}
            </form>
          </AnimatedLine>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="border-b border-border bg-secondary/20">
          <div className="container mx-auto px-4 py-6 md:py-10">
            <ScrollReveal direction="up">
              <h2 className="text-lg md:text-xl font-bold tracking-tight mb-4 md:mb-6">
                <GradientText colors={["from-foreground", "via-foreground", "to-muted-foreground"]}>
                  SHOP BY CATEGORY
                </GradientText>
              </h2>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.2}>
              {/* Mobile: Wrapped Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:hidden gap-2">
                <ShinyButton
                  onClick={() => handleCategoryChange("all")}
                  className={`px-3 py-2 text-xs font-semibold transition-colors ${
                    selectedCategory === "all"
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "bg-background/60 hover:bg-background"
                  }`}
                >
                  All Products
                </ShinyButton>
                {categories.map((category) => (
                  <ShinyButton
                    key={category.id}
                    onClick={() => handleCategoryChange(category.id)}
                    className={`px-3 py-2 text-xs font-semibold transition-colors ${
                      selectedCategory === category.id
                        ? "bg-primary text-primary-foreground shadow-lg"
                        : "bg-background/60 hover:bg-background"
                    }`}
                  >
                    {category.name}
                  </ShinyButton>
                ))}
              </div>

              {/* Desktop: Horizontal Scroll */}
              <div className="hidden md:flex gap-3 lg:gap-4 overflow-x-auto pb-2 scrollbar-hide">
                <ShinyButton
                  onClick={() => handleCategoryChange("all")}
                  className={`whitespace-nowrap px-6 py-2.5 text-sm font-semibold transition-colors ${
                    selectedCategory === "all"
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "bg-background/60 hover:bg-background"
                  }`}
                >
                  All Products
                </ShinyButton>
                {categories.map((category) => (
                  <ShinyButton
                    key={category.id}
                    onClick={() => handleCategoryChange(category.id)}
                    className={`whitespace-nowrap px-6 py-2.5 text-sm font-semibold transition-colors ${
                      selectedCategory === category.id
                        ? "bg-primary text-primary-foreground shadow-lg"
                        : "bg-background/60 hover:bg-background"
                    }`}
                  >
                    {category.name}
                  </ShinyButton>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* Featured Products */}
      <section className="py-8 md:py-16 relative">
        <BackgroundGrid size={60} fade={true} />
        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal direction="up">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 md:mb-8">
              <div>
                <h2 className="text-lg md:text-2xl font-bold tracking-tight">
                  <GradientText colors={["from-foreground", "via-foreground", "to-muted-foreground"]}>
                    FEATURED PRODUCTS
                  </GradientText>
                </h2>
                {searchQuery && (
                  <p className="text-xs md:text-sm text-muted-foreground mt-2">
                    Showing results for "{searchQuery}"
                  </p>
                )}
              </div>
              <div className="flex items-center gap-3 md:gap-4 w-full sm:w-auto justify-between sm:justify-end">
                <p className="text-xs md:text-sm text-muted-foreground">
                  {products.total} {products.total === 1 ? "product" : "products"}
                </p>
                <Link href="/products">
                  <ShinyButton className="bg-secondary hover:bg-secondary/80 px-4 py-2 text-xs md:text-sm font-semibold">
                    View All
                  </ShinyButton>
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {products.data.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground">
                {searchQuery
                  ? `No products found for "${searchQuery}"`
                  : "No products available"
                }
              </p>
              {searchQuery && (
                <Button variant="outline" onClick={clearSearch} className="mt-4">
                  Clear Search
                </Button>
              )}
            </div>
          ) : (
            <>
              <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
                {products.data.map((product) => (
                  <StaggerItem key={product.id}>
                    <Link
                      href={`/product/${product.slug || product.id}`}
                      className="block h-full"
                    >
                      <FloatingCard className="h-full" intensity={5}>
                        <div className="space-y-3 h-full flex flex-col">
                          <LazyImage
                            src={product.images?.[0] || "/placeholder.svg"}
                            alt={product.name}
                            className="transition-transform duration-300"
                          />
                          <div className="space-y-1 flex-1">
                            <h3 className="font-medium line-clamp-1">{product.name}</h3>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {product.description}
                            </p>
                            <p className="font-bold">
                              <GradientText colors={["from-primary", "via-primary", "to-primary/70"]}>
                                ${product.price}
                              </GradientText>
                            </p>
                          </div>
                        </div>
                      </FloatingCard>
                    </Link>
                  </StaggerItem>
                ))}
              </StaggerChildren>

              {/* Pagination */}
              {products.last_page > 1 && (
                <ScrollReveal direction="up">
                  <Pagination links={products.links} />
                </ScrollReveal>
              )}
            </>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="container mx-auto px-4 py-6 md:py-8">
          <div className="text-center text-xs md:text-sm text-muted-foreground">
            <p>© 2024 STORE. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;

