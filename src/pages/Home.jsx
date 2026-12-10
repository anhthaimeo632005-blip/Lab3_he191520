import { Link } from 'react-router-dom';
import students from '../data/student';

export default function Home() {
  const totalStudents = students.length;
  const seCount = students.filter((student) => student.major === 'SE').length;
  const baCount = students.filter((student) => student.major === 'BA').length;
  const mcCount = students.filter((student) => student.major === 'MC').length;

  return (
    <section className="home-page">
      <h1>Student Management System</h1>
      <p className="subtitle">Manage and explore student information easily.</p>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Total Students</span>
          <strong className="stat-value">{totalStudents}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">SE</span>
          <strong className="stat-value">{seCount}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">BA</span>
          <strong className="stat-value">{baCount}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">MC</span>
          <strong className="stat-value">{mcCount}</strong>
        </div>
      </div>

      <Link to="/students" className="btn btn-primary">
        View Student List
      </Link>
    </section>
  );
}
