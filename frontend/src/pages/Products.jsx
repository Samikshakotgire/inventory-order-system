import React, { useState, useEffect } from 'react';
import api from '../api';

function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', price: '', sku: '', stock_quantity: '' });
  const [editingId, setEditingId] = useState(null);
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

  const handleEdit = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      description: product.description || '',
      price: product.price,
      sku: product.sku,
      stock_quantity: product.stock_quantity
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await api.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to delete product');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const payload = {
        ...form,
        price: parseFloat(form.price),
        stock_quantity: parseInt(form.stock_quantity, 10)
      };

      if (editingId) {
        await api.put(`/products/${editingId}`, payload);
      } else {
        await api.post('/products/', payload);
      }

      setEditingId(null);
      setForm({ name: '', description: '', price: '', sku: '', stock_quantity: '' });
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to save product');
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm({ name: '', description: '', price: '', sku: '', stock_quantity: '' });
  };

  return (
    <div>
      <div className="flex flex-between mb-lg">
        <h2>Products</h2>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="grid grid-cols-2">
        <div className="card">
          <h3>{editingId ? 'Edit Product' : 'Add New Product'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Name</label>
              <input className="form-control" name="name" value={form.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">SKU</label>
              <input className="form-control" name="sku" value={form.sku} onChange={handleChange} required disabled={!!editingId} />
            </div>
            <div className="form-group">
              <label className="form-label">Price</label>
              <input type="number" step="0.01" className="form-control" name="price" value={form.price} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Stock Quantity</label>
              <input type="number" min="0" className="form-control" name="stock_quantity" value={form.stock_quantity} onChange={handleChange} required />
            </div>
            <div className="flex gap-md">
              <button type="submit" className="btn btn-primary">{editingId ? 'Update' : 'Save'}</button>
              {editingId && <button type="button" className="btn" style={{backgroundColor: 'var(--bg-accent)', color: 'white'}} onClick={handleCancelEdit}>Cancel</button>}
            </div>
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
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id}>
                    <td>{p.name}</td>
                    <td>{p.sku}</td>
                    <td>${p.price.toFixed(2)}</td>
                    <td>{p.stock_quantity}</td>
                    <td>
                      <button onClick={() => handleEdit(p)} style={{background: 'none', border: 'none', color: 'var(--brand-primary)', cursor: 'pointer', marginRight: '10px'}}>Edit</button>
                      <button onClick={() => handleDelete(p.id)} style={{background: 'none', border: 'none', color: 'var(--brand-danger)', cursor: 'pointer'}}>Delete</button>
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

export default Products;
