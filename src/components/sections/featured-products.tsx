
import { Container } from '@/components/container';
import { ProductCard } from '@/components/product-card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import productsData from '@/app/lib/placeholder-images.json';

const { featuredProducts: products } = productsData;

export function FeaturedProductsSection() {
  return (
    <section id="products" className="py-16 lg:py-24 bg-background">
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">Discover Our Signature Aromas</h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-foreground/80">
            At RIVE KOORA, we blend premium botanicals with cutting-edge extraction techniques to create luxurious, nature-inspired products. Explore our range to discover exquisite floral absolutes, fragrant concretes, and therapeutic essentials.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.name} {...product} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="https://shop.rivekoora.com/" target="_blank" rel="noopener noreferrer">Shop Now</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
