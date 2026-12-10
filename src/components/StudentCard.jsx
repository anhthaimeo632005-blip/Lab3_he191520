import { Link } from 'react-router-dom';
import avt from '../assets/avt.png';

export default function StudentCard({ student, isFavorite, onToggleFavorite }) {
  return (
    <div className="student-card">
      <div className="student-header">
        <img
          src={avt}
          alt={student.name || 'Student avatar'}
          className="student-avatar"
        />
        <div>
          <div className="student-id">{student.id}</div>
          <div className="student-name">{student.name || '(No name)'}</div>
        </div>
      </div>
      <div className="student-meta">
        <span>Major: {student.major}</span>
        <span>GPA: {Number(student.gpa).toFixed(2)}</span>
      </div>
      <div className="student-actions">
        <Link to={`/students/${student.id}`} className="btn btn-secondary">
          Details
        </Link>
        <button
          type="button"
          className={isFavorite ? 'btn btn-favorite active' : 'btn btn-favorite'}
          onClick={() => onToggleFavorite(student)}
        >
          {isFavorite ? '★ Favorited' : '☆ Favorite'}
        </button>
      </div>
    </div>
  );
}
