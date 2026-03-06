import Link from "next/link";

export default function HeroSection() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-amber-600 to-orange-500">
      <div className="container mx-auto px-4 py-20 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Premium Dry Fruits
            </h1>
            <p className="text-xl mb-8 text-amber-100">
              Nature&apos;s finest, delivered to your doorstep. Experience the 
              perfect blend of health and taste with our carefully selected dry fruits.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/products"
                className="bg-white text-amber-700 hover:bg-amber-50 px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 text-center"
              >
                Shop Now
              </Link>
              <Link
                href="/#categories"
                className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 text-center"
              >
                Explore Categories
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden shadow-2xl">
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1607664608695-45aaa6d621fc?w=1200&auto=format&fit=crop&q=80)',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden border-8 border-white shadow-xl">
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1602948750761-97ea79ee42ec?w=600&auto=format&fit=crop&q=80)',
                }}
              />
            </div>
            <div className="absolute -top-6 -right-6 w-24 h-24 md:w-36 md:h-36 rounded-full overflow-hidden border-8 border-white shadow-xl">
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1598110996285-54523b72be93?w=600&auto=format&fit=crop&q=80)',
                }}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent" />
    </div>
  );
}