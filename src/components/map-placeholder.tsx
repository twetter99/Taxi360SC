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
          alt="Mapa de Santa Cruz"
          layout="fill"
          objectFit="cover"
          className="opacity-20"
          data-ai-hint={mapImage.imageHint}
        />
      )}
      <div className="z-10 flex flex-col items-center gap-4 rounded-lg bg-background/80 p-6 text-center shadow-lg">
        <Map className="h-12 w-12 text-primary" />
        <div className="space-y-1">
            <h3 className="font-headline text-xl font-bold">Mapa no Disponible</h3>
            <p className="text-sm text-muted-foreground">
            Se requiere una biblioteca de mapas para el seguimiento de taxis en tiempo real.
            </p>
        </div>
        <div className="rounded-md bg-muted px-3 py-1 text-xs text-muted-foreground">
          <span className="font-semibold">Para habilitar:</span> npm install @vis.gl/react-google-maps
        </div>
      </div>
    </Card>
  );
}
