import { Link } from 'react-router-dom';
import Seo from '@/components/seo/Seo';

export default function PageNotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-center px-6">
      <Seo title="Page not found | Christmas Tree House" description="That address is not a published page on the Christmas Tree House website." noindex />
      <div className="font-playfair text-8xl font-bold text-gold mb-4">404</div>
      <h1 className="font-playfair text-3xl font-bold text-navy mb-3">Page Not Found</h1>
      <p className="font-inter text-muted-foreground mb-8">The page you're looking for doesn't exist or has been moved.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link to="/" className="inline-flex items-center gap-2 bg-gold text-white font-inter font-semibold px-7 py-3.5 rounded-sm hover:bg-gold/90 transition-colors">
          Back to Home
        </Link>
        <a href="/christmas-tree-catalog.html" className="inline-flex items-center gap-2 border border-navy/20 text-navy font-inter font-semibold px-7 py-3.5 rounded-sm hover:border-gold">
          Browse the catalog
        </a>
      </div>
    </div>
  );
}
