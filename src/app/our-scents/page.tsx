
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Container } from '@/components/container';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Slider from 'react-slick';
import productsData from '@/app/lib/placeholder-images.json';

const { ourScents: products } = productsData;

export default function OurScentsPage() {
  const mainSliderSettings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 800,
    fade: false, 
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    appendDots: (dots: React.ReactNode) => (
      <div className="!bottom-[-50px]">
        <ul className="m-0"> {dots} </ul>
      </div>
    ),
    customPaging: () => (
      <div className="h-2 w-2 rounded-full bg-primary/50 transition-colors duration-300 slick-active:!bg-primary" />
    ),
  };

  return (
    <div className="flex flex-col min-h-screen bg-background our-scents-page font-sans">
      <Header />
      <main className="flex-grow pt-20">
        <section className="py-16 lg:py-24 bg-secondary/10">
          <Container>
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl md:text-6xl">
                Discover Our Extracts
              </h1>
              <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-foreground/80 sm:text-xl">
              Rive Koora specializes in crafting premium floral extracts using only the freshest, highest-quality flowers and cutting-edge extraction technologies. Browse our curated inventory below.
              </p>
            </div>
          </Container>
        </section>

        <section className="py-12 lg:py-16 bg-background relative our-scents-slider-section">
          <Container className="max-w-screen-lg">
            <Slider {...mainSliderSettings}>
              {products.map((product, index) => (
                <div key={index} className="our-scents-slide px-0 md:px-4">
                  <div className="bg-card rounded-xl shadow-lg overflow-hidden lg:flex lg:min-h-[550px] lg:max-h-[600px]">
                    <div className="lg:w-1/2 relative h-80 lg:h-auto group overflow-hidden">
                      <Image
                        src={product.imageUrl}
                        alt={product.alt}
                        fill
                        sizes="(max-width: 1023px) 100vw, 50vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out"
                        data-ai-hint={product.imageHint}
                      />
                    </div>
                    <div className="lg:w-1/2 p-8 md:p-8 lg:p-12 flex flex-col justify-center">
                      <h2 className="text-2xl md:text-3xl font-semibold text-primary mb-4">{product.name}</h2>
                      <div className="text-foreground/80 leading-relaxed text-sm md:text-base overflow-y-auto max-h-[250px] md:max-h-[300px] lg:max-h-[400px] custom-scrollbar pr-2">
                        <p>{product.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </Container>
        </section>
        
        <section className="py-12 text-center bg-background border-t border-border/30">
            <Container>
                <p className="text-xl text-foreground/90 mb-6">
                    Looking for something specific or have a custom requirement?
                </p>
                <div className="flex flex-wrap justify-center items-center gap-4">
                    <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                        <Link href="/#contact">
                            Contact Our Specialists <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </Button>
                    <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                        <Link href="https://shop.rivekoora.com/" target="_blank" rel="noopener noreferrer">
                            Shop Now
                        </Link>
                    </Button>
                </div>
            </Container>
        </section>
      </main>
      <Footer />
    </div>
 );
}
