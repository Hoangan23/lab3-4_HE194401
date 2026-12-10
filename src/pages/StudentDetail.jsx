import { FiArrowLeft } from 'react-icons/fi';
import { Link, useParams } from 'react-router-dom';

export default function StudentDetail({ students }) {
  const { id } = useParams();
  const student = students.find((entry) => entry.id === id);

  return (
    <>
      <Link to="/students" className="back-link">
        <FiArrowLeft aria-hidden="true" /> Back to Students
      </Link>
      {student ? (
        <>
          <h1 className="page-title">Student Information</h1>
          <dl className="student-profile">
            <div>
              <dt>Student ID</dt>
              <dd>{student.id}</dd>
            </div>
            <div>
              <dt>Full name</dt>
              <dd>{student.name}</dd>
            </div>
            <div>
              <dt>Major</dt>
              <dd>{student.major}</dd>
            </div>
            <div>
              <dt>GPA</dt>
              <dd>{student.gpa.toFixed(2)}</dd>
            </div>
          </dl>
        </>
      ) : (
        <>
          <h1 className="page-title">Student not found</h1>
          <p className="empty-state">No student has the ID {id}.</p>
        </>
      )}
    </>
  );
}
