import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CTASection from '@/components/home/CTASection';
import Seo from '@/components/seo/Seo';
import { Link } from 'react-router-dom';
import { Palette, Package, ShieldCheck, Truck, Search, HandshakeIcon } from 'lucide-react';
import { CATALOG_PATH, GUIDE_PATH, SERVICES, SERVICES_DESCRIPTION, SERVICES_TITLE, SERVICE_STEPS, pageJsonLd } from '@/seo/site';

const ICONS = [Palette, Package, ShieldCheck, Truck, Search, HandshakeIcon];

export default function Services() {
  return (
    <div className="min-h-screen flex flex-col">
      <Seo title={SERVICES_TITLE} description={SERVICES_DESCRIPTION} path="/services/" jsonLd={pageJsonLd('services')} />
      <Navbar />

      <section className="bg-navy py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="text-gold font-inter text-sm font-semibold tracking-widest uppercase mb-3">What We Do</div>
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-4">B2B Export Services</h1>
            <p className="font-inter text-white/60 max-w-xl mx-auto">Catalog selection, OEM/ODM, packaging and export coordination for Christmas tree buyers. Price, MOQ and timing are confirmed per order.</p>
            <p className="font-inter text-sm text-white/55 mt-4"><a className="underline hover:text-gold" href={GUIDE_PATH}>Sourcing guide</a> · <a className="underline hover:text-gold" href={CATALOG_PATH}>Model catalog</a></p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, i) => {
              const Icon = ICONS[i];
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-xl border border-border p-8 hover:border-gold/40 hover:shadow-lg transition-all"
                >
                  <div className="w-14 h-14 bg-navy/5 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-gold" />
                  </div>
                  <h2 className="font-playfair text-xl font-bold text-navy mb-3">{service.title}</h2>
                  <p className="font-inter text-sm text-muted-foreground leading-relaxed mb-5">{service.description}</p>
                  <ul className="space-y-2">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-xs font-inter text-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-20 text-center">
            <div className="text-gold font-inter text-sm font-semibold tracking-widest uppercase mb-3">How It Works</div>
            <h2 className="font-playfair text-3xl font-bold text-navy mb-12">Simple 4-Step Process</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {SERVICE_STEPS.map(([num, title, desc]) => (
                <div key={num} className="text-center">
                  <div className="w-14 h-14 rounded-full bg-gold/10 border-2 border-gold/30 flex items-center justify-center mx-auto mb-4">
                    <span className="font-playfair text-lg font-bold text-gold">{num}</span>
                  </div>
                  <h3 className="font-inter font-semibold text-navy text-sm mb-2">{title}</h3>
                  <p className="font-inter text-xs text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="text-center mt-12">
            <Link to="/contact/" className="inline-flex items-center gap-2 bg-gold text-white font-inter font-semibold px-8 py-4 rounded-sm hover:bg-gold/90 transition-colors">
              Start Your Order Today
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
}
