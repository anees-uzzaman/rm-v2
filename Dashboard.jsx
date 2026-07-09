import { useState } from 'react';
import { routine, roomDetails } from "./routine";

export default function Dashboard({ user, myBookings, setMyBookings, globalBookings, setGlobalBookings }) {
  const [tab, setTab] = useState('checker'); // 'checker' | 'others'
  
  // Search state
  const [day, setDay] = useState('Saturday');
  const [time, setTime] = useState('8.30 AM - 9.50 AM');
  const [capacity, setCapacity] = useState(30);
  const [needsAC, setNeedsAC] = useState(false);
  const [needsProjector, setNeedsProjector] = useState(false);
  const [isLab, setIsLab] = useState(false);
  
  const [availableRooms, setAvailableRooms] = useState(null);

  const handleSearch = () => {
    // 1. Find rooms currently occupied in the routine at this day/time
    const occupiedRooms = routine
      .filter(item => item.day === day && item.time === time)
      .map(item => item.room);

    // 2. Filter available rooms based on features
    const freeRooms = Object.keys(roomDetails).filter(roomName => {
      if (occupiedRooms.includes(roomName)) return false; // Room is in use
      
      const details = roomDetails[roomName];
      if (details.capacity < capacity) return false;
      if (needsAC && !details.ac) return false;
      if (needsProjector && !details.projector) return false;
      if (isLab && !details.lab) return false;
      
      return true;
    });

    setAvailableRooms(freeRooms);
  };

  const bookRoom = (roomName) => {
    const bookingId = `${roomName}-${day}-${time}-${user.username}-${myBookings.length}`;
    const newBooking = { room: roomName, day, time, user: user.username, id: bookingId };
    setMyBookings([...myBookings, newBooking]);
    setGlobalBookings([...globalBookings, newBooking]);
    alert(`${roomName} booked successfully!`);
    setAvailableRooms(null); // Reset
  };

  return (
    <div className="dashboard-container">
      <div className="tabs">
        <button className={tab === 'checker' ? 'active' : ''} onClick={() => setTab('checker')}>Find Room</button>
        <button className={tab === 'others' ? 'active' : ''} onClick={() => setTab('others')}>Other Users' Bookings</button>
      </div>

      {tab === 'checker' ? (
        <div className="checker-panel">
          <h3>Room Availability Checker</h3>
          <div className="filter-grid">
            <select value={day} onChange={(e) => setDay(e.target.value)}>
              <option>Saturday</option>
              <option>Sunday</option>
              <option>Monday</option>
              <option>Tuesday</option>
              <option>Wednesday</option>
            </select>
            
            <select value={time} onChange={(e) => setTime(e.target.value)}>
              <option>8.30 AM - 9.50 AM</option>
              <option>10.00 AM - 11.20 AM</option>
              <option>11.30 AM - 12.50 PM</option>
              <option>1.00 PM - 2.20 PM</option>
              <option>2.30 PM - 3.50 PM</option>
            </select>

            <input type="number" placeholder="Min Capacity" value={capacity} onChange={(e) => setCapacity(e.target.value)} />
            
            <label><input type="checkbox" checked={needsAC} onChange={() => setNeedsAC(!needsAC)}/> Has AC</label>
            <label><input type="checkbox" checked={needsProjector} onChange={() => setNeedsProjector(!needsProjector)}/> Projector</label>
            <label><input type="checkbox" checked={isLab} onChange={() => setIsLab(!isLab)}/> Lab Required</label>
          </div>
          
          <button onClick={handleSearch} className="primary-btn">Check Availability</button>

          {availableRooms && (
            <div className="results-panel">
              <h4>Available Rooms:</h4>
              {availableRooms.length === 0 ? <p>No rooms match your criteria.</p> : null}
              <ul className="room-list">
                {availableRooms.map(room => (
                  <li key={room}>
                    Room: {room}
                    <button onClick={() => bookRoom(room)}>Book Room</button>
                  </li>
                ))}
              </ul>
              <button onClick={() => setAvailableRooms(null)} className="secondary-btn">Start Over</button>
            </div>
          )}
        </div>
      ) : (
        <div className="global-bookings-panel">
          <h3>Recent Bookings by Others</h3>
          <ul>
            {globalBookings.map((b, i) => (
              <li key={i}>{b.user} booked {b.room} on {b.day} ({b.time})</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}