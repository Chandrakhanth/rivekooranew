
import React from 'react';
import Image from 'next/image';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Container } from '@/components/container';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const candleCollections = [
  {
    name: 'Sandalwood & Vanilla Bean',
    description: 'A warm, creamy blend of rich sandalwood and sweet vanilla bean, creating a comforting and sophisticated ambiance. Perfect for relaxing evenings.',
    image: 'https://picsum.photos/seed/candle1/600/600',
    alt: 'Sandalwood and Vanilla Bean Candle',
    hint: 'candle vanilla',
  },
  {
    name: 'Eucalyptus & Spearmint',
    description: 'An invigorating and refreshing aroma that combines the clean scent of eucalyptus with the crisp, cool notes of spearmint. Ideal for creating a spa-like atmosphere.',
    image: 'https://picsum.photos/seed/candle2/600/600',
    alt: 'Eucalyptus and Spearmint Candle',
    hint: 'candle mint',
  },
  {
    name: 'Australian Bushland',
    description: 'Journey through the outback with this earthy blend of eucalyptus, lemon myrtle, and pine. A scent that captures the essence of Australia\'s wild landscapes.',
    image: 'https://picsum.photos/seed/candle3/600/600',
    alt: 'Australian Bushland Candle',
    hint: 'candle forest',
  },
  {
    name: 'Jasmine & Pink Lotus',
    description: 'A delicate and exotic floral fragrance, blending the intoxicating sweetness of jasmine with the soft, spiritual notes of pink lotus. Creates a serene and romantic setting.',
    image: 'https://picsum.photos/seed/candle4/600/600',
    alt: 'Jasmine and Pink Lotus Candle',
    hint: 'candle floral',
  },
  {
    name: 'Lavender Organic',
    description: 'Promotes relaxation, reduces stress & anxiety, ideal for bedrooms & meditation spaces.',
    image: 'https://picsum.photos/seed/candle5/600/600',
    alt: 'Lavender Organic Candle',
    hint: 'candle lavender',
  },
  {
    name: 'Ginger',
    description: 'Energizing & uplifting, stimulates focus, great for study/work areas or cold weather ambience.',
    image: 'https://picsum.photos/seed/candle6/600/600',
    alt: 'Ginger Candle',
    hint: 'candle ginger',
  },
  {
    name: 'Lemon',
    description: 'Refreshes the air, improves mood & alertness, perfect for kitchens, bathrooms & daytime use.',
    image: 'https://picsum.photos/seed/candle7/600/600',
    alt: 'Lemon Candle',
    hint: 'candle lemon',
  },
  {
    name: 'Rose Geranium',
    description: 'Balances emotions, promotes harmony, great for living rooms or self-care rituals.',
    image: 'https://picsum.photos/seed/candle8/600/600',
    alt: 'Rose Geranium Candle',
    hint: 'candle rose',
  },
  {
    name: 'Fennel',
    description: 'Purifying, soothing digestion-related stress, creates a cozy & grounding environment.',
    image: 'https://picsum.photos/seed/candle9/600/600',
    alt: 'Fennel Candle',
    hint: 'candle fennel',
  },
  {
    name: 'Davana',
    description: 'Enhances meditation & spiritual focus, ideal for yoga studios or quiet spaces.',
    image: 'https://picsum.photos/seed/candle10/600/600',
    alt: 'Davana Candle',
    hint: 'candle davana',
  },
  {
    name: 'Rosemary',
    description: 'Boosts concentration, clears the mind, great for offices, study rooms & invigorating morning rituals.',
    image: 'https://picsum.photos/seed/candle11/600/600',
    alt: 'Rosemary Candle',
    hint: 'candle rosemary',
  },
  {
    name: 'Palmarosa',
    description: 'Uplifts mood, promotes calm and emotional balance, ideal for bedrooms, bathrooms, or self-care rituals.',
    image: 'https://picsum.photos/seed/candle12/600/600',
    alt: 'Palmarosa Candle',
    hint: 'candle palmarosa',
  },
];

const CandleCollectionsPage: React.FC = () => {
  return (
    <>
      <div className="flex flex-col min-h-screen bg-background font-sans">
        <Header />
        <main className="flex-grow">
          <section className="py-16 lg:py-24 bg-secondary/10">
            <Container>
              <div className="text-center mb-12 p-4">
                <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl md:text-6xl">
                  Our Candle Collections
                </h1>
                <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-foreground/80 sm:text-xl">
                  Illuminate your space with our hand-poured candles, crafted with natural waxes and infused with our signature essential oils and absolutes.
                </p>
              </div>
            </Container>
          </section>

          <section className="py-12 lg:py-16 bg-background">
            <Container className="max-w-screen-lg">
              <div className="flex flex-col gap-20">
                {candleCollections.map((candle, index) => (
                  <div key={candle.name} className={`flex flex-col lg:flex-row items-center text-center lg:text-left gap-10 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''} bg-card rounded-xl shadow-md overflow-hidden p-6`}>
                    <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-1/2 lg:h-auto overflow-hidden flex-shrink-0 group">
                      <Image
                        src={candle.image}
                        alt={candle.alt}
                        width={600}
                        height={600}
                        className="rounded-lg mx-auto object-cover w-full h-full group-hover:scale-105 transition-transform duration-300 ease-in-out"
                        data-ai-hint={candle.hint}
                      />
                    </div>

                    <div className="flex flex-col justify-center flex-grow">
                      <h2 className="text-2xl font-semibold text-primary mb-4">{candle.name}</h2>
                      <p className="text-foreground/80 leading-relaxed">{candle.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Container>
          </section>

          <section className="py-12 text-center bg-background border-t border-border/30">
            <Container>
              <p className="text-xl text-foreground/90 mb-6">
                  Interested in a custom scent or wholesale order?
              </p>
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="/#contact">Contact Our Specialists</Link>
              </Button>
            </Container>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default CandleCollectionsPage;
