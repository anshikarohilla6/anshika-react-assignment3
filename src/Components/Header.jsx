export default function Header() {
  return (
    <header className="sb-header">
      {/* <div className="sb-header-tag">Student Dashboard</div> */}
      <h1 className="sb-title">
        Student <span className="sb-title-cyan">Scoreboard</span>
      </h1>
      <p className="sb-subtitle">
        Track, update and manage student scores
      </p>
    </header>
  );
}