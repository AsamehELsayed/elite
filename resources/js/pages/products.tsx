import { useState, FormEvent } from "react";
import { Link, router } from "@inertiajs/react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { GuestNav } from "@/components/GuestNav";
import { LazyImage } from "@/components/LazyImage";
import { Button } from "@/components/ui/button";
import { Pagination } from "@/components/Pagination";
import { AnimatedText } from "@/components/react-bits/AnimatedText";
import { BackgroundDots } from "@/components/react-bits/BackgroundGrid";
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
  category_id?: number;
  stock_quantity: number;
  images: string[];
  is_active: boolean;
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

interface ProductsProps {
  products: ProductsData;
  filters: {
    search?: string;
    category_id?: number;
  };
}

const Products = ({ products, filters }: ProductsProps) => {
  const [searchQuery, setSearchQuery] = useState(filters.search || "");

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    router.get(
      "/products",
      { search: searchQuery || undefined },
      { preserveState: true, preserveScroll: true }
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <GuestNav />

      <header className="relative border-b border-border bg-background overflow-hidden">
        <BackgroundDots />
        <div className="container mx-auto px-4 py-12 relative z-10">
          <ScrollReveal direction="up">
            <div className="flex items-center justify-between mb-6">
              <AnimatedText
                text="PRODUCTS"
                className="text-4xl font-bold tracking-tight"
                variant="slideIn"
                stagger={0.05}
              />
              <p className="text-sm text-muted-foreground">
                {products.total} {products.total === 1 ? "product" : "products"}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <form onSubmit={handleSearch} className="relative max-w-2xl">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search by name or description..."
                className="pl-10 backdrop-blur-sm bg-background/80"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>
          </ScrollReveal>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {products.data.length === 0 ? (
          <ScrollReveal direction="up">
            <div className="text-center py-20">
              <p className="text-muted-foreground">
                {searchQuery ? "No products found" : "No products available"}
              </p>
              {!searchQuery && (
                <Link href="/dashboard">
                  <Button className="mt-4">Add Products</Button>
                </Link>
              )}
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
                          <div className="flex items-center justify-between">
                            <p className="font-bold">
                              <GradientText colors={["from-primary", "via-primary", "to-primary/70"]}>
                                ${product.price}
                              </GradientText>
                            </p>
                            {product.category && (
                              <span className="text-xs text-muted-foreground">
                                {product.category.name}
                              </span>
                            )}
                          </div>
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

export default Products;

