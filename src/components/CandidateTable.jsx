import callEndIcon from '../assets/icons/call-end.svg';
import { agentLabel, formatDateTime, statusLabel, statusTone } from '../api/format.js';

function StatusTag({ status }) {
  const tone = statusTone(status);
  return (
    <span className={`tag tag--${tone}`}>
      {status === 'COMPLETED' && (
        <span className="tag__icon">
          <img src={callEndIcon} alt="" width="16" height="16" />
        </span>
      )}
      {statusLabel(status)}
    </span>
  );
}

function LastContacted({ value }) {
  const parts = formatDateTime(value);
  if (!parts) return <span className="datetime datetime--empty">Never dialled</span>;
  return (
    <span className="datetime" title={value}>
      {parts[0]}
      <br />
      {parts[1]}
    </span>
  );
}

function Message({ children }) {
  return <div className="table__empty">{children}</div>;
}

export default function CandidateTable({ rows, loading, error, onRetry }) {
  return (
    <div className="table" role="table" aria-busy={loading}>
      <div className="table__row table__row--header" role="row">
        <div className="table__cell" role="columnheader">Candidate</div>
        <div className="table__cell" role="columnheader">Agent</div>
        <div className="table__cell" role="columnheader">Last Contacted</div>
        <div className="table__cell" role="columnheader">Status</div>
      </div>

      {error ? (
        <Message>
          {error}
          <button type="button" className="text-btn table__retry" onClick={onRetry}>
            Try again
          </button>
        </Message>
      ) : loading && rows.length === 0 ? (
        <Message>Loading calls…</Message>
      ) : rows.length === 0 ? (
        <Message>No calls match these filters.</Message>
      ) : (
        <div className={loading ? 'table__body table__body--loading' : 'table__body'}>
          {rows.map((row, i) => (
            <div
              key={row.job_id}
              className={`table__row${i % 2 === 1 ? ' table__row--shaded' : ''}`}
              role="row"
            >
              <div className="table__cell" role="cell">
                <div className="candidate">
                  <span className="candidate__name candidate__id" title={`Job ${row.job_id}`}>
                    {row.xh_id}
                  </span>
                </div>
              </div>
              <div className="table__cell" role="cell">
                <span className="tag tag--indigo" title={row.agent_id}>
                  {agentLabel(row.agent_id)}
                </span>
              </div>
              <div className="table__cell" role="cell">
                <LastContacted value={row.last_contacted_at} />
              </div>
              <div className="table__cell" role="cell">
                <StatusTag status={row.status} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
