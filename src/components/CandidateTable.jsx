import metaIcon from '../assets/icons/meta.svg';
import callEndIcon from '../assets/icons/call-end.svg';

function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function StageTag({ stage }) {
  const highlighted = stage !== 'Registration Outreach';
  return <span className={`tag${highlighted ? ' tag--indigo' : ' tag--plain'}`}>{stage}</span>;
}

function StatusTag({ status }) {
  if (status === 'Call Success') {
    return (
      <span className="tag tag--success">
        <span className="tag__icon">
          <img src={callEndIcon} alt="" width="16" height="16" />
        </span>
        Call Success
      </span>
    );
  }
  return <span className="tag tag--grey">{status}</span>;
}

export default function CandidateTable({ rows, selected, onToggle, onToggleAll }) {
  const allSelected = rows.length > 0 && rows.every((r) => selected.has(r.id));

  return (
    <div className="table" role="table">
      <div className="table__row table__row--header" role="row">
        <div className="table__cell table__cell--candidate" role="columnheader">
          <span className="checkbox-wrap">
            <input
              type="checkbox"
              className="checkbox"
              checked={allSelected}
              onChange={() => onToggleAll(!allSelected)}
              aria-label="Select all"
            />
          </span>
          Candidate
        </div>
        <div className="table__cell" role="columnheader">Last Contacted</div>
        <div className="table__cell" role="columnheader">Stage</div>
        <div className="table__cell table__cell--center" role="columnheader">Completion %</div>
        <div className="table__cell" role="columnheader">Status</div>
      </div>

      {rows.map((row, i) => (
        <div
          key={row.id}
          className={`table__row${i % 2 === 1 ? ' table__row--shaded' : ''}${
            selected.has(row.id) ? ' table__row--selected' : ''
          }`}
          role="row"
          onClick={() => onToggle(row.id)}
        >
          <div className="table__cell table__cell--candidate" role="cell">
            <span className="avatar">{initials(row.name)}</span>
            <div className="candidate">
              <span className="candidate__name">{row.name}</span>
              <span className="candidate__meta">
                <img src={metaIcon} alt="Meta lead" width="30" height="30" className="candidate__source" />
                {row.role}
              </span>
            </div>
          </div>
          <div className="table__cell" role="cell">
            <span className="datetime">
              {row.date}
              <br />
              {row.time}
            </span>
          </div>
          <div className="table__cell" role="cell">
            <StageTag stage={row.stage} />
          </div>
          <div className="table__cell table__cell--center" role="cell">
            <span className="completion">{row.completion}</span>
          </div>
          <div className="table__cell" role="cell">
            <StatusTag status={row.status} />
          </div>
        </div>
      ))}

      {rows.length === 0 && <div className="table__empty">No candidates match your search.</div>}
    </div>
  );
}
