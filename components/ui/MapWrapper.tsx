'use client';

import dynamic from 'next/dynamic';

const PropertyMap = dynamic(() => import('@/components/ui/PropertyMap'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-slate-100 animate-pulse flex items-center justify-center">Loading Map...</div>
});

export default function MapWrapper({ location }: { location?: string }) {
  return <PropertyMap location={location} />;
}
