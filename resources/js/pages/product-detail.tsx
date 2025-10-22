import { useState } from "react";
import { Link } from "@inertiajs/react";
import { ArrowLeft, ShoppingCart, Package, Truck } from "lucide-react";
import { GuestNav } from "@/components/GuestNav";
import { LazyImage } from "@/components/LazyImage";
import { Button } from "@/components/ui/button";
import { AnimatedLine } from "@/components/react-bits/AnimatedText";
import { BackgroundGrid } from "@/components/react-bits/BackgroundGrid";
import { GradientText } from "@/components/react-bits/GradientText";
import { ScrollReveal, StaggerChildren, StaggerItem } from "@/components/react-bits/ScrollReveal";
import { FloatingCard } from "@/components/react-bits/FloatingCard";
import { ShinyButton, PulseButton } from "@/components/react-bits/ShinyButton";
import { motion, AnimatePresence } from "framer-motion";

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
  category?: Category;
}

interface ProductDetailProps {
  product: Product;
  relatedProducts: Product[];
}

const ProductDetail = ({ product, relatedProducts }: ProductDetailProps) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const images = product.images && product.images.length > 0 ? product.images : ["/placeholder.svg"];

  return (
    <div className="min-h-screen bg-background">
      <GuestNav />

      <main className="container mx-auto px-4 py-8">
        <AnimatedLine delay={0}>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Products
          </Link>
        </AnimatedLine>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Images */}
          <ScrollReveal direction="left">
            <div className="space-y-4">
              <div className="relative aspect-square rounded-lg overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedImage}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full"
                  >
                    <LazyImage
                      src={images[selectedImage]}
                      alt={product.name}
                      className="w-full h-full"
                      aspectRatio="aspect-square"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-4">
                  {images.map((image, index) => (
                    <motion.button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                        selectedImage === index
                          ? "border-primary"
                          : "border-transparent hover:border-border"
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <LazyImage
                        src={image}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full"
                        aspectRatio="aspect-square"
                      />
                    </motion.button>
                  ))}
                </div>
              )}
            </div>
          </ScrollReveal>

          {/* Details */}
          <ScrollReveal direction="right">
            <div className="space-y-6">
              {product.category && (
                <AnimatedLine delay={0.1}>
                  <Link
                    href={`/category/${product.category.id}`}
                    className="inline-block px-3 py-1 text-sm rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                  >
                    {product.category.name}
                  </Link>
                </AnimatedLine>
              )}

              <AnimatedLine delay={0.2}>
                <div>
                  <h1 className="text-4xl font-bold tracking-tight mb-4">
                    {product.name}
                  </h1>
                  <p className="text-3xl font-bold">
                    <GradientText colors={["from-primary", "via-primary", "to-primary/70"]}>
                      ${product.price}
                    </GradientText>
                  </p>
                </div>
              </AnimatedLine>

              {product.description && (
                <AnimatedLine delay={0.3}>
                  <div className="p-4 rounded-lg bg-secondary/50 backdrop-blur-sm">
                    <h2 className="text-sm font-semibold mb-2 uppercase tracking-wide">
                      Description
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </AnimatedLine>
              )}

              <AnimatedLine delay={0.4}>
                <div className="space-y-3 p-4 rounded-lg border border-border">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <Package className="h-4 w-4" />
                      Availability:
                    </span>
                    <span
                      className={
                        product.stock_quantity > 0
                          ? "text-green-600 font-medium"
                          : "text-destructive font-medium"
                      }
                    >
                      {product.stock_quantity > 0
                        ? `${product.stock_quantity} in stock`
                        : "Out of stock"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Truck className="h-4 w-4" />
                    <span>Free shipping on orders over $50</span>
                  </div>
                </div>
              </AnimatedLine>

              <AnimatedLine delay={0.5}>
                <div className="pt-6 space-y-4">
                  {product.stock_quantity > 0 ? (
                    <PulseButton
                      onClick={() => {}}
                      className="w-full h-12 px-6 bg-primary text-primary-foreground"
                    >
                      <ShoppingCart className="h-5 w-5 mr-2" />
                      Add to Cart
                    </PulseButton>
                  ) : (
                    <Button
                      size="lg"
                      className="w-full"
                      disabled
                    >
                      Out of Stock
                    </Button>
                  )}
                </div>
              </AnimatedLine>
            </div>
          </ScrollReveal>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="relative border-t border-border pt-16">
            <BackgroundGrid size={80} fade={true} className="opacity-30" />
            <div className="relative z-10">
              <ScrollReveal direction="up">
                <h2 className="text-2xl font-bold tracking-tight mb-8">
                  <GradientText colors={["from-foreground", "via-foreground", "to-muted-foreground"]}>
                    YOU MAY ALSO LIKE
                  </GradientText>
                </h2>
              </ScrollReveal>
              <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((relatedProduct) => (
                  <StaggerItem key={relatedProduct.id}>
                    <Link
                      href={`/product/${relatedProduct.slug || relatedProduct.id}`}
                      className="block h-full"
                    >
                      <FloatingCard className="h-full" intensity={5}>
                        <div className="space-y-3">
                          <LazyImage
                            src={relatedProduct.images?.[0] || "/placeholder.svg"}
                            alt={relatedProduct.name}
                            className="transition-transform duration-300"
                          />
                          <div className="space-y-1">
                            <h3 className="font-medium line-clamp-1">
                              {relatedProduct.name}
                            </h3>
                            <p className="font-bold">
                              <GradientText colors={["from-primary", "via-primary", "to-primary/70"]}>
                                ${relatedProduct.price}
                              </GradientText>
                            </p>
                          </div>
                        </div>
                      </FloatingCard>
                    </Link>
                  </StaggerItem>
                ))}
              </StaggerChildren>
            </div>
          </section>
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

export default ProductDetail;

