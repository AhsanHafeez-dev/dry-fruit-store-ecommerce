import Link from "next/link";

export default function OrderSuccessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <div className="text-4xl">✅</div>
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              Order Confirmed!
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Thank you for your purchase. Your order has been successfully
              placed and is being processed.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-4 border border-gray-200 rounded-xl">
                <div className="text-2xl mb-2">📧</div>
                <h3 className="font-bold text-gray-800 mb-1">
                  Order Confirmation
                </h3>
                <p className="text-gray-600 text-sm">
                  Sent to your email within 5 minutes
                </p>
              </div>
              <div className="text-center p-4 border border-gray-200 rounded-xl">
                <div className="text-2xl mb-2">📦</div>
                <h3 className="font-bold text-gray-800 mb-1">
                  Order Processing
                </h3>
                <p className="text-gray-600 text-sm">
                  Will be shipped within 24 hours
                </p>
              </div>
              <div className="text-center p-4 border border-gray-200 rounded-xl">
                <div className="text-2xl mb-2">🚚</div>
                <h3 className="font-bold text-gray-800 mb-1">Delivery</h3>
                <p className="text-gray-600 text-sm">
                  Expected delivery: 2-3 business days
                </p>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Order Details
              </h2>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Order Number</span>
                  <span className="font-semibold">ORD-001234</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Order Date</span>
                  <span className="font-semibold">
                    {new Date().toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Amount</span>
                  <span className="font-bold text-amber-700">$42.97</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment Method</span>
                  <span className="font-semibold">Credit Card</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping Address</span>
                  <span className="font-semibold text-right">
                    123 Main St, Suite 100
                    <br />
                    San Francisco, CA 94107
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/orders"
              className="bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold py-3 px-8 rounded-lg hover:from-amber-600 hover:to-orange-600 transition-all"
            >
              View My Orders
            </Link>
            <Link
              href="/products"
              className="border-2 border-amber-500 text-amber-600 font-semibold py-3 px-8 rounded-lg hover:bg-amber-50 transition-all"
            >
              Continue Shopping
            </Link>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              Need Help?
            </h3>
            <p className="text-gray-600 mb-6">
              If you have any questions about your order, please contact our
              customer support team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="text-gray-700 hover:text-amber-600 font-medium"
              >
                Contact Support
              </Link>
              <Link
                href="/faq"
                className="text-gray-700 hover:text-amber-600 font-medium"
              >
                FAQ
              </Link>
              <Link
                href="/shipping"
                className="text-gray-700 hover:text-amber-600 font-medium"
              >
                Shipping Info
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}