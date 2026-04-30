export default function StudentForm({
  nameInput,
  scoreInput,
  setNameInput,
  setScoreInput,
  handleAdd,
  handleKeyDown
}) {
  return (
    <div className="sb-panel sb-form-panel">
      <div className="sb-panel-bar">
        <span className="sb-panel-label">REGISTER STUDENT</span>
      </div>

      <div className="sb-form-row">
        <input
          className="sb-form-input"
          type="text"
          placeholder="Student name"
          value={nameInput}
          onChange={e => setNameInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />

        <input
          className="sb-form-input"
          type="number"
          placeholder="Score (0-100)"
          min={0}
          max={100}
          value={scoreInput}
          onChange={e => setScoreInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />

        <button className="sb-form-btn" onClick={handleAdd}>
          + ADD
        </button>
      </div>
    </div>
  );
}