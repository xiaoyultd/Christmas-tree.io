import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CATALOG_PATH, CATEGORIES, categoryProductsPath } from '@/seo/site';

export default function CategoryShowcase() {
  return (
    <section className="py-20 md:py-28 bg-[#f6f1ea]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[0.75fr_1.25fr] gap-10 items-end mb-14">
          <div><div className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4">The complete collection</div><h2 className="text-4xl md:text-5xl font-bold text-navy leading-tight">Four ranges.<br />One focused catalog.</h2></div>
          <p className="text-muted-foreground leading-7 max-w-2xl lg:ml-auto">Instead of a generic product list, the catalog is organized around how buyers source: premium decorated programs, commercial green trees, winter flocked ranges and compact tabletop products.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {CATEGORIES.map((category, index) => (
            <motion.article key={category.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="bg-white rounded-[2rem] overflow-hidden">
              <Link to={categoryProductsPath(category.name)} className="block">
                <img src={category.image} alt={category.name} className="w-full aspect-square object-cover" />
              </Link>
              <div className="p-7 md:p-9">
                <div className="text-gold text-xs font-bold tracking-widest uppercase mb-3">{category.count} series</div>
                <h3 className="text-3xl font-bold text-navy mb-3">{category.name}</h3>
                <p className="text-sm text-muted-foreground leading-6 max-w-lg mb-5">{category.copy}</p>
                <Link to={categoryProductsPath(category.name)} className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold">Browse collection <ArrowUpRight className="w-4 h-4" /></Link>
              </div>
            </motion.article>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted-foreground">Prefer a plain list of every model? <a className="text-gold underline" href={CATALOG_PATH}>Browse the full text catalog</a>.</p>
      </div>
    </section>
  );
}
