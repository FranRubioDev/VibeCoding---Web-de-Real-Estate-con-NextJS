import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import MapWrapper from '@/components/ui/MapWrapper';
import { PropertyGallery } from '@/components/ui/PropertyGallery';
import { getPropertyBySlug } from '@/lib/properties';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const property = await getPropertyBySlug(p.slug);
  
  if (!property) return { title: 'Propiedad no encontrada' };

  return {
    title: `${property.title} | LuxeEstate`,
    description: `Propiedad en ${property.location} por ${property.price}`,
    openGraph: {
      images: property.images.slice(0, 1),
    }
  };
}

export default async function PropertyPage({ params }: Props) {
  const p = await params;
  const property = await getPropertyBySlug(p.slug);

  if (!property) {
    notFound();
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
        
        {/* Left Column: Gallery */}
        <div className="lg:col-span-8 space-y-4">
          <PropertyGallery images={property.images} title={property.title} badge={property.badge} />
        </div>

        {/* Right Column: Key Details */}
        <div className="lg:col-span-4 relative">
          <div className="sticky top-28 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-mosque/5">
              <div className="mb-4">
                <h1 className="text-4xl font-display font-light text-nordic-dark mb-2">
                  {new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'USD',
                    maximumFractionDigits: 0,
                  }).format(property.price)}{property.type === 'rent' ? '/mes' : ''}
                </h1>
                <p className="text-nordic-dark/60 font-medium flex items-center gap-1">
                  <span className="material-icons text-mosque text-sm">location_on</span>
                  {property.location}
                </p>
              </div>
              <div className="h-px bg-slate-100 my-6"></div>
              <div className="flex items-center gap-4 mb-6">
                <Image 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4TxUmdQRb2VMjuaNxLEwLorv_dgHzoET2_wL5toSvew6nhtziaR3DX-U69DBN7J74yO6oKokpw8tqEFutJf13MeXghCy7FwZuAxnoJel6FYcKeCRUVinpZtrNnkZvXd-MY5_2MAtRD7JP5BieHixfCaeAPW04jm-y-nvF3HIrwcZ_HRDk_MrNP5WiPV3u9zNrEgM-SQoWGh4xLVSV444aZAbVl03mjjsW5WBpIeodCyqJxprTDp6Q157D06VxcdUSCf-l9UKQT-w" 
                  alt="Agent" 
                  width={56} height={56} 
                  className="rounded-full object-cover border-2 border-white shadow-sm"
                />
                <div>
                  <h3 className="font-semibold text-nordic-dark">Sarah Jenkins</h3>
                  <div className="flex items-center gap-1 text-xs text-mosque font-medium">
                    <span className="material-icons text-[14px]">star</span>
                    <span>Top Rated Agent</span>
                  </div>
                </div>
                <div className="ml-auto flex gap-2">
                  <button className="p-2 rounded-full bg-mosque/10 text-mosque hover:bg-mosque hover:text-white transition-colors">
                    <span className="material-icons text-sm">chat</span>
                  </button>
                  <button className="p-2 rounded-full bg-mosque/10 text-mosque hover:bg-mosque hover:text-white transition-colors">
                    <span className="material-icons text-sm">call</span>
                  </button>
                </div>
              </div>
              <div className="space-y-3">
                <button className="w-full bg-mosque hover:bg-primary-hover text-white py-4 px-6 rounded-lg font-medium transition-all shadow-lg shadow-mosque/20 flex items-center justify-center gap-2 group cursor-pointer">
                  <span className="material-icons text-xl group-hover:scale-110 transition-transform">calendar_today</span>
                  Schedule Visit
                </button>
                <button className="w-full bg-transparent border border-nordic-dark/10 hover:border-mosque text-nordic-dark/80 hover:text-mosque py-4 px-6 rounded-lg font-medium transition-all flex items-center justify-center gap-2 cursor-pointer">
                  <span className="material-icons text-xl">mail_outline</span>
                  Contact Agent
                </button>
              </div>
            </div>
            
            <div className="bg-white p-2 rounded-xl shadow-sm border border-mosque/5">
              <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-slate-100 z-0">
                <MapWrapper location={property.location} />
              </div>
            </div>
          </div>
        </div>

        {/* Feature Sections below */}
        <div className="lg:col-span-8 lg:row-start-2 lg:-mt-8 space-y-8 pb-12 z-10 relative">
          <div className="bg-white p-8 rounded-xl shadow-sm border border-mosque/5">
            <h2 className="text-lg font-semibold mb-6 text-nordic-dark">Property Features</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 rounded-lg border border-mosque/10">
                <span className="material-icons text-mosque text-2xl mb-2">square_foot</span>
                <span className="text-xl font-bold text-nordic-dark">{property.area}</span>
                <span className="text-xs uppercase tracking-wider text-nordic-dark/50">Square Meters</span>
              </div>
              <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 rounded-lg border border-mosque/10">
                <span className="material-icons text-mosque text-2xl mb-2">bed</span>
                <span className="text-xl font-bold text-nordic-dark">{property.beds}</span>
                <span className="text-xs uppercase tracking-wider text-nordic-dark/50">Bedrooms</span>
              </div>
              <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 rounded-lg border border-mosque/10">
                <span className="material-icons text-mosque text-2xl mb-2">shower</span>
                <span className="text-xl font-bold text-nordic-dark">{property.baths}</span>
                <span className="text-xs uppercase tracking-wider text-nordic-dark/50">Bathrooms</span>
              </div>
              <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 rounded-lg border border-mosque/10">
                <span className="material-icons text-mosque text-2xl mb-2">directions_car</span>
                <span className="text-xl font-bold text-nordic-dark">2</span>
                <span className="text-xs uppercase tracking-wider text-nordic-dark/50">Garage</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm border border-mosque/5">
            <h2 className="text-lg font-semibold mb-4 text-nordic-dark">About this home</h2>
            <div className="prose prose-slate max-w-none text-nordic-dark/70 leading-relaxed">
              <p className="mb-4">
                Experience modern luxury in {property.title} located in {property.location}. Designed with an emphasis on indoor-outdoor living, the residence features pristine finishes and natural light.
              </p>
              <p>
                The open-concept kitchen is equipped with top-of-the-line appliances and custom cabinetry. Retreat to the primary suite, a sanctuary of relaxation.
              </p>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
