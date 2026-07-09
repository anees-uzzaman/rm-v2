
export default function MyProfile({ user, handleLogout }) {
  return (
    <div className="profile-panel card-panel">
      <h3>User Profile</h3>
      <div className="profile-details">
        <p><strong>Username:</strong> {user.username}</p>
        <p><strong>ID:</strong> {user.id}</p>
        <p><strong>Department:</strong> {user.department}</p>
        <p><strong>Occupation:</strong> {user.occupation}</p>
      </div>
      <button onClick={handleLogout} className="logout-btn">Log Out</button>
    </div>
  );
}