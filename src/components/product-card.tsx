import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface ProductCardProps {
  name: string;
  description: string;
  imageUrl: string;
  imageHint?: string;
  link?: string;
}

export function ProductCard({ name, description, imageUrl, imageHint = "product", link }: ProductCardProps) {
  const cardContent = (
    <Card className="h-full flex flex-col overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 bg-card group">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={imageUrl}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          data-ai-hint={imageHint}
        />
      </div>
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-primary leading-snug">
          {name}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <CardDescription className="line-clamp-4 text-base text-foreground/80">
          {description}
        </CardDescription>
      </CardContent>
      <div className="p-6 pt-0 mt-auto">
        <Button variant="link" className="p-0 text-accent">
          Learn More <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </Card>
  );

  return link ? <Link href={link} className="h-full flex flex-col">{cardContent}</Link> : cardContent;
}
