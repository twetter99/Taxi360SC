'use client';

import { BookingPanel } from '@/components/booking-panel';
import { MapPlaceholder } from '@/components/map-placeholder';

export default function BookPage() {
  return (
    <div className="grid h-full flex-1 grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <MapPlaceholder />
      </div>
      <div className="lg:col-span-1">
        <BookingPanel />
      </div>
    </div>
  );
}
