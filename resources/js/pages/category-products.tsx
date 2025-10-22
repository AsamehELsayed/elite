import { useState, FormEvent } from "react";
import { Link, router } from "@inertiajs/react";
import { Input } from "@/components/ui/input";
import { Search, ArrowLeft } from "lucide-react";
import { GuestNav } from "@/components/GuestNav";
import { LazyImage } from "@/components/LazyImage";
import { Button } from "@/components/ui/button";
import { Pagination } from "@/components/Pagination";
import { AnimatedLine } from "@/components/react-bits/AnimatedText";
import { BackgroundGrid } from "@/components/react-bits/BackgroundGrid";
import { GradientText } from "@/components/react-bits/GradientText";
import { ScrollReveal, StaggerChildren, StaggerItem } from "@/components/react-bits/ScrollReveal";
import { FloatingCard } from "@/components/react-bits/FloatingCard";

interface Category {
  id: number;
  name: string;
  description?: string;
  image?: string;
  is_active: boolean;
}

interface Product {
  id: number;
  name: string;
  slug?: string;
  price: string | number;
  description?: string;
  stock_quantity: number;
  images: string[];
  is_active: boolean;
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

interface CategoryProductsProps {
  category: Category;
  products: ProductsData;
  filters: {
    search?: string;
  };
}

const CategoryProducts = ({
  category,
  products,
  filters,
}: CategoryProductsProps) => {
  const [searchQuery, setSearchQuery] = useState(filters.search || "");

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    router.get(
      `/category/${category.id}`,
      { search: searchQuery || undefined },
      { preserveState: true, preserveScroll: true }
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <GuestNav />

      <header className="relative border-b border-border bg-secondary/20 overflow-hidden">
        <BackgroundGrid size={60} fade={true} />
        <div className="container mx-auto px-4 py-12 relative z-10">
          <AnimatedLine delay={0}>
            <Link
              href="/categories"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Categories
            </Link>
          </AnimatedLine>

          <div className="flex items-start gap-6 mb-6">
            {category.image && (
              <ScrollReveal direction="left">
                <div className="hidden md:block w-32 h-32 rounded-lg overflow-hidden flex-shrink-0 border-2 border-primary/20">
                  <LazyImage
                    src={category.image}
                    alt={category.name}
                    aspectRatio="aspect-square"
                  />
                </div>
              </ScrollReveal>
            )}
            <ScrollReveal direction="right" className="flex-1">
              <div>
                <h1 className="text-4xl font-bold tracking-tight mb-2">
                  <GradientText colors={["from-foreground", "to-foreground/70"]}>
                    {category.name}
                  </GradientText>
                </h1>
                {category.description && (
                  <p className="text-muted-foreground text-lg">{category.description}</p>
                )}
                <p className="text-sm font-medium mt-3 px-3 py-1 rounded-full bg-primary/10 text-primary inline-block">
                  {products.total} {products.total === 1 ? "product" : "products"}
                </p>
              </div>
            </ScrollReveal>
          </div>

          <AnimatedLine delay={0.3}>
            <form onSubmit={handleSearch} className="relative max-w-2xl">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search products in this category..."
                className="pl-10 backdrop-blur-sm bg-background/80"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>
          </AnimatedLine>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {products.data.length === 0 ? (
          <ScrollReveal direction="up">
            <div className="text-center py-20">
              <p className="text-muted-foreground">
                {searchQuery
                  ? "No products found in this category"
                  : "No products available in this category"}
              </p>
            </div>
          </ScrollReveal>
        ) : (
          <>
            <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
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
                          {product.description && (
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {product.description}
                            </p>
                          )}
                          <p className="font-bold">
                            <GradientText colors={["from-primary", "via-primary", "to-primary/70"]}>
                              ${product.price}
                            </GradientText>
                          </p>
                          {product.stock_quantity === 0 && (
                            <p className="text-xs text-destructive">Out of stock</p>
                          )}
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
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2024 STORE. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CategoryProducts;

