interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
  previousLabel: string;
  nextLabel: string;
}

export const Pagination = ({
  page,
  totalPages,
  onPageChange,
  disabled = false,
  previousLabel,
  nextLabel,
}: PaginationProps) => {
  if (totalPages <= 1) return null;

  const startPage = Math.max(1, Math.min(page - 2, totalPages - 4));

  const endPage = Math.min(totalPages, startPage + 4);

  const pages = Array.from(
    { length: endPage - startPage + 1 },
    (_, index) => startPage + index,
  );

  return (
    <nav className="inventory-pagination" aria-label="Pagination">
      <button
        type="button"
        className="pagination-arrow"
        disabled={disabled || page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        ← {previousLabel}
      </button>

      <div className="pagination-pages">
        {pages.map((pageNumber) => (
          <button
            type="button"
            key={pageNumber}
            className={`pagination-page ${page === pageNumber ? "active" : ""}`}
            aria-label={`Page ${pageNumber}`}
            aria-current={page === pageNumber ? "page" : undefined}
            disabled={disabled}
            onClick={() => onPageChange(pageNumber)}
          >
            {pageNumber}
          </button>
        ))}
      </div>

      <button
        type="button"
        className="pagination-arrow"
        disabled={disabled || page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        {nextLabel} →
      </button>
    </nav>
  );
};
