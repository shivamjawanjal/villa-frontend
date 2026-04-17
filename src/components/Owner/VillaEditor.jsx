import React, { useState } from 'react';
import { villaAPI } from '../../services/api';
import toast from 'react-hot-toast';

const VillaEditor = ({ villa, onUpdate }) => {
  const [formData, setFormData] = useState({ ...villa });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleNumberChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: Number(value) });
  };

  const handleAmenitiesChange = (e) => {
    const arr = e.target.value.split(',').map((s) => s.trim()).filter(Boolean);
    setFormData({ ...formData, amenities: arr });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await villaAPI.updateVilla(formData);
      toast.success('Villa details saved');
      onUpdate();
    } catch (error) {
      toast.error('Failed to update villa');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h2>Edit Villa Details</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Villa Name</label>
          <input type="text" name="name" value={formData.name || ''} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea name="description" rows="4" value={formData.description || ''} onChange={handleChange} required />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Max Guests</label>
            <input type="number" name="maxGuests" value={formData.maxGuests || ''} onChange={handleNumberChange} required />
          </div>
          <div className="form-group">
            <label>Bedrooms</label>
            <input type="number" name="bedrooms" value={formData.bedrooms || ''} onChange={handleNumberChange} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Bathrooms</label>
            <input type="number" name="bathrooms" value={formData.bathrooms || ''} onChange={handleNumberChange} />
          </div>
          <div className="form-group">
            <label>Base Price / Night ($)</label>
            <input type="number" name="basePricePerNight" value={formData.basePricePerNight || ''} onChange={handleNumberChange} required />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Cleaning Fee ($)</label>
            <input type="number" name="cleaningFee" value={formData.cleaningFee || ''} onChange={handleNumberChange} />
          </div>
          <div className="form-group">
            <label>Min Stay (nights)</label>
            <input type="number" name="minStayDays" value={formData.minStayDays || ''} onChange={handleNumberChange} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Check-in Time</label>
            <input type="text" name="checkInTime" value={formData.checkInTime || ''} onChange={handleChange} placeholder="15:00" />
          </div>
          <div className="form-group">
            <label>Check-out Time</label>
            <input type="text" name="checkOutTime" value={formData.checkOutTime || ''} onChange={handleChange} placeholder="11:00" />
          </div>
        </div>

        <div className="form-group">
          <label>Amenities (comma separated)</label>
          <input type="text" value={formData.amenities?.join(', ') || ''} onChange={handleAmenitiesChange} placeholder="Pool, WiFi, AC, Kitchen" />
        </div>

        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Saving…' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
};

export default VillaEditor;