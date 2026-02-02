import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/container';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute z-0 top-0 left-0 w-full h-full">
        <iframe
          src="https://player.vimeo.com/video/1160786469?autoplay=1&muted=1&loop=1&background=1&byline=0&title=0"
          className="absolute top-1/2 left-1/2 w-auto min-w-full min-h-full -translate-x-1/2 -translate-y-1/2"
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          loading="lazy"
          title="Rive Koora Brand Video"
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <Container className="relative z-10 text-center animate-fade-in-up">
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl" style={{textShadow: '2px 2px 8px rgba(0,0,0,0.5)'}}>
          <span className="text-accent text-5xl sm:text-6xl md:text-7xl drop-shadow-lg">RIVE KOORA</span> <br/>Mastery in Botanical Extracts  <br />
                <span className="text-white font-bold">Embrace Nature&apos;s Essence</span>
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg leading-8 text-white/90 font-semibold sm:text-xl" style={{textShadow: '1px 1px 4px rgba(0,0,0,0.5)'}}>
          Discover the pure, natural aromas of Australia with RIVE KOORA, where each scent tells a story of unparalleled quality and natural brilliance. Handcrafted with love to bring tranquility and balance to your life.
        </p>
        <div className="mt-10">
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="/our-scents">Explore Our Scents</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
