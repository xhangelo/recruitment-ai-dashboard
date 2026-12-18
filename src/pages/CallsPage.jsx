import { useCallback, useEffect, useRef, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Tabs from '../components/Tabs.jsx';
import Toolbar from '../components/Toolbar.jsx';
import CandidateTable from '../components/CandidateTable.jsx';
import Pagination from '../components/Pagination.jsx';
import { fetchCallOptions, fetchCalls } from '../api/voice.js';
import { agentLabel, statusLabel } from '../api/format.js';

function exportCsv(rows) {
  const header = ['job_id', 'xh_id', 'agent', 'status', 'last_contacted_at'];
  const lines = rows.map((r) =>
    [r.job_id, r.xh_id, agentLabel(r.agent_id), statusLabel(r.status), r.last_contacted_at ?? '']
      .map((v) => `"${String(v).replace(/"/g, '""')}"`)
      .join(','),
  );
  const blob = new Blob([[header.join(','), ...lines].join('\n')], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `calls-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function CallsPage() {
  const [options, setOptions] = useState({ statuses: [], terminal_statuses: [], agents: [] });
  const [agentId, setAgentId] = useState('');
  const [statuses, setStatuses] = useState([]);
  const [pageSize, setPageSize] = useState(20);

  // Cursor paging: cursors[i] is the cursor that loads page i+1 (null = first page).
  const [cursors, setCursors] = useState([null]);
  const [rows, setRows] = useState([]);
  const [nextCursor, setNextCursor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);
  const requestId = useRef(0);

  const page = cursors.length;
  const cursor = cursors[cursors.length - 1];

  useEffect(() => {
    fetchCallOptions()
      .then(setOptions)
      .catch(() => {
        /* filters fall back to empty lists; the table still loads */
      });
  }, []);

  useEffect(() => {
    const id = ++requestId.current;
    setLoading(true);
    setError('');
    fetchCalls({ statuses, agentId, limit: pageSize, cursor })
      .then((data) => {
        if (id !== requestId.current) return; // a newer request replaced this one
        setRows(data.items ?? []);
        setNextCursor(data.next_cursor ?? null);
      })
      .catch((err) => {
        if (id !== requestId.current) return;
        setRows([]);
        setNextCursor(null);
        setError(err.message || 'Could not load calls.');
      })
      .finally(() => {
        if (id === requestId.current) setLoading(false);
      });
  }, [statuses, agentId, pageSize, cursor, reloadKey]);

  // Any filter change starts again from the first page.
  const resetTo = useCallback((apply) => {
    apply();
    setCursors([null]);
  }, []);

  return (
    <div className="app">
      <Navbar />
      <div className="app__body">
        <Sidebar />
        <main className="content">
          <div className="content__header">
            <Tabs active="Calls" />
          </div>
          <div className="content__main">
            <Toolbar
              agents={options.agents}
              agentId={agentId}
              onAgentChange={(v) => resetTo(() => setAgentId(v))}
              statuses={options.statuses}
              terminalStatuses={options.terminal_statuses}
              selectedStatuses={statuses}
              onStatusesChange={(v) => resetTo(() => setStatuses(v))}
              onRefresh={() => resetTo(() => setReloadKey((k) => k + 1))}
              onExport={() => exportCsv(rows)}
              canExport={rows.length > 0}
              loading={loading}
            />
            <div className="content__table">
              <CandidateTable
                rows={rows}
                loading={loading}
                error={error}
                onRetry={() => setReloadKey((k) => k + 1)}
              />
            </div>
          </div>
          <Pagination
            page={page}
            hasPrev={page > 1}
            hasNext={Boolean(nextCursor)}
            onPrev={() => setCursors((c) => c.slice(0, -1))}
            onNext={() => nextCursor && setCursors((c) => [...c, nextCursor])}
            pageSize={pageSize}
            onPageSizeChange={(n) => resetTo(() => setPageSize(n))}
            disabled={loading}
          />
        </main>
      </div>
    </div>
  );
}
