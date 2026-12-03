
function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h2>AttendWise</h2>
        <p>Your semester companion</p>
      </div>

      <nav className="sidebar-nav">
        <a href="#dashboard" className="active">Dashboard</a>
        <a href="#attendance">Attendance</a>
        <a href="#timetable">Timetable</a>
        <a href="#calendar">Calendar</a>
        <a href="#reports">Reports</a>
      </nav>

      <div className="sidebar-bottom">
        <a href="#settings">Settings</a>
        <p>Your semester. Your attendance. Your control.</p>
      </div>
    </aside>
  );
}

export default Sidebar;
