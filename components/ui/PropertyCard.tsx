'use client';
import React from 'react';
import Link from 'next/link';
import { PropertyData } from '@/types/property';

interface PropertyCardProps {
  property: PropertyData;
  className?: string; // Optional custom classes for grid variations
}

export const PropertyCard = ({ property, className = "" }: PropertyCardProps) => {
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(property.price) + (property.type === 'rent' ? '/mes' : '');

  return (
    <Link href={`/propiedades/${property.slug}`} className={`block h-full ${className}`}>
      <article className={`bg-white rounded-xl overflow-hidden shadow-card hover:shadow-soft transition-all duration-300 group cursor-pointer h-full flex flex-col`}>
        <div className="relative aspect-[4/3] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            alt={property.title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
            src={property.images[0]} 
          />
          <button onClick={(e) => e.preventDefault()} className="absolute top-3 right-3 p-2 bg-white/90 rounded-full hover:bg-mosque hover:text-white transition-colors text-nordic-dark cursor-pointer z-10">
            <span className="material-icons text-lg">favorite_border</span>
          </button>
          {property.badge && (
            <div className={`absolute bottom-3 left-3 text-white text-xs font-bold px-2 py-1 rounded ${property.type === 'rent' ? 'bg-mosque/90' : 'bg-nordic-dark/90'}`}>
              {property.badge}
            </div>
          )}
        </div>

        <div className="p-4 flex flex-col flex-grow">
          <div className="flex justify-between items-baseline mb-2">
            <h3 className="font-bold text-lg text-nordic-dark">
              {formattedPrice}
            </h3>
          </div>
          
          <h4 className="text-nordic-dark font-medium truncate mb-1">
            {property.title}
          </h4>
          <p className="text-nordic-muted text-xs mb-4">
            {property.location}
          </p>
          
          <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100">
            <div className="flex items-center gap-1 text-nordic-muted text-xs">
              <span className="material-icons text-sm text-mosque/80">king_bed</span> {property.beds}
            </div>
            <div className="flex items-center gap-1 text-nordic-muted text-xs">
              <span className="material-icons text-sm text-mosque/80">bathtub</span> {property.baths}
            </div>
            <div className="flex items-center gap-1 text-nordic-muted text-xs">
              <span className="material-icons text-sm text-mosque/80">square_foot</span> {property.area}m²
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
};
