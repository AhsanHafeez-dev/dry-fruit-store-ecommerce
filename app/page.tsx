import HeroSection from "@/components/HeroSection";
import ProductGrid from "@/components/ProductGrid";
import FeaturesSection from "@/components/FeaturesSection";
import { getProducts } from "@/lib/products";

export default async function Home() {
  const products = await getProducts();

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      <HeroSection />
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Featured Products
        </h2>
        <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
          Discover our premium selection of dry fruits, carefully sourced and 
          packed to preserve their natural goodness and flavor.
        </p>
        <ProductGrid products={products.slice(0, 8)} />
      </div>
      <FeaturesSection />
      <div className="container mx-auto px-4 py-12">
        <div className="bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl p-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Why Choose Our Dry Fruits?
          </h2>
          <p className="text-gray-700 text-lg mb-6 max-w-3xl mx-auto">
            We source only the finest quality dry fruits from trusted farmers. 
            Each product is carefully selected, cleaned, and packaged to ensure 
            maximum freshness and nutritional value.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-amber-600 text-2xl mb-3">🌱</div>
              <h3 className="font-bold text-gray-800 mb-2">100% Natural</h3>
              <p className="text-gray-600">No preservatives or artificial additives</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-amber-600 text-2xl mb-3">🚚</div>
              <h3 className="font-bold text-gray-800 mb-2">Free Shipping</h3>
              <p className="text-gray-600">On orders above $50</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-amber-600 text-2xl mb-3">💯</div>
              <h3 className="font-bold text-gray-800 mb-2">Quality Guarantee</h3>
              <p className="text-gray-600">30-day money back guarantee</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}