import { useState } from 'react'

const KOSONG = { judul: '', deskripsi: '', prioritas: 'medium' }

export default function TaskForm({ onSubmit, onAuthError }) {
  const [form, setForm] = useState(KOSONG)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  function update(field) {
    return (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    try {
      const body = { judul: form.judul, prioritas: form.prioritas }
      if (form.deskripsi.trim()) body.deskripsi = form.deskripsi
      await onSubmit(body)
      setForm(KOSONG)
    } catch (err) {
      if (err.status === 401) onAuthError(err)
      else setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label>
        Judul
        <input value={form.judul} onChange={update('judul')} minLength={3} maxLength={200} required />
      </label>

      <label>
        <span>
          Deskripsi <span className="muted">(opsional)</span>
        </span>
        <textarea value={form.deskripsi} onChange={update('deskripsi')} maxLength={500} rows={4} />
      </label>

      <label>
        Prioritas
        <select value={form.prioritas} onChange={update('prioritas')}>
          <option value="low">Rendah</option>
          <option value="medium">Sedang</option>
          <option value="high">Tinggi</option>
        </select>
      </label>

      {error && <p className="alert">{error}</p>}

      <button type="submit" className="btn-primary" disabled={saving}>
        {saving ? 'Menyimpan...' : 'Tambah task'}
      </button>
    </form>
  )
}
