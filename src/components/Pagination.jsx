import chevronLeft from '../assets/icons/chevron-left.svg';
import chevronRight from '../assets/icons/chevron-right.svg';
import expandAll from '../assets/icons/expand-all.svg';

const PAGE_SIZES = [10, 20, 50];

// Page list in the design's shape: 1 2 3 … last
function pageItems(page, total) {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  const start = Math.min(Math.max(page - 1, 1), total - 3);
  const items = [start, start + 1, start + 2];
  if (start + 3 < total) items.push('…');
  items.push(total);
  return items;
}

export default function Pagination({ page, totalPages, onPageChange, pageSize, onPageSizeChange }) {
  return (
    <footer className="pagination">
      <div className="pagination__pages">
        <button
          type="button"
          className="page-btn page-btn--icon"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          aria-label="Previous page"
        >
          <img src={chevronLeft} alt="" width="20" height="20" />
        </button>
        {pageItems(page, totalPages).map((item, i) =>
          item === '…' ? (
            <span key={`gap-${i}`} className="page-btn page-btn--gap">...</span>
          ) : (
            <button
              key={item}
              type="button"
              className={`page-btn${item === page ? ' page-btn--active' : ''}`}
              onClick={() => onPageChange(item)}
              aria-current={item === page ? 'page' : undefined}
            >
              {item}
            </button>
          ),
        )}
        <button
          type="button"
          className="page-btn page-btn--icon"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          aria-label="Next page"
        >
          <img src={chevronRight} alt="" width="20" height="20" />
        </button>
      </div>

      <label className="pagination__size">
        Rows per page
        <span className="size-select">
          <select value={pageSize} onChange={(e) => onPageSizeChange(Number(e.target.value))}>
            {PAGE_SIZES.map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
          <img src={expandAll} alt="" width="13.4551" height="13.4551" />
        </span>
      </label>
    </footer>
  );
}
