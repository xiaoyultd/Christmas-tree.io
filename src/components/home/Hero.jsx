import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <section className="bg-[#f6f1ea]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 pt-12 lg:pt-16">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-16 items-end mb-8 lg:mb-10">
          <div>
            <div className="flex items-center gap-2 text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-5"><MapPin className="w-4 h-4" /> Guangzhou · China</div>
            <h1 className="font-playfair text-5xl md:text-6xl xl:text-7xl font-bold leading-[1.02] text-navy">Christmas trees<br /><span className="text-gold">built for retail.</span></h1>
          </div>
          <div>
            <p className="font-inter text-navy/70 text-base md:text-lg leading-8 mb-6">A wholesale catalog for importers, distributors, retailers and project buyers. The photographs below show where those buyers place trees. The 106 series, with sizes and materials, are in the catalog.</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/products/" className="inline-flex items-center gap-2 bg-gold text-white font-semibold px-7 py-4 rounded-md hover:bg-gold/90">Explore the full catalog <ArrowRight className="w-4 h-4" /></Link>
              <Link to="/contact/" className="inline-flex items-center gap-2 border border-navy/20 text-navy font-semibold px-7 py-4 rounded-md hover:border-gold hover:text-gold">Request a quotation</Link>
            </div>
          </div>
        </div>
        <figure>
          <img
            src="/scenes/home.webp"
            alt="Full Christmas tree with warm lights in a bright living room, beside a sofa and a window"
            className="w-full aspect-[4/3] object-cover rounded-[2rem]"
          />
          <figcaption className="mt-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 font-inter">
            <span className="text-navy font-semibold">In the living room</span>
            <span className="text-sm text-navy/60">A full tree in the main room of a home.</span>
          </figcaption>
        </figure>
        <div className="grid grid-cols-3 gap-5 border-t border-navy/10 mt-8 py-8 max-w-xl">
          <div><div className="font-playfair text-2xl font-bold text-navy">106</div><div className="text-[11px] text-navy/50 mt-1">Product series</div></div>
          <div><div className="font-playfair text-2xl font-bold text-navy">4</div><div className="text-[11px] text-navy/50 mt-1">Core collections</div></div>
          <div><div className="font-playfair text-2xl font-bold text-navy">OEM</div><div className="text-[11px] text-navy/50 mt-1">Private label support</div></div>
        </div>
      </div>
    </section>
  );
}
