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
        title: "Feedback Submitted!",
        description: "Thank you for helping us improve our service.",
    });
    handleClose();
  }

  return (
    <Dialog open={!!ride} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">Rate your ride</DialogTitle>
          <DialogDescription>
            Your feedback helps us improve the service for everyone.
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
            <p className='text-sm font-medium'>What went well?</p>
            <div className='flex flex-wrap gap-2'>
                {feedbackTags.map(tag => (
                    <Button key={tag} variant="outline" size="sm" className='rounded-full'>
                        {tag}
                    </Button>
                ))}
            </div>
          </div>
          <div className='space-y-2'>
            <Label htmlFor="comment">Additional comments</Label>
            <Textarea id="comment" placeholder="Tell us more about your experience..." />
          </div>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit}>Submit Rating</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
