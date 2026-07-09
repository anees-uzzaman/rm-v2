import { useState } from 'react';

export default function UpdateRoutine() {
  const [formData, setFormData] = useState({ room: '', time: '', course: '', faculty: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Routine update submitted for review.');
    setFormData({ room: '', time: '', course: '', faculty: '' });
  };

  return (
    <div className="card-panel">
      <h3>Update Routine</h3>
      <form onSubmit={handleSubmit} className="routine-form">
        <input placeholder="Room (e.g. 1504)" required value={formData.room} onChange={e => setFormData({...formData, room: e.target.value})} />
        <input placeholder="Time (e.g. 10.00 AM)" required value={formData.time} onChange={e => setFormData({...formData, time: e.target.value})} />
        <input placeholder="Course (e.g. CSE 1101)" required value={formData.course} onChange={e => setFormData({...formData, course: e.target.value})} />
        <input placeholder="Faculty Name" required value={formData.faculty} onChange={e => setFormData({...formData, faculty: e.target.value})} />
        <button type="submit" className="primary-btn">Update Routine</button>
      </form>
    </div>
  );
}