'use client';

import { BookingPanel } from '@/components/booking-panel';
import { MapPlaceholder } from '@/components/map-placeholder';

export default function BookPage() {
  return (
    <div className="flex h-full flex-col gap-4">
      <div className="h-80">
        <MapPlaceholder />
      </div>
      <div className="flex-1">
        <BookingPanel />
      </div>
    </div>
  );
}
