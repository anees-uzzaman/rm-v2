
export default function Sidebar({ isOpen, setIsOpen, setCurrentPage, currentPage }) {
  const menuItems = ['Dashboard', 'MyBookings', 'UpdateRoutine', 'MyProfile'];

  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`} aria-hidden={!isOpen}>
      <button className="close-btn" onClick={() => setIsOpen(false)} aria-label="Close sidebar">×</button>
      <h3 className="sidebar-title">Navigation</h3>
      <ul className="nav-list" role="menu">
        {menuItems.map(item => (
          <li 
            key={item} 
            role="menuitem"
            tabIndex={0}
            className={currentPage === item ? 'active' : ''}
            onClick={() => {
              setCurrentPage(item);
              setIsOpen(false);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                setCurrentPage(item);
                setIsOpen(false);
              }
            }}
          >
            {item.replace(/([A-Z])/g, ' $1').trim()}
          </li>
        ))}
      </ul>
    </div>
  );
}