import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/home/Hero';
import ScenePlaces from '@/components/home/ScenePlaces';
import Advantages from '@/components/home/Advantages';
import CategoryShowcase from '@/components/home/CategoryShowcase';
import HomeProductShowcase from '@/components/home/HomeProductShowcase';
import CTASection from '@/components/home/CTASection';
import BuyerFAQ from '@/components/home/BuyerFAQ';
import Seo from '@/components/seo/Seo';
import { HOME_DESCRIPTION, HOME_TITLE, pageJsonLd } from '@/seo/site';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Seo title={HOME_TITLE} description={HOME_DESCRIPTION} path="/" jsonLd={pageJsonLd('home')} />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ScenePlaces />
        <CategoryShowcase />
        <HomeProductShowcase />
        <Advantages />
        <BuyerFAQ />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
