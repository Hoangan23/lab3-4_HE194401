import { useState } from 'react';
import Pagination from '../components/Pagination';
import StudentCard from '../components/StudentCard';
import { majors } from '../data/majors';

const PAGE_SIZE = 5;

export default function Students({ students, favoriteIds, onToggleFavorite }) {
  const [search, setSearch] = useState('');
  const [major, setMajor] = useState('');
  const [sortOrder, setSortOrder] = useState('default');
  const [currentPage, setCurrentPage] = useState(1);

  const keyword = search.trim().toLowerCase();
  const results = students.filter((student) =>
    student.name.toLowerCase().includes(keyword) && (!major || student.major === major)
  );

  if (sortOrder === 'asc') {
    results.sort((first, second) => first.gpa - second.gpa);
  } else if (sortOrder === 'desc') {
    results.sort((first, second) => second.gpa - first.gpa);
  }

  const totalPages = Math.ceil(results.length / PAGE_SIZE);
  const firstIndex = (currentPage - 1) * PAGE_SIZE;
  const visibleStudents = results.slice(firstIndex, firstIndex + PAGE_SIZE);

  return (
    <>
      <h1 className="page-title">Student List</h1>
      <div className="filter-panel">
        <label htmlFor="student-search">
          Search by name
          <input
            id="student-search"
            type="search"
            placeholder="Enter a student name"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setCurrentPage(1);
            }}
          />
        </label>
        <label htmlFor="student-major">
          Major
          <select
            id="student-major"
            value={major}
            onChange={(event) => {
              setMajor(event.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="">All Majors</option>
            {majors.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
        <label htmlFor="student-sort">
          Sort by GPA
          <select
            id="student-sort"
            value={sortOrder}
            onChange={(event) => {
              setSortOrder(event.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="default">Default</option>
            <option value="asc">Low to High</option>
            <option value="desc">High to Low</option>
          </select>
        </label>
      </div>

      <p role="status" className="result-count">
        {results.length} {results.length === 1 ? 'student' : 'students'} found
      </p>
      {visibleStudents.length > 0 ? (
        <ul className="student-list" aria-label="Matching students">
          {visibleStudents.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              isFavorite={favoriteIds.includes(student.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </ul>
      ) : (
        <p className="empty-state">No students match your search and filters.</p>
      )}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </>
  );
}
