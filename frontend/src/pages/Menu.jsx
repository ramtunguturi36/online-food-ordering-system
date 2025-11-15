import { useState, useEffect } from 'react';
import { foodService } from '../services/apiService';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaPlus, FaSearch } from 'react-icons/fa';

const Menu = () => {
  const [foods, setFoods] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    isVegetarian: false,
    sort: ''
  });

  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchCategories();
    fetchFoods();
  }, [selectedCategory, searchQuery, filters]);

  const fetchCategories = async () => {
    try {
      const response = await foodService.getCategories();
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchFoods = async () => {
    try {
      setLoading(true);
      const params = {
        category: selectedCategory,
        search: searchQuery,
        isAvailable: true,
        ...filters
      };
      const response = await foodService.getAllFoods(params);
      setFoods(response.data);
    } catch (error) {
      toast.error('Failed to load menu');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (foodId) => {
    if (!user) {
      toast.error('Please login to add items to cart');
      navigate('/login');
      return;
    }
    addToCart(foodId, 1);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">Our Menu</h1>

      {/* Search and Filters */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          {/* Search */}
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search for food..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-10"
            />
            <FaSearch className="absolute left-3 top-4 text-gray-400" />
          </div>

          {/* Sort */}
          <select
            value={filters.sort}
            onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
            className="input-field"
          >
            <option value="">Sort By</option>
            <option value="price_low">Price: Low to High</option>
            <option value="price_high">Price: High to Low</option>
            <option value="rating">Rating</option>
          </select>

          {/* Vegetarian Filter */}
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.isVegetarian}
              onChange={(e) => setFilters({ ...filters, isVegetarian: e.target.checked })}
              className="w-5 h-5 text-primary-500"
            />
            <span>Vegetarian Only</span>
          </label>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory('')}
            className={`px-4 py-2 rounded-full font-medium transition ${
              selectedCategory === ''
                ? 'bg-primary-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full font-medium transition ${
                selectedCategory === category
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Food Grid */}
      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary-500 mx-auto"></div>
        </div>
      ) : foods.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-xl text-gray-600">No items found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {foods.map((food) => (
            <div key={food._id} className="card hover:shadow-xl transition">
              <img
                src={food.image.url}
                alt={food.name}
                className="w-full h-48 object-cover rounded-t-lg mb-4"
              />
              <div className="space-y-2">
                <div className="flex items-start justify-between">
                  <h3 className="text-lg font-semibold">{food.name}</h3>
                  {food.isVegetarian && (
                    <span className="badge bg-green-100 text-green-700">🌱 Veg</span>
                  )}
                </div>
                <p className="text-gray-600 text-sm line-clamp-2">{food.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary-500">
                    ₹{food.price}
                  </span>
                  <button
                    onClick={() => handleAddToCart(food._id)}
                    className="bg-primary-500 text-white p-2 rounded-full hover:bg-primary-600 transition"
                  >
                    <FaPlus />
                  </button>
                </div>
                {food.preparationTime && (
                  <p className="text-xs text-gray-500">⏱️ {food.preparationTime} mins</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Menu;
