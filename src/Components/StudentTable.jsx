import StudentRow from "./StudentRow";

export default function StudentTable({
  students,
  editScores,
  handleEditChange,
  handleSave,
  handleDelete,
  PASS_THRESHOLD
}) {
  const total = students.length;

  return (
    <div className="sb-panel sb-table-panel">
      <div className="sb-panel-bar">
        <span className="sb-panel-label">STUDENT RECORDS</span>
        <span className="sb-table-count">
          {total} {total === 1 ? "entry" : "entries"}
        </span>
      </div>

      {students.length === 0 ? (
        <div className="sb-empty">
          NO RECORDS FOUND — ADD A STUDENT ABOVE
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Score</th>
              <th>Status</th>
              <th>Update</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {students.map(s => (
              <StudentRow
                key={s.id}
                s={s}
                editScores={editScores}
                handleEditChange={handleEditChange}
                handleSave={handleSave}
                handleDelete={handleDelete}
                PASS_THRESHOLD={PASS_THRESHOLD}
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}