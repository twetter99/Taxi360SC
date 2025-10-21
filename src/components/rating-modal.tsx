'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from './ui/button';
import { Ride } from '@/lib/types';
import { useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Textarea } from './ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Label } from './ui/label';

interface RatingModalProps {
  ride: Ride | null;
  onClose: () => void;
}

const feedbackTags = ['Amable', 'Rápido', 'Vehículo limpio', 'Buena conversación', 'Seguro'];

export function RatingModal({ ride, onClose }: RatingModalProps) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const { toast } = useToast();

  const handleClose = () => {
    setRating(0);
    setHoverRating(0);
    onClose();
  };

  const handleSubmit = () => {
    toast({
        title: "¡Comentario Enviado!",
        description: "Gracias por ayudarnos a mejorar nuestro servicio.",
    });
    handleClose();
  }

  return (
    <Dialog open={!!ride} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">Califica tu viaje</DialogTitle>
          <DialogDescription>
            Tus comentarios nos ayudan a mejorar el servicio para todos.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-6">
          <div className="flex justify-center space-x-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={cn(
                  'w-8 h-8 cursor-pointer transition-colors',
                  (hoverRating || rating) >= star
                    ? 'text-primary fill-primary'
                    : 'text-muted-foreground/50'
                )}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
              />
            ))}
          </div>
          <div className='space-y-2'>
            <p className='text-sm font-medium'>¿Qué salió bien?</p>
            <div className='flex flex-wrap gap-2'>
                {feedbackTags.map(tag => (
                    <Button key={tag} variant="outline" size="sm" className='rounded-full'>
                        {tag}
                    </Button>
                ))}
            </div>
          </div>
          <div className='space-y-2'>
            <Label htmlFor="comment">Comentarios adicionales</Label>
            <Textarea id="comment" placeholder="Cuéntanos más sobre tu experiencia..." />
          </div>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={handleClose}>Cancelar</Button>
          <Button onClick={handleSubmit}>Enviar Calificación</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
