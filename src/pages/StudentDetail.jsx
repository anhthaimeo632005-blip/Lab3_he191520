import { Link, useParams } from 'react-router-dom';
import students from '../data/student';
import avt from '../assets/avt.png';

const MAJOR_NAMES = {
  SE: 'SE (Software Engineering)',
  BA: 'BA (Business Administration)',
  MC: 'MC (Multimedia Communications)',
};

export default function StudentDetail() {
  const { id } = useParams();
  const student = students.find((item) => item.id === id);

  if (!student) {
    return (
      <section className="detail-page">
        <Link to="/students" className="back-link">
          ← Back to Students
        </Link>
        <div className="detail-card error-box">
          <h2>Student Not Found</h2>
          <p>No student found with ID "{id}".</p>
        </div>
      </section>
    );
  }

  return (
    <section className="detail-page">
      <Link to="/students" className="back-link">
        ← Back to Students
      </Link>

      <div className="detail-card">
        <div className="detail-layout">
          <img
            src={avt}
            alt={student.name || 'Student avatar'}
            className="detail-avatar"
          />
          <div className="detail-info">
            <h2>Student Information</h2>
            <div className="detail-grid">
              <span className="detail-label">Student ID:</span>
              <span>{student.id}</span>

              <span className="detail-label">Full Name:</span>
              <span>{student.name || '(No name)'}</span>

              <span className="detail-label">Major:</span>
              <span>{MAJOR_NAMES[student.major] || student.major}</span>

              <span className="detail-label">GPA:</span>
              <span>{Number(student.gpa).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
