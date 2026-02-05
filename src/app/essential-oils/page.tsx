
import React from 'react';
import Image from 'next/image';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Container } from '@/components/container';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import productsData from '@/app/lib/placeholder-images.json';

const { essentialOils } = productsData;

const EssentialOilsPage: React.FC = () => {
  return (
    <>
      <div className="flex flex-col min-h-screen bg-background essential-oils-page font-sans">
        <Header />
        <main className="flex-grow pt-20">
          <section className="py-16 lg:py-24 bg-secondary/10">
            <Container>
              <div className="text-center mb-12 p-4">
                <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl md:text-6xl">
                  Our Essential Oil Collection
                </h1>
                <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-foreground/80 sm:text-xl">
                  Discover our pure and potent essential oils, sourced and extracted with the highest quality standards. Explore our collection below.
                </p>
              </div>
            </Container>
          </section>

          <section className="py-12 lg:py-16 bg-background">
            <Container className="max-w-screen-lg">
              <div className="flex flex-col gap-16">
                {essentialOils.map((oil, index) => (
                  <div key={oil.name} className={`group flex flex-col lg:flex-row items-center text-center lg:text-left gap-10 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''} bg-card rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden p-6 border border-border/20`}>
                    <div className="relative w-full max-w-sm mx-auto lg:mx-0 lg:w-1/2 lg:max-w-none aspect-square overflow-hidden flex-shrink-0 rounded-lg">
                      <Image
                        src={oil.image}
                        alt={oil.alt}
                        fill
                        sizes="(max-width: 1023px) 100vw, 50vw"
                        className="object-contain group-hover:scale-105 transition-transform duration-300"
                        data-ai-hint={oil.hint}
                      />
                    </div>

                    <div className="flex flex-col justify-center flex-grow">
                      <h2 className="text-2xl font-semibold mb-2 text-primary">{oil.name}</h2>
                      <p className="text-foreground/80 mb-4">{oil.description}</p>
                      <div className="text-sm text-muted-foreground space-y-1">
                        {oil.botanicalName && <p><strong>Botanical Name:</strong> {oil.botanicalName}</p>}
                        {oil.origin && <p><strong>Origin:</strong> {oil.origin}</p>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Container>
          </section>

          <section className="py-12 text-center bg-background border-t border-border/30">
            <Container>
              <p className="text-xl text-foreground/90 mb-6">
                Looking for something specific or have a custom requirement?
              </p>
              <div className="flex flex-wrap justify-center items-center gap-4">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Link href="/#contact">Contact Our Specialists</Link>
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
    </>
  );
}
export default EssentialOilsPage;
