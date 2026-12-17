import chevronDown from '../assets/icons/chevron-down.svg';
import searchIcon from '../assets/icons/search.svg';
import refreshIcon from '../assets/icons/refresh.svg';
import divider from '../assets/icons/divider.svg';
import filterIcon from '../assets/icons/filter.svg';
import calendarIcon from '../assets/icons/calendar.svg';

export default function Toolbar({ search, onSearchChange, onRefresh }) {
  return (
    <div className="toolbar">
      <div className="toolbar__left">
        <div className="table-search">
          <button type="button" className="table-search__columns">
            All Columns
            <img src={chevronDown} alt="" width="20" height="20" />
          </button>
          <label className="table-search__field">
            <input
              type="search"
              placeholder="Search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search candidates"
            />
            <img src={searchIcon} alt="" width="20" height="20" />
          </label>
        </div>
        <button type="button" className="icon-btn" onClick={onRefresh} aria-label="Refresh">
          <img src={refreshIcon} alt="" width="20" height="20" />
        </button>
        <span className="toolbar__divider">
          <img src={divider} alt="" width="32" height="1" />
        </span>
      </div>

      <div className="toolbar__right">
        <button type="button" className="icon-btn" aria-label="Filter">
          <img src={filterIcon} alt="" width="20" height="20" />
        </button>
        <div className="toolbar__actions">
          <button type="button" className="text-btn">Export</button>
          <button type="button" className="date-btn">
            <img src={calendarIcon} alt="" width="20" height="20" />
            Jun 28 - Jul 28
          </button>
        </div>
      </div>
    </div>
  );
}
