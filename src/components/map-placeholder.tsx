import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Map } from 'lucide-react';

export function MapPlaceholder() {
  const mapImage = PlaceHolderImages.find(
    (img) => img.id === 'map-background'
  );

  return (
    <Card className="relative flex h-full min-h-[400px] w-full items-center justify-center overflow-hidden lg:min-h-0">
      {mapImage && (
        <Image
          src={mapImage.imageUrl}
          alt="Map of Santa Cruz"
          layout="fill"
          objectFit="cover"
          className="opacity-20"
          data-ai-hint={mapImage.imageHint}
        />
      )}
      <div className="z-10 flex flex-col items-center gap-4 rounded-lg bg-background/80 p-6 text-center shadow-lg">
        <Map className="h-12 w-12 text-primary" />
        <div className="space-y-1">
            <h3 className="font-headline text-xl font-bold">Map Not Available</h3>
            <p className="text-sm text-muted-foreground">
            A map library is required for real-time taxi tracking.
            </p>
        </div>
        <div className="rounded-md bg-muted px-3 py-1 text-xs text-muted-foreground">
          <span className="font-semibold">To enable:</span> npm install @vis.gl/react-google-maps
        </div>
      </div>
    </Card>
  );
}
