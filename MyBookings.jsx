
export default function MyBookings({ bookings, setMyBookings }) {
  const cancelBooking = (id) => {
    setMyBookings(bookings.filter(b => b.id !== id));
  };

  return (
    <div className="card-panel">
      <h3>My Bookings</h3>
      {bookings.length === 0 ? <p>You have no current bookings.</p> : (
        <table className="booking-table">
          <thead>
            <tr><th>Room</th><th>Day</th><th>Time</th><th>Action</th></tr>
          </thead>
          <tbody>
            {bookings.map(b => (
              <tr key={b.id}>
                <td>{b.room}</td>
                <td>{b.day}</td>
                <td>{b.time}</td>
                <td><button className="cancel-btn" onClick={() => cancelBooking(b.id)}>Cancel</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}