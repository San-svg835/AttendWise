
import { useState } from 'react';

function Dashboard() {
    const [semesterAttendance, setSemesterAttendance] = useState({
  attended: 85,
  conducted: 100,
  requirement: 85
});

const [subjectAttendance, setSubjectAttendance] = useState([
  {
    id: 1,
    name: 'Data Structures',
    attended: 22,
    conducted: 25,
    requirement: 85
  },
  {
    id: 2,
    name: 'Database Management',
    attended: 21,
    conducted: 25,
    requirement: 85
  },
  {
    id: 3,
    name: 'Computer Networks',
    attended: 21,
    conducted: 25,
    requirement: 85
  },
  {
    id: 4,
    name: 'Operating Systems',
    attended: 21,
    conducted: 25,
    requirement: 85
  }
]);


  const [classes, setClasses] = useState([
    { id: 1, subject: 'Data Structures', time: '9:00 AM - 10:00 AM', status: 'Pending' },
    { id: 2, subject: 'Database Management', time: '10:00 AM - 11:00 AM', status: 'Pending' },
    { id: 3, subject: 'Computer Networks', time: '11:30 AM - 12:30 PM', status: 'Pending' },
    { id: 4, subject: 'Operating Systems', time: '2:00 PM - 3:00 PM', status: 'Pending' }
  ]);
   const presentCount = classes.filter(
  item => item.status === 'Present'
).length;

const absentCount = classes.filter(
  item => item.status === 'Absent'
).length;

const pendingCount = classes.filter(
  item => item.status === 'Pending'
).length;
const attendancePercentage =
  semesterAttendance.conducted > 0
    ? (semesterAttendance.attended / semesterAttendance.conducted) * 100
    : 0;

const totalSkipped =
  semesterAttendance.conducted - semesterAttendance.attended;

const safeBunks =
  attendancePercentage < semesterAttendance.requirement
    ? 0
    : Math.max(
        0,
        Math.floor(
          semesterAttendance.attended /
          (semesterAttendance.requirement / 100) -
          semesterAttendance.conducted +
          0.000001
        )
      );

  
function markAttendance(id, newStatus) {
  const selectedClass = classes.find(item => item.id === id);

  if (!selectedClass || selectedClass.status === newStatus) return;

  const oldStatus = selectedClass.status;

  setClasses(previousClasses =>
    previousClasses.map(classItem =>
      classItem.id === id
        ? { ...classItem, status: newStatus }
        : classItem
    )
  );


  const conductedChange =
    (newStatus !== 'Pending' ? 1 : 0) -
    (oldStatus !== 'Pending' ? 1 : 0);

  const attendedChange =
    (newStatus === 'Present' ? 1 : 0) -
    (oldStatus === 'Present' ? 1 : 0);

  // Update overall attendance
  setSemesterAttendance(previous => ({
    ...previous,
    conducted: previous.conducted + conductedChange,
    attended: previous.attended + attendedChange
  }));

  // Update the selected subject's attendance
  setSubjectAttendance(previousSubjects =>
    previousSubjects.map(subject =>
      subject.name === selectedClass.subject
        ? {
            ...subject,
            conducted: subject.conducted + conductedChange,
            attended: subject.attended + attendedChange
          }
        : subject
    )
  );
}


  return (
    <main className="dashboard-content">

      <section className="dashboard-intro">
        <h2>Your attendance at a glance</h2>
        <p>Here's how your semester is progressing.</p>
      </section>

      <section className="stats-grid">

        <div className="stat-card">
          <p>Overall Attendance</p>
         <h2>{attendancePercentage.toFixed(1)}%</h2>
          <span>Confirmed attendance</span>
        </div>

        <div className="stat-card">
          <p>Classes Attended</p>
          <h2>{semesterAttendance.attended}</h2>
          <span>Out of 100 classes</span>
        </div>

        <div className="stat-card">
          <p>Classes Skipped</p>
          <h2>{totalSkipped}</h2>
          <span>Absences so far</span>
        </div>

        <div className="stat-card">
          <p>Safe Bunks Left</p>
          <h2>{safeBunks}</h2>
          <span>Based on an 85% requirement</span>
        </div>

      </section>

      <section className="prediction-card">
        <h3>Semester-end prediction</h3>
        <p>Your predicted attendance will appear here once your timetable is configured.</p>
      </section>

    
<section className="subjects-section">
  <h3>Subject-wise attendance</h3>
  <p>Track your attendance in every subject.</p>

  {subjectAttendance.map(subject => {
    const percentage =
      (subject.attended / subject.conducted) * 100;
      const skipped = subject.conducted - subject.attended;
const maxAllowedAbsences = Math.floor(
  subject.conducted * (1 - subject.requirement / 100)
);
const safeBunks =
  percentage >= subject.requirement
    ? Math.max(
        0,
        Math.floor(
          subject.attended / (subject.requirement / 100)
          - subject.conducted + 0.000001
        )
      )
    : 0;

let recoveryClasses = 0;

if (percentage < subject.requirement) {
  while (
    (subject.attended + recoveryClasses) /
    (subject.conducted + recoveryClasses) <
    subject.requirement / 100
  ) {
    recoveryClasses++;
  }
}
    return (
      <div className="subject-card" key={subject.id}>
        <div className="subject-info">
          <h4 className={
  percentage >= subject.requirement ? 'safe-text' : 'risk-text'
}>
  {subject.name}
</h4>
          <span>
            {subject.attended} / {subject.conducted} classes attended
          </span>
          <div className="subject-bunk-info">
  <p>Classes skipped: {skipped}</p>
  <p>Maximum total absences allowed: {maxAllowedAbsences}</p>

  {percentage >= subject.requirement ? (
    <p>Additional safe bunks: {safeBunks}</p>
  ) : (
    <p>Attend the next {recoveryClasses} consecutive classes to recover.</p>
  )}
</div>
        </div>

       <div className={`subject-percentage ${
  percentage >= subject.requirement ? 'safe-text' : 'risk-text'
}`}>
  {percentage.toFixed(1)}%
</div>

        <div className="progress-bar">
         <div
  className={`progress-fill ${
    percentage >= subject.requirement ? 'safe-fill' : 'risk-fill'
  }`}
  style={{ width: `${percentage}%` }}
></div>
        </div>

        <span className={
          percentage >= subject.requirement ? 'safe-label' : 'risk-label'
        }>
          {percentage >= subject.requirement
            ? 'Attendance on track'
            : 'Below required attendance'}
        </span>
      </div>
    );
  })}
</section>


      <section className="schedule-section">
        <h3>Today's Schedule</h3>
        <p>Keep your attendance updated throughout the day.</p>
        <div className="today-summary">
  <span>Present: {presentCount}</span>
  <span>Absent: {absentCount}</span>
  <span>Pending: {pendingCount}</span>
</div>

        {classes.map(classItem => (
          <div className="schedule-item" key={classItem.id}>

            <div className="schedule-details">
              <h4>{classItem.subject}</h4>
              <span>{classItem.time}</span>
            </div>

            <div className="schedule-actions">
              <span className={`status ${classItem.status.toLowerCase()}`}>
                {classItem.status}
              </span>

              <button
                onClick={() => markAttendance(classItem.id, 'Present')}
                className="present-btn"
              >
                Present
              </button>

              <button
                onClick={() => markAttendance(classItem.id, 'Absent')}
                className="absent-btn"
              >
                Absent
              </button>

            </div>

          </div>
        ))}

      </section>

    </main>
  );
}

export default Dashboard;

