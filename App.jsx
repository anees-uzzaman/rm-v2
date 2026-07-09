import { useState } from 'react';
import './App.css';
import Auth from './Auth';
import Sidebar from './Sidebar';
import Dashboard from './Dashboard';
import MyBookings from './MyBookings';
import UpdateRoutine from './UpdateRoutine';
import MyProfile from './MyProfile';

export default function App() {
  const [user, setUser] = useState(null); // null means not logged in
  const [currentPage, setCurrentPage] = useState('Dashboard');
  const [myBookings, setMyBookings] = useState([]);
  const [globalBookings, setGlobalBookings] = useState([
    { room: '1504', day: 'Saturday', time: '8.30 AM - 9.50 AM', user: 'teacher_john' }
  ]); 
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pageTitle = currentPage.replace(/([A-Z])/g, ' $1').trim();
  const pageSubtitle = {
    Dashboard: 'Find available classrooms and manage bookings quickly.',
    MyBookings: 'Review and manage your current reservations.',
    UpdateRoutine: 'Submit routine changes for review and planning.',
    MyProfile: 'View and update your account details securely.'
  }[currentPage];

  // Handle Login
  const handleLogin = (userData) => {
    setUser(userData);
  };

  // Handle Logout
  const handleLogout = () => {
    setUser(null);
    setCurrentPage('Dashboard');
  };

  // Render Page Content based on State
  const renderContent = () => {
    switch (currentPage) {
      case 'Dashboard':
        return <Dashboard 
                  user={user} 
                  myBookings={myBookings} 
                  setMyBookings={setMyBookings}
                  globalBookings={globalBookings}
                  setGlobalBookings={setGlobalBookings} 
               />;
      case 'MyBookings':
        return <MyBookings bookings={myBookings} setMyBookings={setMyBookings} />;
      case 'UpdateRoutine':
        return <UpdateRoutine />;
      case 'MyProfile':
        return <MyProfile user={user} handleLogout={handleLogout} />;
      default:
        return <Dashboard />;
    }
  };

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="app-container">
      <Sidebar 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        setCurrentPage={setCurrentPage} 
        currentPage={currentPage} 
      />
      <div className={isSidebarOpen ? 'sidebar-overlay visible' : 'sidebar-overlay'} onClick={() => setIsSidebarOpen(false)} />
      
      <div className={`main-content ${isSidebarOpen ? 'shifted' : ''}`}>
        <header className="top-header">
          <div className="header-title">
            <button className="burger-btn" onClick={() => setIsSidebarOpen(!isSidebarOpen)} aria-label="Open sidebar">
              ☰
            </button>
            <div>
              <p className="eyebrow">Welcome back, {user.username}</p>
              <h2>Classroom Checker</h2>
            </div>
          </div>
          <div className="header-meta">
            <span className="user-chip">{user.occupation}</span>
            <span className="user-chip">{user.department}</span>
          </div>
        </header>

        <div className="page-content">
          <div className="page-header">
            <div>
              <p className="eyebrow">Current view</p>
              <h1>{pageTitle}</h1>
              <p className="page-description">{pageSubtitle}</p>
            </div>
          </div>
          {renderContent()}
        </div>
      </div>
    </div>
  );
}