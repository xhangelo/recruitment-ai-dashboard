import aiIcon from '../assets/icons/nav-ai.svg';

export default function Sidebar() {
  return (
    <nav className="sidebar" aria-label="Main">
      <div className="sidebar__item sidebar__item--active">
        <span className="sidebar__icon" title="Recruitment AI">
          <img src={aiIcon} alt="Recruitment AI" width="24" height="24" />
        </span>
      </div>
    </nav>
  );
}
