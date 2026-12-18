import chevronLeft from '../assets/icons/chevron-left.svg';
import chevronRight from '../assets/icons/chevron-right.svg';
import expandAll from '../assets/icons/expand-all.svg';

const PAGE_SIZES = [10, 20, 50, 100];

// The API pages with a cursor, so only Previous / Next are possible.
export default function Pagination({ page, hasPrev, hasNext, onPrev, onNext, pageSize, onPageSizeChange, disabled }) {
  return (
    <footer className="pagination">
      <div className="pagination__pages">
        <button
          type="button"
          className="page-btn page-btn--icon"
          onClick={onPrev}
          disabled={disabled || !hasPrev}
          aria-label="Previous page"
        >
          <img src={chevronLeft} alt="" width="20" height="20" />
        </button>
        <span className="page-btn page-btn--active" aria-current="page" aria-label={`Page ${page}`}>
          {page}
        </span>
        <button
          type="button"
          className="page-btn page-btn--icon"
          onClick={onNext}
          disabled={disabled || !hasNext}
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
