import { useEffect, useRef, useState } from 'react';
import chevronDown from '../assets/icons/chevron-down.svg';
import refreshIcon from '../assets/icons/refresh.svg';
import divider from '../assets/icons/divider.svg';
import filterIcon from '../assets/icons/filter.svg';
import { agentLabel, statusLabel } from '../api/format.js';

function StatusFilter({ options, terminal, selected, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => {
      if (e.type === 'keydown' ? e.key === 'Escape' : !ref.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  const toggle = (status) =>
    onChange(selected.includes(status) ? selected.filter((s) => s !== status) : [...selected, status]);

  return (
    <div className="status-filter" ref={ref}>
      <button
        type="button"
        className={`icon-btn${selected.length ? ' icon-btn--active' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-label="Filter by status"
        aria-expanded={open}
      >
        <img src={filterIcon} alt="" width="20" height="20" />
        {selected.length > 0 && <span className="icon-btn__badge">{selected.length}</span>}
      </button>

      {open && (
        <div className="popover" role="dialog" aria-label="Status filter">
          <div className="popover__header">
            <span>Status</span>
            <div className="popover__links">
              {terminal.length > 0 && (
                <button type="button" onClick={() => onChange(terminal)}>Finished only</button>
              )}
              <button type="button" onClick={() => onChange([])} disabled={!selected.length}>Clear</button>
            </div>
          </div>
          <div className="popover__list">
            {options.map((status) => (
              <label key={status} className="popover__option">
                <input
                  type="checkbox"
                  className="checkbox"
                  checked={selected.includes(status)}
                  onChange={() => toggle(status)}
                />
                {statusLabel(status)}
              </label>
            ))}
            {options.length === 0 && <p className="popover__empty">Status list unavailable.</p>}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Toolbar({
  agents,
  agentId,
  onAgentChange,
  statuses,
  terminalStatuses,
  selectedStatuses,
  onStatusesChange,
  onRefresh,
  onExport,
  canExport,
  loading,
}) {
  return (
    <div className="toolbar">
      <div className="toolbar__left">
        <label className="table-search">
          <span className="table-search__columns">
            <select
              className="table-search__select"
              value={agentId}
              onChange={(e) => onAgentChange(e.target.value)}
              aria-label="Agent"
            >
              <option value="">All Agents</option>
              {agents.map((a) => (
                <option key={a} value={a}>{agentLabel(a)}</option>
              ))}
            </select>
            <img src={chevronDown} alt="" width="20" height="20" />
          </span>
        </label>
        <button
          type="button"
          className={`icon-btn${loading ? ' icon-btn--spinning' : ''}`}
          onClick={onRefresh}
          aria-label="Refresh"
        >
          <img src={refreshIcon} alt="" width="20" height="20" />
        </button>
        <span className="toolbar__divider">
          <img src={divider} alt="" width="32" height="1" />
        </span>
      </div>

      <div className="toolbar__right">
        <StatusFilter
          options={statuses}
          terminal={terminalStatuses}
          selected={selectedStatuses}
          onChange={onStatusesChange}
        />
        <div className="toolbar__actions">
          <button type="button" className="text-btn" onClick={onExport} disabled={!canExport}>
            Export
          </button>
        </div>
      </div>
    </div>
  );
}
