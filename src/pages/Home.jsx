import { Link } from 'react-router-dom';
import { majors } from '../data/majors';

export default function Home({ students }) {
  return (
    <div className="home">
      <h1 className="page-title">Student Management System</h1>
      <p>Manage and explore student information easily.</p>
      <section className="enrollment" aria-label="Enrollment overview">
        <dl className="stats-grid">
          <div>
            <dt>Total students</dt>
            <dd>{students.length}</dd>
          </div>
          {majors.map((major) => (
            <div key={major}>
              <dt>{major} students</dt>
              <dd>{students.filter((student) => student.major === major).length}</dd>
            </div>
          ))}
        </dl>
      </section>
      <Link to="/students" className="primary-link">View student list</Link>
    </div>
  );
}
