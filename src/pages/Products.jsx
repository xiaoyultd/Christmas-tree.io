import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FeaturedProductsSection from '@/components/products/FeaturedProductsSection';
import Seo from '@/components/seo/Seo';
import { CATALOG_PATH, CATEGORIES, PRODUCTS_DESCRIPTION, PRODUCTS_TITLE, categoryProductsPath, pageJsonLd } from '@/seo/site';

export default function Products() {
  return (
    <div className="min-h-screen flex flex-col">
      <Seo title={PRODUCTS_TITLE} description={PRODUCTS_DESCRIPTION} path="/products/" jsonLd={pageJsonLd('products')} />
      <Navbar />

      {/* Header */}
      <section className="bg-[#f6f1ea] py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-14 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="order-2 lg:order-1">
            <div className="text-gold font-inter text-sm font-semibold tracking-widest uppercase mb-3">Our Catalog</div>
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-navy mb-4">Wholesale Christmas Tree Catalog</h1>
            <p className="font-inter text-navy/70 max-w-xl">Browse all 106 Christmas tree series across luxury, green, snow-flocked and tabletop collections. Filter by collection or search by model, then request a quotation.</p>
            <p className="font-inter text-sm text-navy/60 mt-4"><a className="underline hover:text-gold" href={CATALOG_PATH}>View the full model list with sizes and materials</a></p>
            <div className="mt-8 flex flex-col sm:flex-row items-start gap-3">
              <a href="#catalog-selection" className="inline-flex items-center justify-center rounded-lg bg-gold px-6 py-3 font-inter text-sm font-semibold text-white hover:bg-gold/90">Browse All 106 Series</a>
              <Link to="/contact/?product=Full%20106-Series%20Christmas%20Tree%20Catalog" className="inline-flex items-center justify-center rounded-lg border border-navy/20 px-6 py-3 font-inter text-sm font-semibold text-navy hover:border-gold hover:text-gold">Request Full Catalog</Link>
            </div>
          </motion.div>
          <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
            {CATEGORIES.map((category) => (
              <Link key={category.name} to={categoryProductsPath(category.name)} className="group block">
                <img src={category.image} alt={category.name} className="w-full aspect-square object-cover rounded-[1.25rem]" />
                <span className="mt-2 block font-inter text-sm font-semibold text-navy group-hover:text-gold">{category.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-white">
        <div className="max-w-6xl mx-auto px-6 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[['106', 'Product series'], ['4', 'Core collections'], ['OEM / ODM', 'Private label ready'], ['Export', 'Market support']].map(([value, label]) => (
            <div key={label}><div className="font-playfair text-2xl font-bold text-navy">{value}</div><div className="mt-1 font-inter text-xs text-muted-foreground">{label}</div></div>
          ))}
        </div>
      </section>

      <main className="flex-1 bg-background">
        <FeaturedProductsSection />
      </main>

      <Footer />
    </div>
  );
}
