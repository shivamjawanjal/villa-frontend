import React, { useState, useEffect, useCallback } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { calendarAPI } from '../../services/api';
import toast from 'react-hot-toast';

const AvailabilityCalendar = ({ onDateSelect }) => {
  const [events, setEvents] = useState([]);

  const fetchEvents = useCallback(async () => {
    try {
      const { data } = await calendarAPI.getBookedDates();
      setEvents(data);
    } catch (error) {
      console.error('Failed to load calendar events');
    }
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const handleDateSelect = (selectInfo) => {
    const start = selectInfo.start;
    const end = selectInfo.end;

    // Check if any selected dates overlap with events
    const hasConflict = events.some((event) => {
      const eventStart = new Date(event.start);
      const eventEnd = new Date(event.end);
      return start < eventEnd && end > eventStart;
    });

    if (hasConflict) {
      toast.error('Some selected dates are unavailable');
      return;
    }

    if (onDateSelect) {
      onDateSelect(start, end);
    }
  };

  return (
    <div className="calendar-container">
      <h3>📅 Availability Calendar</h3>
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
          <span style={{ width: 14, height: 14, borderRadius: 3, background: '#e74c3c', display: 'inline-block' }} />
          Booked
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
          <span style={{ width: 14, height: 14, borderRadius: 3, background: '#f39c12', display: 'inline-block' }} />
          Pending
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
          <span style={{ width: 14, height: 14, borderRadius: 3, background: '#95a5a6', display: 'inline-block' }} />
          Blocked
        </span>
      </div>
      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        selectable={true}
        selectMirror={true}
        select={handleDateSelect}
        events={events}
        height="auto"
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: '',
        }}
        validRange={{ start: new Date().toISOString().split('T')[0] }}
      />
    </div>
  );
};

export default AvailabilityCalendar;
