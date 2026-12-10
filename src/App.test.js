import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
import students from './data/student';

beforeEach(() => {
  localStorage.clear();
  window.history.pushState({}, '', '/');
});

test('renders Home page with dynamic student and major counts', () => {
  render(<App />);

  expect(
    screen.getByRole('heading', { name: /Student Management System/i })
  ).toBeInTheDocument();

  expect(screen.getByText('Total Students').nextSibling).toHaveTextContent(
    String(students.length)
  );
  expect(screen.getByText('SE').nextSibling).toHaveTextContent(
    String(students.filter((s) => s.major === 'SE').length)
  );
  expect(screen.getByText('BA').nextSibling).toHaveTextContent(
    String(students.filter((s) => s.major === 'BA').length)
  );
  expect(screen.getByText('MC').nextSibling).toHaveTextContent(
    String(students.filter((s) => s.major === 'MC').length)
  );
  expect(
    screen.getByRole('link', { name: /View Student List/i })
  ).toBeInTheDocument();
});

test('navigates to Students page and supports search, filter, sort, pagination, details, and favorites', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('link', { name: /View Student List/i }));

  // Pagination: max 5 per page, Previous disabled on page 1
  expect(screen.getByText(`Total: ${students.length} students`)).toBeInTheDocument();
  expect(screen.getAllByRole('img')).toHaveLength(4);
  expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled();
  expect(screen.getByRole('button', { name: '1' })).toBeDisabled();
  expect(
    screen.getByText(`Page 1 of ${Math.ceil(students.length / 4)}`)
  ).toBeInTheDocument();

  // Navigate to page 2
  fireEvent.click(screen.getByRole('button', { name: '2' }));
  expect(screen.getByText('HE170005')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Previous' })).not.toBeDisabled();

  // Search by name (case-insensitive) resets to page 1
  const searchInput = screen.getByPlaceholderText('Search by name...');
  fireEvent.change(searchInput, { target: { value: 'nguyen' } });
  expect(screen.getByText(/Page 1 of/)).toBeInTheDocument();
  expect(screen.getByText('Nguyen Van An')).toBeInTheDocument();

  // Filter by major + search simultaneously
  const majorSelect = screen.getByLabelText('Filter by major');
  fireEvent.change(majorSelect, { target: { value: 'SE' } });
  expect(screen.getByText('Nguyen Van An')).toBeInTheDocument();

  // Clear search while preserving major filter
  fireEvent.change(searchInput, { target: { value: '' } });
  const seCount = students.filter((s) => s.major === 'SE').length;
  expect(screen.getByText(`Total: ${seCount} students`)).toBeInTheDocument();

  // Sort by GPA High to Low
  const sortSelect = screen.getByLabelText('Sort by GPA');
  fireEvent.change(sortSelect, { target: { value: 'high-to-low' } });
  expect(screen.getByText('Trinh Bao Ngoc')).toBeInTheDocument();

  // Sort by GPA Low to High
  fireEvent.change(sortSelect, { target: { value: 'low-to-high' } });
  expect(screen.getByText('HE')).toBeInTheDocument();

  // Favorite toggle and localStorage persistence
  const favButtons = screen.getAllByRole('button', { name: /Favorite/i });
  fireEvent.click(favButtons[0]);
  expect(screen.getByText('★ Favorites (1)')).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem('favoriteStudents'))).toHaveLength(1);

  fireEvent.click(screen.getAllByRole('button', { name: /Favorited/i })[0]);
  expect(screen.getByText('★ Favorites (0)')).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem('favoriteStudents'))).toHaveLength(0);

  // Student Detail page
  fireEvent.change(majorSelect, { target: { value: 'All Majors' } });
  fireEvent.change(sortSelect, { target: { value: 'default' } });
  const detailLinks = screen.getAllByRole('link', { name: 'Details' });
  fireEvent.click(detailLinks[1]); // HE170001
  expect(screen.getByText('Student Information')).toBeInTheDocument();
  expect(screen.getByText('HE170001')).toBeInTheDocument();
  expect(screen.getByText('Nguyen Van An')).toBeInTheDocument();
});

test('displays error message when student ID does not exist', () => {
  window.history.pushState({}, '', '/students/INVALID_ID');
  render(<App />);

  expect(screen.getByText('Student Not Found')).toBeInTheDocument();
  expect(
    screen.getByText('No student found with ID "INVALID_ID".')
  ).toBeInTheDocument();
  expect(
    screen.getByRole('link', { name: /Back to Students/i })
  ).toBeInTheDocument();
});
