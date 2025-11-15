import { Link } from 'react-router-dom';
import { FaShoppingBag, FaClock, FaTruck } from 'react-icons/fa';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-500 to-primary-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Delicious Food Delivered to Your Door
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-100">
            Order your favorite meals from the best restaurants in town
          </p>
          <Link to="/menu" className="inline-block bg-white text-primary-500 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition">
            Order Now
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="inline-block bg-primary-100 p-4 rounded-full mb-4">
                <FaShoppingBag className="text-4xl text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Wide Selection</h3>
              <p className="text-gray-600">
                Choose from hundreds of delicious dishes from various cuisines
              </p>
            </div>

            <div className="text-center p-6">
              <div className="inline-block bg-primary-100 p-4 rounded-full mb-4">
                <FaClock className="text-4xl text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">
                Get your food delivered hot and fresh in 30-45 minutes
              </p>
            </div>

            <div className="text-center p-6">
              <div className="inline-block bg-primary-100 p-4 rounded-full mb-4">
                <FaTruck className="text-4xl text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Live Tracking</h3>
              <p className="text-gray-600">
                Track your order in real-time from kitchen to your doorstep
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-50 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Order?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of satisfied customers enjoying delicious food
          </p>
          <Link to="/register" className="btn-primary mr-4">
            Get Started
          </Link>
          <Link to="/menu" className="btn-outline">
            Browse Menu
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
