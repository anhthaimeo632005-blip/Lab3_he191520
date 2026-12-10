import { useState } from 'react';
import students from '../data/student';
import StudentCard from '../components/StudentCard';
import Pagination from '../components/Pagination';

const ITEMS_PER_PAGE = 4;

export default function Students({ isFavorite, onToggleFavorite }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMajor, setSelectedMajor] = useState('All Majors');
  const [sortOrder, setSortOrder] = useState('default');
  const [currentPage, setCurrentPage] = useState(1);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleMajorChange = (e) => {
    setSelectedMajor(e.target.value);
    setCurrentPage(1);
  };

  const handleSortChange = (e) => {
    setSortOrder(e.target.value);
    setCurrentPage(1);
  };

  const filteredStudents = students.filter((student) => {
    const matchesName = student.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesMajor =
      selectedMajor === 'All Majors' || student.major === selectedMajor;
    return matchesName && matchesMajor;
  });

  const sortedStudents = [...filteredStudents].sort((a, b) => {
    if (sortOrder === 'low-to-high') return a.gpa - b.gpa;
    if (sortOrder === 'high-to-low') return b.gpa - a.gpa;
    return 0;
  });

  const totalPages = Math.ceil(sortedStudents.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentStudents = sortedStudents.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  return (
    <section className="students-page">
      <div className="controls-bar">
        <input
          type="text"
          className="control-input"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={handleSearchChange}
        />

        <select
          className="control-select"
          value={selectedMajor}
          onChange={handleMajorChange}
          aria-label="Filter by major"
        >
          <option value="All Majors">All Majors</option>
          <option value="SE">SE</option>
          <option value="BA">BA</option>
          <option value="MC">MC</option>
        </select>

        <select
          className="control-select"
          value={sortOrder}
          onChange={handleSortChange}
          aria-label="Sort by GPA"
        >
          <option value="default">Default</option>
          <option value="low-to-high">Low to High</option>
          <option value="high-to-low">High to Low</option>
        </select>

        <div className="total-count">
          Total: {sortedStudents.length} students
        </div>
      </div>

      {currentStudents.length === 0 ? (
        <p className="empty-message">No matching students found.</p>
      ) : (
        <div className="students-grid">
          {currentStudents.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              isFavorite={isFavorite(student.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </section>
  );
}
