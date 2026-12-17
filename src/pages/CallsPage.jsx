import { useMemo, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Tabs from '../components/Tabs.jsx';
import Toolbar from '../components/Toolbar.jsx';
import CandidateTable from '../components/CandidateTable.jsx';
import Pagination from '../components/Pagination.jsx';
import { candidates } from '../data/candidates.js';

export default function CallsPage() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selected, setSelected] = useState(() => new Set());

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return candidates;
    return candidates.filter((c) =>
      [c.name, c.role, c.stage, c.status].some((v) => v.toLowerCase().includes(q)),
    );
  }, [search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const rows = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const toggle = (id) =>
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const toggleAll = (checked) =>
    setSelected((prev) => {
      const next = new Set(prev);
      rows.forEach((r) => (checked ? next.add(r.id) : next.delete(r.id)));
      return next;
    });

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
              search={search}
              onSearchChange={(v) => {
                setSearch(v);
                setPage(1);
              }}
              onRefresh={() => {
                setSearch('');
                setSelected(new Set());
                setPage(1);
              }}
            />
            <div className="content__table">
              <CandidateTable rows={rows} selected={selected} onToggle={toggle} onToggleAll={toggleAll} />
            </div>
          </div>
          <Pagination
            page={currentPage}
            totalPages={totalPages}
            onPageChange={(p) => setPage(Math.min(Math.max(p, 1), totalPages))}
            pageSize={pageSize}
            onPageSizeChange={(n) => {
              setPageSize(n);
              setPage(1);
            }}
          />
        </main>
      </div>
    </div>
  );
}
