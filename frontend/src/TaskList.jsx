const LABEL = { low: 'Rendah', medium: 'Sedang', high: 'Tinggi' }

export default function TaskList({ tasks, onRemove }) {
  if (tasks.length === 0) {
    return <p className="empty">Belum ada task. Tambahkan task pertamamu lewat form.</p>
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li key={task.id} className="task">
          <div className="task-body">
            <div className="task-head">
              <span className={`badge badge-${task.prioritas}`}>{LABEL[task.prioritas]}</span>
              <h3>{task.judul}</h3>
            </div>
            {task.deskripsi && <p>{task.deskripsi}</p>}
          </div>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => onRemove(task.id)}
            aria-label={`Hapus task ${task.judul}`}
          >
            Hapus
          </button>
        </li>
      ))}
    </ul>
  )
}
