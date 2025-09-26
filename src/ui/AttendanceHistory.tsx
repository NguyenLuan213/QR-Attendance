import { useMemo } from 'react'
import { AttendanceRecord } from '../utils/attendanceStore'

export function AttendanceHistory({
  records,
  onReset
}: {
  records: AttendanceRecord[]
  onReset: () => void
}): JSX.Element {
  const csvData = useMemo(() => {
    const header = ['MSSV', 'Timestamp']
    const rows = records.map(r => [r.mssv, r.scannedAt])
    const csv = [header, ...rows]
      .map(cols => cols.map(v => '"' + String(v).replace(/"/g, '""') + '"').join(','))
      .join('\n')
    return new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  }, [records])

  const csvUrl = useMemo(() => URL.createObjectURL(csvData), [csvData])

  return (
    <section className="history">
      <div className="actions">
        <a href={csvUrl} download={`attendance_${new Date().toISOString().slice(0,10)}.csv`} className="btn">
          Export CSV
        </a>
        <button className="btn danger" onClick={onReset} disabled={records.length === 0}>
          Reset
        </button>
      </div>
      <ul className="list">
        {records.length === 0 ? (
          <li className="empty">No records yet. Scan a code to add one.</li>
        ) : (
          records.map((r, idx) => (
            <li key={`${r.mssv}-${r.scannedAt}-${idx}`} className="item">
              <span className="mssv">{r.mssv}</span>
              <span className="time">{new Date(r.scannedAt).toLocaleString()}</span>
            </li>
          ))
        )}
      </ul>
    </section>
  )}


