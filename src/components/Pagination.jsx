export default function Pagination({ currentPage, totalPages, onPageChange }) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <div className="pagination-bar">
      <div className="pagination-buttons">
        <button
          type="button"
          className="btn btn-page"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          Previous
        </button>

        {pages.map((page) => (
          <button
            key={page}
            type="button"
            className={page === currentPage ? 'btn btn-page active' : 'btn btn-page'}
            disabled={page === currentPage}
            onClick={() => onPageChange(page)}
          >
            {page}
          </button>
        ))}

        <button
          type="button"
          className="btn btn-page"
          disabled={totalPages === 0 || currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Next
        </button>
      </div>

      <div className="pagination-info">
        Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
      </div>
    </div>
  );
}
