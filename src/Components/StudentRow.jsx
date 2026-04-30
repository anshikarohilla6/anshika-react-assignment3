export default function StudentRow({
  s,
  editScores,
  handleEditChange,
  handleSave,
  handleDelete,
  PASS_THRESHOLD
}) {
  const pass = s.score >= PASS_THRESHOLD;

  const editVal =
    editScores[s.id] !== undefined
      ? editScores[s.id]
      : String(s.score);

  return (
    <tr className={pass ? "sb-row-pass" : "sb-row-fail"}>
      <td>{s.name}</td>

      <td className="sb-score">{s.score}</td>

      <td>
        <span className={`sb-badge ${pass ? "sb-pass" : "sb-fail"}`}>
          {pass ? "PASS" : "FAIL"}
        </span>
      </td>

      <td>
        <div className="sb-update-cell">
          <input
            className="sb-update-input"
            type="number"
            min={0}
            max={100}
            value={editVal}
            onChange={e => handleEditChange(s.id, e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSave(s.id)}
          />

          <button
            className="sb-save-btn"
            onClick={() => handleSave(s.id)}
          >
            SAVE
          </button>
        </div>
      </td>

      <td>
        <button
          className="sb-delete-btn"
          onClick={() => handleDelete(s.id)}
        >
          ✕
        </button>
      </td>
    </tr>
  );
}