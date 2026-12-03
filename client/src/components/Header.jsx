
function Header() {
  return (
    <header className="dashboard-header">
      <div className="header-welcome">
        <h1>Good evening!</h1>
        <p>Let's keep your semester on track.</p>
      </div>

      <div className="header-profile">
        <div className="profile-avatar">🐦</div>
        <div className="profile-info">
          <h3>Student</h3>
          <p>My Profile</p>
        </div>
      </div>
    </header>
  );
}

export default Header;
