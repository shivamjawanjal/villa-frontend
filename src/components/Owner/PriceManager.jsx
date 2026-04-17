import React, { useState, useEffect } from 'react';
import { villaAPI } from '../../services/api';
import toast from 'react-hot-toast';

const PriceManager = () => {
  const [prices, setPrices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newPrice, setNewPrice] = useState({ date: '', pricePerNight: '', reason: 'special' });

  useEffect(() => { fetchPrices(); }, []);

  const fetchPrices = async () => {
    try {
      const { data } = await villaAPI.getPrices();
      setPrices(data);
    } catch (error) {
      toast.error('Failed to load prices');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await villaAPI.setPriceOverride(newPrice);
      toast.success('Price override added');
      setNewPrice({ date: '', pricePerNight: '', reason: 'special' });
      fetchPrices();
    } catch (error) {
      toast.error('Failed to add price override');
    }
  };

  const handleDelete = async (date) => {
    try {
      await villaAPI.deletePriceOverride(date);
      toast.success('Price override removed');
      fetchPrices();
    } catch (error) {
      toast.error('Failed to remove price');
    }
  };

  return (
    <div>
      <h2>Price Management</h2>

      <div className="block-form">
        <h4>Add Price Override</h4>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Date</label>
              <input type="date" value={newPrice.date} onChange={(e) => setNewPrice({ ...newPrice, date: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>Price per Night ($)</label>
              <input type="number" value={newPrice.pricePerNight} onChange={(e) => setNewPrice({ ...newPrice, pricePerNight: e.target.value })} required />
            </div>
          </div>
          <div className="form-group">
            <label>Reason</label>
            <select value={newPrice.reason} onChange={(e) => setNewPrice({ ...newPrice, reason: e.target.value })}>
              <option value="seasonal">Seasonal</option>
              <option value="weekend">Weekend</option>
              <option value="holiday">Holiday</option>
              <option value="special">Special Event</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary">Add Override</button>
        </form>
      </div>

      <h3 style={{ marginBottom: '1rem' }}>Current Overrides</h3>
      {loading ? (
        <p>Loading…</p>
      ) : prices.length === 0 ? (
        <div className="empty-state"><p>No price overrides set. Base price will apply to all dates.</p></div>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Price / Night</th>
                <th>Reason</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {prices.map((price) => (
                <tr key={price._id}>
                  <td>{new Date(price.date).toLocaleDateString()}</td>
                  <td><strong>${price.pricePerNight}</strong></td>
                  <td><span className="badge badge-pending">{price.reason}</span></td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(price.date)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PriceManager;