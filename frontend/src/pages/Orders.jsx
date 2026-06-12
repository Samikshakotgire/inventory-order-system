import React, { useState, useEffect } from 'react';
import api from '../api';

function Orders() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  
  const [form, setForm] = useState({ customer_id: '', product_id: '', quantity: '' });
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrders();
    fetchDropdownData();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await api.get('/orders/');
      setOrders(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchDropdownData = async () => {
    try {
      const [prodRes, custRes] = await Promise.all([
        api.get('/products/'),
        api.get('/customers/')
      ]);
      setProducts(prodRes.data);
      setCustomers(custRes.data);
    } catch (err) {
      console.error('Error fetching dropdowns', err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to cancel and delete this order?")) return;
    try {
      await api.delete(`/orders/${id}`);
      fetchOrders();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to delete order');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await api.post('/orders/', {
        customer_id: parseInt(form.customer_id, 10),
        product_id: parseInt(form.product_id, 10),
        quantity: parseInt(form.quantity, 10)
      });
      setForm({ customer_id: '', product_id: '', quantity: '' });
      fetchOrders();
      fetchDropdownData();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to place order');
    }
  };

  return (
    <div>
      <div className="flex flex-between mb-lg">
        <h2>Orders</h2>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="grid grid-cols-2">
        <div className="card">
          <h3>Create New Order</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Customer</label>
              <select className="form-control" name="customer_id" value={form.customer_id} onChange={handleChange} required>
                <option value="">Select a Customer</option>
                {customers.map(c => <option key={c.id} value={c.id}>{c.name} ({c.email})</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Product</label>
              <select className="form-control" name="product_id" value={form.product_id} onChange={handleChange} required>
                <option value="">Select a Product</option>
                {products.map(p => <option key={p.id} value={p.id}>{p.name} - Stock: {p.stock_quantity} - ${p.price}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Quantity</label>
              <input type="number" min="1" className="form-control" name="quantity" value={form.quantity} onChange={handleChange} required />
            </div>
            <button type="submit" className="btn btn-primary">Place Order</button>
          </form>
        </div>

        <div className="card">
          <h3>Order History</h3>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Qty</th>
                  <th>Total Amount</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(o => (
                  <tr key={o.id}>
                    <td>#{o.id}</td>
                    <td>{o.customer.name}</td>
                    <td>{o.product.name}</td>
                    <td>{o.quantity}</td>
                    <td>${o.total_amount ? o.total_amount.toFixed(2) : '0.00'}</td>
                    <td><span className="badge badge-success">{o.status}</span></td>
                    <td>
                      <button onClick={() => handleDelete(o.id)} style={{background: 'none', border: 'none', color: 'var(--brand-danger)', cursor: 'pointer'}}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Orders;
