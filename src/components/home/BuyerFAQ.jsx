import { CATALOG_PATH, EMAIL, FAQ_PATH, GUIDE_PATH, HOME_FAQS } from '@/seo/site';

export default function BuyerFAQ() {
  return (
    <section className="py-24 bg-white" aria-labelledby="buyer-faq-title">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="text-gold font-inter text-sm font-semibold tracking-widest uppercase mb-3">Buyer Questions</div>
          <h2 id="buyer-faq-title" className="font-playfair text-3xl md:text-4xl font-bold text-navy">Wholesale Christmas Decorations FAQ</h2>
          <p className="font-inter text-muted-foreground mt-4">Clear answers for importers, distributors, retailers and project buyers.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {HOME_FAQS.map(({ question, answer }) => (
            <article key={question} className="border border-border rounded-lg p-6 bg-background">
              <h3 className="font-playfair text-xl font-semibold text-navy mb-3">{question}</h3>
              <p className="font-inter text-sm leading-7 text-muted-foreground">{answer}</p>
            </article>
          ))}
        </div>
        <p className="font-inter text-sm text-center text-muted-foreground mt-10">
          Need a model-specific answer? Email <a className="text-gold underline" href={`mailto:${EMAIL}`}>{EMAIL}</a> with product, quantity, destination and delivery date.
        </p>
        <p className="font-inter text-sm text-center text-muted-foreground mt-3">
          <a className="text-gold underline" href={FAQ_PATH}>Read the full buyer FAQ</a>
          {' · '}
          <a className="text-gold underline" href={GUIDE_PATH}>Sourcing guide</a>
          {' · '}
          <a className="text-gold underline" href={CATALOG_PATH}>Full model catalog</a>
        </p>
      </div>
    </section>
  );
}
