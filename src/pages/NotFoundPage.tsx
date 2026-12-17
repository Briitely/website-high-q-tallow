import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Gift, Home } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { SHOP_URL } from '../config/shop';

const GIFT_SETS_URL = `${SHOP_URL}product-category/bundles_special/`;

// Unknown paths still get a 200 from the server (the site is a single-page
// app), so tell search engines not to index this page. Google's guidance for
// avoiding soft 404s in single-page apps:
// https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
function useNoIndex() {
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.appendChild(meta);

    const previousTitle = document.title;
    document.title = 'Page not found | High Q Bison Tallow';

    return () => {
      meta.remove();
      document.title = previousTitle;
    };
  }, []);
}

export default function NotFoundPage() {
  useNoIndex();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      <main className="flex-1 bg-cream flex items-center pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="font-body text-xs md:text-sm font-semibold tracking-[0.2em] uppercase text-deep-plum/60">
            404 · Page not found
          </p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-deep-plum leading-tight mt-4">
            This page wandered off the range.
          </h1>
          <p className="font-body text-base md:text-lg text-olive-earth/80 mt-6 max-w-xl mx-auto leading-relaxed">
            The page you're looking for doesn't exist, or it has moved. Everything
            else is right where we left it, including our holiday gift sets.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <a
              href={GIFT_SETS_URL}
              className="inline-flex items-center gap-2 bg-deep-plum hover:bg-deep-plum-light text-white font-body text-sm font-semibold px-8 py-3.5 rounded-[10px] transition-all duration-300 hover:shadow-xl hover:shadow-deep-plum/20"
            >
              <Gift size={16} />
              Shop the Gift Sets
            </a>
            <Link
              to="/"
              className="inline-flex items-center gap-2 border-2 border-deep-plum/30 hover:border-deep-plum text-deep-plum font-body text-sm font-semibold px-8 py-3.5 rounded-[10px] transition-all duration-300 hover:bg-deep-plum/5"
            >
              <Home size={16} />
              Back to Home
            </Link>
          </div>
          <p className="font-body text-sm text-olive-earth/70 mt-10">
            Looking for something specific? Try{' '}
            <Link to="/products" className="underline underline-offset-4 hover:text-deep-plum">
              our products
            </Link>{' '}
            or{' '}
            <Link to="/where-to-buy" className="underline underline-offset-4 hover:text-deep-plum">
              where to buy
            </Link>
            .
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
