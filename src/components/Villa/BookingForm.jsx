import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { bookingAPI } from '../../services/api';
import toast from 'react-hot-toast';

const BookingForm = ({ villa, checkIn, checkOut, priceInfo }) => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [guestDetails, setGuestDetails] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    specialRequests: '',
  });
  const [numberOfGuests, setNumberOfGuests] = useState(1);

  const handleChange = (e) => {
    setGuestDetails({ ...guestDetails, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      toast.error('Please log in to make a booking');
      navigate('/login');
      return;
    }

    setLoading(true);
    try {
      await bookingAPI.create({
        checkInDate: checkIn,
        checkOutDate: checkOut,
        numberOfGuests,
        guestDetails,
      });
      toast.success('Booking created successfully! Status: Pending');
      navigate('/profile');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create booking');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'short', year: 'numeric', month: 'short', day: 'numeric',
    });
  };

  return (
    <div className="booking-form-card">
      <h3>Complete Your Booking</h3>

      {/* Price Summary */}
      <div className="price-summary">
        <div className="price-row">
          <span>Check-in</span>
          <strong>{formatDate(checkIn)}</strong>
        </div>
        <div className="price-row">
          <span>Check-out</span>
          <strong>{formatDate(checkOut)}</strong>
        </div>
        <div className="price-row">
          <span>{priceInfo.nights} night(s) × avg. rate</span>
          <strong>${priceInfo.subtotal}</strong>
        </div>
        <div className="price-row">
          <span>Cleaning fee</span>
          <strong>${priceInfo.cleaningFee}</strong>
        </div>
        <div className="price-row total">
          <span>Total</span>
          <span>${priceInfo.totalPrice}</span>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" name="fullName" value={guestDetails.fullName} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" value={guestDetails.email} onChange={handleChange} required />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Phone</label>
            <input type="tel" name="phone" value={guestDetails.phone} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Number of Guests</label>
            <select value={numberOfGuests} onChange={(e) => setNumberOfGuests(Number(e.target.value))}>
              {Array.from({ length: villa.maxGuests }, (_, i) => (
                <option key={i + 1} value={i + 1}>{i + 1} guest{i > 0 ? 's' : ''}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Special Requests</label>
          <textarea
            name="specialRequests"
            value={guestDetails.specialRequests}
            onChange={handleChange}
            placeholder="Any special requests or notes for your stay…"
            rows="3"
          />
        </div>

        <button type="submit" className="btn btn-success btn-lg" disabled={loading} style={{ width: '100%' }}>
          {loading ? 'Submitting…' : `Book Now — $${priceInfo.totalPrice}`}
        </button>
      </form>
    </div>
  );
};

export default BookingForm;
