import React, { useState, useEffect } from 'react';
import api from '../api';

function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', price: '', sku: '', stock_quantity: '' });
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await api.get('/products/');
      setProducts(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await api.post('/products/', {
        ...form,
        price: parseFloat(form.price),
        stock_quantity: parseInt(form.stock_quantity, 10)
      });
      setForm({ name: '', description: '', price: '', sku: '', stock_quantity: '' });
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to add product');
    }
  };

  return (
    <div>
      <div className="flex flex-between mb-lg">
        <h2>Products</h2>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="grid grid-cols-2">
        <div className="card">
          <h3>Add New Product</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Name</label>
              <input className="form-control" name="name" value={form.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">SKU</label>
              <input className="form-control" name="sku" value={form.sku} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Price</label>
              <input type="number" step="0.01" className="form-control" name="price" value={form.price} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Stock Quantity</label>
              <input type="number" className="form-control" name="stock_quantity" value={form.stock_quantity} onChange={handleChange} required />
            </div>
            <button type="submit" className="btn btn-primary">Save Product</button>
          </form>
        </div>

        <div className="card">
          <h3>Product List</h3>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>SKU</th>
                  <th>Price</th>
                  <th>Stock</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id}>
                    <td>{p.name}</td>
                    <td>{p.sku}</td>
                    <td>${p.price.toFixed(2)}</td>
                    <td>{p.stock_quantity}</td>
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

export default Products;
