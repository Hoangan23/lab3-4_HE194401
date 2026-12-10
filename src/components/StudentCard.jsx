import { Link } from 'react-router-dom';

export default function StudentCard({ student, isFavorite, onToggleFavorite }) {
  const { id, name, major, gpa } = student;

  return (
    <li className="student-card">
      <div className="student-identity">
        <h2>{name}</h2>
        <p>{id}</p>
      </div>
      <div className="student-details">
        <span className="major-label" aria-label={`Major ${major}`}>{major}</span>
        <span>GPA {gpa.toFixed(2)}</span>
      </div>
      <div className="student-actions">
        <Link to={`/students/${id}`} className="action-control" aria-label={`Details for ${name}`}>
          Details
        </Link>
        <button
          type="button"
          className="action-control favorite-button"
          aria-label={`Favorite ${name}`}
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(id)}
        >
          {isFavorite ? 'Favorited' : 'Favorite'}
        </button>
      </div>
    </li>
  );
}
