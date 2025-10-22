import { Link } from "@inertiajs/react";
import { GuestNav } from "@/components/GuestNav";
import { LazyImage } from "@/components/LazyImage";
import { Button } from "@/components/ui/button";
import { Pagination } from "@/components/Pagination";
import { AnimatedText, AnimatedLine } from "@/components/react-bits/AnimatedText";
import { BackgroundGrid } from "@/components/react-bits/BackgroundGrid";
import { GradientText } from "@/components/react-bits/GradientText";
import { ScrollReveal, StaggerChildren, StaggerItem } from "@/components/react-bits/ScrollReveal";
import { AnimatedCard } from "@/components/react-bits/FloatingCard";

interface Category {
  id: number;
  name: string;
  slug?: string;
  description?: string;
  image?: string;
  is_active: boolean;
  products_count?: number;
}

interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

interface CategoriesData {
  data: Category[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  links: PaginationLink[];
}

interface CategoriesProps {
  categories: CategoriesData;
}

const Categories = ({ categories }: CategoriesProps) => {
  return (
    <div className="min-h-screen bg-background">
      <GuestNav />

      <header className="relative border-b border-border bg-secondary/20 overflow-hidden">
        <BackgroundGrid size={50} fade={true} />
        <div className="container mx-auto px-4 py-16 text-center relative z-10">
          <AnimatedText
            text="CATEGORIES"
            className="text-5xl font-bold tracking-tight mb-4"
            variant="scale"
            stagger={0.08}
          />
          <AnimatedLine delay={0.5}>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Browse our collection by category
            </p>
          </AnimatedLine>
          <AnimatedLine delay={0.7}>
            <p className="text-sm text-muted-foreground mt-4">
              <GradientText colors={["from-primary", "via-primary", "to-primary/70"]}>
                {categories.total} {categories.total === 1 ? "category" : "categories"}
              </GradientText>
            </p>
          </AnimatedLine>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {categories.data.length === 0 ? (
          <ScrollReveal direction="up">
            <div className="text-center py-20">
              <p className="text-muted-foreground">No categories available</p>
              <Link href="/dashboard">
                <Button className="mt-4">Add Categories</Button>
              </Link>
            </div>
          </ScrollReveal>
        ) : (
          <>
            <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
              {categories.data.map((category, index) => (
                <StaggerItem key={category.id}>
                  <Link
                    href={`/category/${category.slug || category.id}`}
                    className="block h-full"
                  >
                    <AnimatedCard delay={index * 0.05} className="h-full">
                      <div className="space-y-4 h-full flex flex-col">
                        <div className="overflow-hidden rounded-lg">
                          <LazyImage
                            src={category.image || "/placeholder.svg"}
                            alt={category.name}
                            className="transition-transform duration-500 hover:scale-110"
                            aspectRatio="aspect-[4/3]"
                          />
                        </div>
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center justify-between">
                            <h3 className="text-2xl font-bold tracking-tight">
                              <GradientText colors={["from-foreground", "to-foreground/70"]}>
                                {category.name}
                              </GradientText>
                            </h3>
                            {category.products_count !== undefined && (
                              <span className="text-sm font-medium px-3 py-1 rounded-full bg-primary/10 text-primary">
                                {category.products_count}
                              </span>
                            )}
                          </div>
                          {category.description && (
                            <p className="text-muted-foreground line-clamp-2">
                              {category.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </AnimatedCard>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerChildren>

            {/* Pagination */}
            {categories.last_page > 1 && (
              <ScrollReveal direction="up">
                <Pagination links={categories.links} />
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

export default Categories;

