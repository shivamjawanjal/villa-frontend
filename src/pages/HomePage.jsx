import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { villaAPI } from '../services/api';
import Loader from '../components/Common/Loader';

const HomePage = () => {
  const [villa, setVilla] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVilla = async () => {
      try {
        const { data } = await villaAPI.getVilla();
        setVilla(data);
      } catch (error) {
        console.error('Error fetching villa:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchVilla();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="home-page">
      {/* Hero Section */}
      <div
        className="hero-section"
        style={{
          backgroundImage: villa?.images?.[0]
            ? `url(${villa.images[0]})`
            : 'linear-gradient(135deg, #2c3e50 0%, #3498db 100%)',
        }}
      >
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1>{villa?.name || 'Luxury Villa Rental'}</h1>
          <p>
            {villa?.description ||
              'Experience the perfect getaway in our beautiful beachfront villa with stunning ocean views and world‑class amenities.'}
          </p>
          <Link to="/villa" className="btn btn-primary btn-lg">
            View Details &amp; Book Now
          </Link>
        </div>
      </div>

      {/* Quick Info Cards */}
      {villa && (
        <div style={{ marginTop: '3rem' }}>
          <div className="section-header" style={{ textAlign: 'center' }}>
            <h2>Why Choose Our Villa?</h2>
            <p>Everything you need for a perfect stay</p>
          </div>

          <div className="stats-grid" style={{ marginTop: '2rem' }}>
            <div className="stat-card">
              <h4>Bedrooms</h4>
              <div className="stat-value">{villa.bedrooms || 0}</div>
            </div>
            <div className="stat-card">
              <h4>Bathrooms</h4>
              <div className="stat-value">{villa.bathrooms || 0}</div>
            </div>
            <div className="stat-card">
              <h4>Max Guests</h4>
              <div className="stat-value">{villa.maxGuests}</div>
            </div>
            <div className="stat-card">
              <h4>From / Night</h4>
              <div className="stat-value">${villa.basePricePerNight}</div>
            </div>
          </div>

          {/* Amenities */}
          <div style={{ marginTop: '3rem' }}>
            <div className="section-header" style={{ textAlign: 'center' }}>
              <h2>Amenities</h2>
              <p>Everything included with your stay</p>
            </div>
            <div className="amenities-grid">
              {villa.amenities?.map((amenity, index) => (
                <div className="amenity-chip" key={index}>
                  ✓ {amenity}
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div style={{ textAlign: 'center', marginTop: '3rem', padding: '2rem 0' }}>
            <h2 style={{ marginBottom: '1rem' }}>Ready to Book?</h2>
            <p style={{ color: '#868e96', marginBottom: '1.5rem' }}>
              Check availability and reserve your dates today
            </p>
            <Link to="/villa" className="btn btn-primary btn-lg">
              Check Availability
            </Link>
          </div>
        </div>
      )}

      {!villa && !loading && (
        <div className="empty-state">
          <p>Villa details are not available yet. Please check back later.</p>
        </div>
      )}
    </div>
  );
};

export default HomePage;