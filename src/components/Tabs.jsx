const TABS = ['Documents', 'Calls'];

export default function Tabs({ active = 'Calls' }) {
  return (
    <div className="tabs" role="tablist">
      {TABS.map((tab) => (
        <button
          key={tab}
          type="button"
          role="tab"
          aria-selected={tab === active}
          className={`tabs__tab${tab === active ? ' tabs__tab--active' : ''}`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
