import React, { useState, useEffect } from 'react';
import api from '../api';

function Dashboard() {
  const [stats, setStats] = useState({ products: 0, customers: 0, orders: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/stats/');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading dashboard...</div>;

  return (
    <div>
      <h2>Dashboard Overview</h2>
      <div className="grid grid-cols-3">
        <div className="card stat-card">
          <div className="form-label">Total Products</div>
          <div className="stat-value">{stats.products}</div>
        </div>
        <div className="card stat-card">
          <div className="form-label">Total Customers</div>
          <div className="stat-value">{stats.customers}</div>
        </div>
        <div className="card stat-card">
          <div className="form-label">Total Orders</div>
          <div className="stat-value">{stats.orders}</div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
