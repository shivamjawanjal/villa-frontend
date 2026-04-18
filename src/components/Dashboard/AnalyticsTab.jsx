import React, { useState, useEffect } from 'react';
import { villaAPI } from '../../services/api';
import Loader from '../Common/Loader';
import toast from 'react-hot-toast';

const AnalyticsTab = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const { data } = await villaAPI.getAnalytics();
        setAnalytics(data);
      } catch (error) {
        toast.error('Failed to load analytics');
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading) return <Loader />;
  if (!analytics) return <div className="empty-state"><p>No analytics data available.</p></div>;

  const maxRevenue = Math.max(...analytics.monthlyRevenue.map(m => m.revenue), 1);

  return (
    <div className="analytics-tab">
      <div className="section-header">
        <h3>Business Performance</h3>
        <p>Insights into your villa's revenue and bookings</p>
      </div>

      {/* Stats Overview */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
        <div className="card" style={{ borderLeft: '5px solid #2ecc71' }}>
          <div className="card-body">
            <small style={{ color: '#7f8c8d', textTransform: 'uppercase' }}>Total Revenue</small>
            <h2 style={{ margin: '0.5rem 0', color: '#27ae60' }}>${analytics.totalRevenue.toLocaleString()}</h2>
            <small style={{ color: '#95a5a6' }}>Lifetime earnings</small>
          </div>
        </div>
        <div className="card" style={{ borderLeft: '5px solid #3498db' }}>
          <div className="card-body">
            <small style={{ color: '#7f8c8d', textTransform: 'uppercase' }}>Total Bookings</small>
            <h2 style={{ margin: '0.5rem 0', color: '#2980b9' }}>{analytics.totalBookings}</h2>
            <small style={{ color: '#95a5a6' }}>Confirmed reservations</small>
          </div>
        </div>
        <div className="card" style={{ borderLeft: '5px solid #f1c40f' }}>
          <div className="card-body">
            <small style={{ color: '#7f8c8d', textTransform: 'uppercase' }}>Avg. Booking Value</small>
            <h2 style={{ margin: '0.5rem 0', color: '#f39c12' }}>${analytics.averageBookingValue}</h2>
            <small style={{ color: '#95a5a6' }}>Per reservation</small>
          </div>
        </div>
        <div className="card" style={{ borderLeft: '5px solid #9b59b6' }}>
          <div className="card-body">
            <small style={{ color: '#7f8c8d', textTransform: 'uppercase' }}>Total Nights</small>
            <h2 style={{ margin: '0.5rem 0', color: '#8e44ad' }}>{analytics.totalNights}</h2>
            <small style={{ color: '#95a5a6' }}>Nights occupied</small>
          </div>
        </div>
      </div>

      {/* Revenue Chart (CSS-based Bar Chart) */}
      <div className="card" style={{ marginBottom: '2.5rem' }}>
        <div className="card-body">
          <h4 style={{ marginBottom: '2rem' }}>Monthly Revenue (Last 6 Months)</h4>
          <div style={{ 
            display: 'flex', 
            alignItems: 'flex-end', 
            justifyContent: 'space-between', 
            height: '250px', 
            padding: '0 20px',
            borderBottom: '2px solid #ecf0f1'
          }}>
            {analytics.monthlyRevenue.length > 0 ? (
              analytics.monthlyRevenue.map((item, index) => (
                <div key={index} style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  width: '12%',
                  height: '100%',
                  justifyContent: 'flex-end'
                }}>
                  <div style={{ 
                    width: '100%', 
                    height: `${(item.revenue / maxRevenue) * 80}%`, 
                    background: 'linear-gradient(to top, #3498db, #2980b9)',
                    borderRadius: '4px 4px 0 0',
                    transition: 'height 0.5s ease',
                    position: 'relative'
                  }}>
                    <div style={{ 
                      position: 'absolute', 
                      top: '-25px', 
                      left: '50%', 
                      transform: 'translateX(-50%)',
                      fontSize: '0.75rem',
                      fontWeight: 'bold'
                    }}>
                      ${item.revenue}
                    </div>
                  </div>
                  <small style={{ marginTop: '1rem', fontWeight: 'bold', color: '#7f8c8d' }}>{item.month}</small>
                </div>
              ))
            ) : (
              <div style={{ width: '100%', textAlign: 'center', paddingBottom: '50px', color: '#bdc3c7' }}>
                Not enough data to generate chart yet.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Activity Context */}
      <div className="card">
        <div className="card-body">
          <h4 style={{ marginBottom: '1.5rem' }}>Recent Review Feedback</h4>
          {analytics.recentReviews.length > 0 ? (
            analytics.recentReviews.map((review, index) => (
              <div key={index} style={{ padding: '1rem 0', borderBottom: index === analytics.recentReviews.length - 1 ? 'none' : '1px solid #ecf0f1' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <strong>{review.fullName}</strong>
                  <span style={{ color: '#f1c40f' }}>{'★'.repeat(review.rating)}</span>
                </div>
                <p style={{ fontSize: '0.9rem', color: '#7f8c8d', fontStyle: 'italic' }}>"{review.comment}"</p>
              </div>
            ))
          ) : (
            <p style={{ color: '#bdc3c7', textAlign: 'center' }}>No reviews yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsTab;
