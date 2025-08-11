import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_URL = 'http://localhost:5000/api';

  // Fetch all items
  const fetchItems = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/items`);
      setItems(response.data);
    } catch (error) {
      console.error('Error fetching items:', error);
      alert('Error loading items');
    } finally {
      setLoading(false);
    }
  };

  // Load items on component mount
  useEffect(() => {
    fetchItems();
  }, []);

  // Handle form input changes
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Add new item
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newItem = {
        ...formData,
        price: parseFloat(formData.price)
      };
      
      if (editingId) {
        // Update existing item
        await axios.put(`${API_URL}/items/${editingId}`, newItem);
        setEditingId(null);
      } else {
        // Add new item
        await axios.post(`${API_URL}/items`, newItem);
      }
      
      // Reset form and refresh items
      setFormData({ name: '', description: '', price: '', category: '' });
      fetchItems();
    } catch (error) {
      console.error('Error saving item:', error);
      alert('Error saving item');
    }
  };

  // Start editing an item
  const handleEdit = (item) => {
    setEditingId(item._id);
    setFormData({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      category: item.category
    });
  };

  // Cancel editing
  const handleCancel = () => {
    setEditingId(null);
    setFormData({ name: '', description: '', price: '', category: '' });
  };

  // Delete item
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await axios.delete(`${API_URL}/items/${id}`);
        fetchItems();
      } catch (error) {
        console.error('Error deleting item:', error);
        alert('Error deleting item');
      }
    }
  };

  return (
    <div className="App">
      <div className="container">
        <h1>✨ Simple CRUD App</h1>
        <p className="subtitle">Database: Crud | Collection: crudapp</p>
        
        {/* Form Section */}
        <div className="form-section">
          <h2>{editingId ? '✏️ Edit Item' : '➕ Add New Item'}</h2>
          <form onSubmit={handleSubmit} className="form">
            <div className="form-group">
              <label>Name:</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="Enter item name..."
              />
            </div>
            
            <div className="form-group">
              <label>Description:</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
                placeholder="Enter item description..."
              />
            </div>
            
            <div className="form-group">
              <label>Price:</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                required
                step="0.01"
                placeholder="Enter price..."
              />
            </div>
            
            <div className="form-group">
              <label>Category:</label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
                placeholder="Enter category..."
              />
            </div>
            
            <div className="form-buttons">
              <button type="submit" className="btn btn-primary">
                {editingId ? '🔄 Update Item' : '➕ Add Item'}
              </button>
              {editingId && (
                <button type="button" onClick={handleCancel} className="btn btn-secondary">
                  ❌ Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Items List Section */}
        <div className="items-section">
          <h2>📋 Items List</h2>
          {loading ? (
            <p className="loading">Loading items...</p>
          ) : items.length === 0 ? (
            <p className="empty-state">No items found. Add some items above! 🚀</p>
          ) : (
            <div className="items-table">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Description</th>
                    <th>Price</th>
                    <th>Category</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item._id}>
                      <td><strong>{item.name}</strong></td>
                      <td>{item.description}</td>
                      <td className="price">${item.price}</td>
                      <td><span className="category">{item.category}</span></td>
                      <td className="actions">
                        <button
                          onClick={() => handleEdit(item)}
                          className="btn btn-small btn-edit"
                        >
                          ✏️ Edit
                        </button>
                        <button
                          onClick={() => handleDelete(item._id)}
                          className="btn btn-small btn-delete"
                        >
                          🗑️ Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;