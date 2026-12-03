import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import {
  ADDRESS_LINE,
  BRAND_NAME,
  CATEGORIES,
  CATALOG_PATH,
  CONTACT_NAME,
  EMAIL,
  FAQ_PATH,
  GUIDE_PATH,
  LEGAL_NAME,
  PHONE_DISPLAY,
  PHONE_TEL,
  categoryProductsPath,
} from '@/seo/site';

function FooterAnchor({ href, children }) {
  const className = 'hover:text-gold transition-colors';
  if (href.endsWith('.html')) return <a href={href} className={className}>{children}</a>;
  return <Link to={href} className={className}>{children}</Link>;
}

export default function Footer() {
  const pages = [
    ['Home', '/'],
    ['Products', '/products/'],
    ['About Us', '/about/'],
    ['Services', '/services/'],
    ['Buyer Guide', GUIDE_PATH],
    ['Wholesale FAQ', FAQ_PATH],
    ['Full text catalog', CATALOG_PATH],
    ['Contact', '/contact/'],
  ];

  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-1">
          <div className="font-playfair text-2xl font-bold mb-1">{BRAND_NAME}</div>
          <div className="text-gold text-xs tracking-widest uppercase mb-4 font-inter">Wholesale Supplier</div>
          <p className="text-white/60 text-sm leading-relaxed font-inter">
            B2B wholesale catalog of Christmas trees and holiday decorations from {LEGAL_NAME}. OEM/ODM, private label and export coordination from Guangzhou.
          </p>
        </div>

        <div>
          <p className="font-playfair text-lg font-semibold mb-4 text-gold">Quick Links</p>
          <ul className="space-y-2 text-sm text-white/70 font-inter">
            {pages.map(([label, path]) => (
              <li key={path}><FooterAnchor href={path}>{label}</FooterAnchor></li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-playfair text-lg font-semibold mb-4 text-gold">Collections</p>
          <ul className="space-y-2 text-sm text-white/70 font-inter">
            {CATEGORIES.map((category) => (
              <li key={category.name}>
                <Link to={categoryProductsPath(category.name)} className="hover:text-gold transition-colors">{category.name}</Link>
              </li>
            ))}
            <li><a href={CATALOG_PATH} className="hover:text-gold transition-colors">All 106 series</a></li>
          </ul>
        </div>

        <div>
          <p className="font-playfair text-lg font-semibold mb-4 text-gold">Contact Us</p>
          <div className="text-xs text-white/70 font-inter mb-4">
            <div className="text-white/80 font-semibold mb-3" translate="no">{LEGAL_NAME}</div>
          </div>
          <ul className="space-y-3 text-sm text-white/70 font-inter">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-gold mt-0.5 shrink-0" />
              <span>{ADDRESS_LINE}</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-gold shrink-0" />
              <a href={`mailto:${EMAIL}`} className="hover:text-gold transition-colors">{EMAIL}</a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-gold shrink-0" />
              <a href={`tel:${PHONE_TEL}`} className="hover:text-gold transition-colors">{PHONE_DISPLAY}</a>
            </li>
          </ul>
          <div className="mt-4 text-xs text-white/50 font-inter">
            <div>Contact: {CONTACT_NAME}</div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-white/40 font-inter">
          <span>© {new Date().getFullYear()} {BRAND_NAME} · Guangzhou, China. All rights reserved.</span>
          <span>Guangzhou, China · B2B Holiday Decorations</span>
        </div>
      </div>
    </footer>
  );
}
