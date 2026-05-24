import storeCategories, { featuredProducts } from '../constants/storeCategories.js';
import StoreCategoryCard from '../components/cards/StoreCategoryCard.jsx';
import Footer from '../components/layout/Footer.jsx';
import Navbar from '../components/layout/Navbar.jsx';
import { formatPrice } from '../utils/formatters.js';

export default function Store() {
  return (
    <>
      <Navbar />
      <main>
        <section className="store-section" data-theme="light">
          <div className="section-shell">
            <div className="store-intro">
              <p className="section-label section-label-dark">STORE</p>
              <h1>Performance gear for every way you move.</h1>
              <p>Clean silhouettes, breathable fabrics, and equipment that belongs in your daily routine.</p>
            </div>
            <div className="store-grid">
              {storeCategories.map((category) => (
                <StoreCategoryCard key={category.name} category={category} />
              ))}
            </div>
            <div className="product-strip">
              {featuredProducts.map((product) => (
                <article key={product.name}>
                  <span>{product.name}</span>
                  <strong>{formatPrice(product.price)}</strong>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
