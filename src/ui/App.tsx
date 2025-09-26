import { useMemo, useState } from 'react'
import { QrScanner } from './QrScanner'
import { AttendanceHistory } from './AttendanceHistory'
import { useAttendanceStore } from '../utils/attendanceStore'

export function App(): JSX.Element {
  const { records, addRecord, clear } = useAttendanceStore()
  const [activeTab, setActiveTab] = useState<'scan' | 'history'>('scan')

  const total = useMemo(() => records.length, [records])

  return (
    <div className="container">
      <header className="header">
        <h1>QR Attendance</h1>
        <nav className="tabs">
          <button
            className={activeTab === 'scan' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('scan')}
          >
            Scanner
          </button>
          <button
            className={activeTab === 'history' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('history')}
          >
            History ({total})
          </button>
        </nav>
      </header>

      <main className="main">
        {activeTab === 'scan' ? (
          <QrScanner onSubmit={addRecord} />
        ) : (
          <AttendanceHistory records={records} onReset={clear} />
        )}
      </main>

      <footer className="footer">
        <span>Works on Web/Android/iOS via Capacitor</span>
      </footer>
    </div>
  )
}


