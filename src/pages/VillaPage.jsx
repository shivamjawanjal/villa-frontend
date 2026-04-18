import React, { useState, useEffect } from 'react';
import { villaAPI } from '../services/api';
import AvailabilityCalendar from '../components/Villa/AvailabilityCalendar';
import BookingForm from '../components/Villa/BookingForm';
import ReviewSection from '../components/Villa/ReviewSection';
import Loader from '../components/Common/Loader';
import toast from 'react-hot-toast';

const VillaPage = () => {
  const [villa, setVilla] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedDates, setSelectedDates] = useState({ start: null, end: null });
  const [priceInfo, setPriceInfo] = useState(null);
  const [checking, setChecking] = useState(false);

  const fetchVilla = async () => {
    try {
      const { data } = await villaAPI.getVilla();
      setVilla(data);
    } catch (error) {
      toast.error('Failed to load villa details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVilla();
  }, []);

  const handleDateSelect = async (start, end) => {
    setSelectedDates({ start, end });
    setPriceInfo(null);

    if (start && end) {
      setChecking(true);
      try {
        const { data } = await villaAPI.checkAvailability({
          checkInDate: start,
          checkOutDate: end,
        });
        if (data.available) {
          setPriceInfo(data);
          toast.success(`Dates available! ${data.nights} night(s) — $${data.totalPrice}`);
        } else {
          setPriceInfo(null);
          toast.error(data.message || 'Selected dates are not available');
        }
      } catch (error) {
        toast.error('Error checking availability');
      } finally {
        setChecking(false);
      }
    }
  };

  const handleNightsChange = (change) => {
    if (!selectedDates.start || !selectedDates.end) return;
    const currentNights = Math.round((selectedDates.end - selectedDates.start) / 86400000);
    let newNights = currentNights + change;
    
    if (newNights < villa.minStayDays) newNights = villa.minStayDays;
    if (newNights > villa.maxStayDays) newNights = villa.maxStayDays;

    const newEnd = new Date(selectedDates.start);
    newEnd.setDate(newEnd.getDate() + newNights);
    handleDateSelect(selectedDates.start, newEnd);
  };

  if (loading) return <Loader />;
  if (!villa) return <div className="empty-state"><p>Villa not found</p></div>;

  return (
    <div>
      {/* Villa Header */}
      <div className="section-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', width: '100%' }}>
          <div>
            <h2>{villa.name}</h2>
            <p>{villa.address?.city}, {villa.address?.country}</p>
          </div>
          {villa.numReviews > 0 && (
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#f1c40f' }}>
                ★ {villa.averageRating.toFixed(1)}
              </div>
              <small style={{ color: '#6c757d' }}>{villa.numReviews} Reviews</small>
            </div>
          )}
        </div>
      </div>

      {/* Villa Description */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="card-body">
          <p style={{ fontSize: '1.05rem', lineHeight: 1.8, color: '#495057' }}>
            {villa.description}
          </p>
        </div>
      </div>

      {/* Details Grid */}
      <div className="villa-details-grid">
        <div className="card">
          <div className="card-body">
            <h3 style={{ marginBottom: '1rem' }}>Property Details</h3>
            <div className="detail-item"><strong>Max Guests</strong><span>{villa.maxGuests}</span></div>
            <div className="detail-item"><strong>Bedrooms</strong><span>{villa.bedrooms}</span></div>
            <div className="detail-item"><strong>Bathrooms</strong><span>{villa.bathrooms}</span></div>
            <div className="detail-item"><strong>Base Price</strong><span>${villa.basePricePerNight}/night</span></div>
            <div className="detail-item"><strong>Cleaning Fee</strong><span>${villa.cleaningFee}</span></div>
            <div className="detail-item"><strong>Check-in</strong><span>{villa.checkInTime}</span></div>
            <div className="detail-item"><strong>Check-out</strong><span>{villa.checkOutTime}</span></div>
            <div className="detail-item"><strong>Min Stay</strong><span>{villa.minStayDays} night(s)</span></div>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <h3 style={{ marginBottom: '1rem' }}>Amenities</h3>
            <div className="amenities-grid">
              {villa.amenities?.map((item, index) => (
                <div className="amenity-chip" key={index}>✓ {item}</div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Calendar */}
      <AvailabilityCalendar onDateSelect={handleDateSelect} />

      {selectedDates.start && selectedDates.end && (
        <div className="card" style={{ marginTop: '1.5rem', marginBottom: '1.5rem', padding: '1.5rem', textAlign: 'center', background: '#f8f9fa' }}>
          <h4 style={{ marginBottom: '1rem', color: '#2c3e50' }}>Adjust Stay Duration</h4>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
            <div style={{ textAlign: 'left' }}>
              <small style={{ color: '#7f8c8d', display: 'block', textTransform: 'uppercase', letterSpacing: '1px' }}>Check-In</small>
              <strong>{selectedDates.start.toLocaleDateString()}</strong>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'white', padding: '0.5rem 1rem', borderRadius: '50px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
              <button 
                className="btn btn-outline-secondary" 
                style={{ borderRadius: '50%', width: '36px', height: '36px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                onClick={() => handleNightsChange(-1)}
                disabled={Math.round((selectedDates.end - selectedDates.start) / 86400000) <= villa.minStayDays}
              >
                -
              </button>
              <span style={{ fontSize: '1.2rem', fontWeight: 'bold', minWidth: '80px' }}>
                {Math.round((selectedDates.end - selectedDates.start) / 86400000)} Night(s)
              </span>
              <button 
                className="btn btn-outline-secondary" 
                style={{ borderRadius: '50%', width: '36px', height: '36px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                onClick={() => handleNightsChange(1)}
                disabled={Math.round((selectedDates.end - selectedDates.start) / 86400000) >= villa.maxStayDays}
              >
                +
              </button>
            </div>

            <div style={{ textAlign: 'right' }}>
              <small style={{ color: '#7f8c8d', display: 'block', textTransform: 'uppercase', letterSpacing: '1px' }}>Check-Out</small>
              <strong>{selectedDates.end.toLocaleDateString()}</strong>
            </div>
          </div>
        </div>
      )}

      {checking && (
        <div style={{ textAlign: 'center', padding: '1rem', color: '#868e96' }}>
          Checking availability…
        </div>
      )}

      {/* Booking Form */}
      {selectedDates.start && selectedDates.end && priceInfo && (
        <BookingForm
          villa={villa}
          checkIn={selectedDates.start}
          checkOut={selectedDates.end}
          priceInfo={priceInfo}
        />
      )}
      {/* Reviews Section */}
      <ReviewSection villa={villa} onReviewAdded={fetchVilla} />
    </div>
  );
};

export default VillaPage;