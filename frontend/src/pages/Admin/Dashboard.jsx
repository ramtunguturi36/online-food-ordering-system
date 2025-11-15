import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../../services/apiService';
import { FaUsers, FaShoppingBag, FaUtensils, FaRupeeSign } from 'react-icons/fa';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await adminService.getDashboardStats();
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary-500 mx-auto"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card bg-blue-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Users</p>
              <p className="text-3xl font-bold text-blue-600">{stats?.totalUsers || 0}</p>
            </div>
            <FaUsers className="text-4xl text-blue-600" />
          </div>
        </div>

        <div className="card bg-green-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Orders</p>
              <p className="text-3xl font-bold text-green-600">{stats?.totalOrders || 0}</p>
            </div>
            <FaShoppingBag className="text-4xl text-green-600" />
          </div>
        </div>

        <div className="card bg-purple-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Foods</p>
              <p className="text-3xl font-bold text-purple-600">{stats?.totalFoods || 0}</p>
            </div>
            <FaUtensils className="text-4xl text-purple-600" />
          </div>
        </div>

        <div className="card bg-orange-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Revenue</p>
              <p className="text-3xl font-bold text-orange-600">₹{stats?.totalRevenue || 0}</p>
            </div>
            <FaRupeeSign className="text-4xl text-orange-600" />
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Link to="/admin/foods" className="card hover:shadow-lg transition text-center">
          <FaUtensils className="text-4xl text-primary-500 mx-auto mb-3" />
          <h3 className="text-lg font-semibold">Manage Foods</h3>
        </Link>

        <Link to="/admin/orders" className="card hover:shadow-lg transition text-center">
          <FaShoppingBag className="text-4xl text-primary-500 mx-auto mb-3" />
          <h3 className="text-lg font-semibold">Manage Orders</h3>
        </Link>

        <Link to="/admin/users" className="card hover:shadow-lg transition text-center">
          <FaUsers className="text-4xl text-primary-500 mx-auto mb-3" />
          <h3 className="text-lg font-semibold">Manage Users</h3>
        </Link>

        <Link to="/admin/payments" className="card hover:shadow-lg transition text-center">
          <FaRupeeSign className="text-4xl text-primary-500 mx-auto mb-3" />
          <h3 className="text-lg font-semibold">Payments</h3>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
