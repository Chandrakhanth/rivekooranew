import Link from "next/link";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      {/* Background Video */}
      <iframe
        src="https://player.vimeo.com/video/1160786469?autoplay=1&muted=1&loop=1&background=1&byline=0&title=0"
        frameBorder="0"
        allow="autoplay; fullscreen"
        title="Rive Koora Brand Video"
        className="pointer-events-none"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          minWidth: "100vw",
          minHeight: "100vh",
          width: "177.77vh", // 16/9 aspect ratio for 100vh height
          height: "56.25vw", // 16/9 aspect ratio for 100vw width
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="relative z-10 flex h-full w-full items-center justify-center px-6 text-center">
        <div className="max-w-5xl">
          <h1
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
            style={{ textShadow: "2px 2px 8px rgba(0,0,0,0.5)" }}
          >
            <span className="block text-accent text-5xl sm:text-6xl md:text-7xl">
              RIVE KOORA
            </span>
            Mastery in Botanical Extracts
            <br />
            <span className="font-bold">
              Embrace Nature&apos;s Essence
            </span>
          </h1>

          <p
            className="mx-auto mt-6 max-w-2xl text-lg font-semibold leading-8 text-white/90 sm:text-xl"
            style={{ textShadow: "1px 1px 4px rgba(0,0,0,0.5)" }}
          >
            Discover the pure, natural aromas of Australia with RIVE KOORA,
            where each scent tells a story of unparalleled quality and natural
            brilliance. Handcrafted with love to bring tranquility and balance
            to your life.
          </p>

          <div className="mt-10">
            <Button
              asChild
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              <Link href="/our-scents">Explore Our Scents</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
