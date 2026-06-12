import React, { useState, useEffect } from 'react';
import api from '../api';

function Dashboard() {
  const [stats, setStats] = useState({ products: 0, customers: 0, orders: 0 });
  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const statsRes = await api.get('/stats/');
      setStats(statsRes.data);

      const productsRes = await api.get('/products/');
      const lowStock = productsRes.data.filter(p => p.stock_quantity < 10);
      setLowStockProducts(lowStock);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading dashboard...</div>;

  return (
    <div>
      <h2>Dashboard Overview</h2>
      <div className="grid grid-cols-3 mb-xl">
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

      <h2>Low Stock Products</h2>
      <div className="card">
        {lowStockProducts.length === 0 ? (
          <p>No products are currently low on stock.</p>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>SKU</th>
                  <th>Stock Quantity</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {lowStockProducts.map(p => (
                  <tr key={p.id}>
                    <td>{p.name}</td>
                    <td>{p.sku}</td>
                    <td style={{ color: p.stock_quantity === 0 ? 'var(--brand-danger)' : 'var(--brand-warning)' }}>
                      <strong>{p.stock_quantity}</strong>
                    </td>
                    <td>
                      {p.stock_quantity === 0 ? (
                        <span className="badge" style={{ backgroundColor: 'rgba(239, 68, 68, 0.2)', color: 'var(--brand-danger)' }}>Out of Stock</span>
                      ) : (
                        <span className="badge badge-warning">Low Stock</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
