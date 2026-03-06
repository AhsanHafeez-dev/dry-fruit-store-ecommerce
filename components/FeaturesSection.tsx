export default function FeaturesSection() {
  const features = [
    {
      icon: "🚚",
      title: "Fast Delivery",
      description: "Free shipping on orders above $50. Delivered within 2-3 business days.",
    },
    {
      icon: "💯",
      title: "Quality Guaranteed",
      description: "Every product is carefully selected and quality checked before shipping.",
    },
    {
      icon: "🌱",
      title: "100% Natural",
      description: "No preservatives, additives, or artificial flavors. Just pure goodness.",
    },
    {
      icon: "🔄",
      title: "Easy Returns",
      description: "30-day return policy if you're not satisfied with your purchase.",
    },
  ];

  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Why Shop With Us
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}