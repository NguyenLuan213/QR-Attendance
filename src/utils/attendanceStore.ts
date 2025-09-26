import { useCallback, useEffect, useMemo, useState } from 'react'

export type AttendanceRecord = {
  mssv: string
  scannedAt: string
}

const STORAGE_KEY = 'qr_attendance_records_v1'

function readFromStorage(): AttendanceRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as AttendanceRecord[]
    if (!Array.isArray(parsed)) return []
    return parsed
  } catch {
    return []
  }
}

function writeToStorage(records: AttendanceRecord[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records))
}

export function useAttendanceStore() {
  const [records, setRecords] = useState<AttendanceRecord[]>(() => readFromStorage())

  useEffect(() => {
    writeToStorage(records)
  }, [records])

  function isSameLocalDay(aIso: string, bIso: string): boolean {
    const a = new Date(aIso)
    const b = new Date(bIso)
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
  }

  const addRecord = useCallback((mssv: string, scannedAtIso?: string): { added: boolean; duplicate: boolean } => {
    const normalized = mssv.trim()
    if (!/^[0-9]{5,15}$/.test(normalized)) {
      return { added: false, duplicate: false }
    }
    const nowIso = scannedAtIso ?? new Date().toISOString()
    let duplicate = false
    const entry: AttendanceRecord = { mssv: normalized, scannedAt: nowIso }
    setRecords(prev => {
      const kept: AttendanceRecord[] = []
      let updated: AttendanceRecord | null = null
      for (const r of prev) {
        if (r.mssv === normalized && isSameLocalDay(r.scannedAt, nowIso)) {
          // merge: keep the latest timestamp (now)
          if (!updated) updated = entry
          duplicate = true
          continue
        }
        kept.push(r)
      }
      return [updated ?? entry, ...kept]
    })
    return { added: !duplicate, duplicate }
  }, [])

  const clear = useCallback(() => setRecords([]), [])

  const dedupe = useCallback(() => {
    setRecords(prev => {
      const latestByKey = new Map<string, AttendanceRecord>()
      for (const r of prev) {
        const d = new Date(r.scannedAt)
        const key = `${r.mssv}|${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
        const existing = latestByKey.get(key)
        if (!existing || new Date(existing.scannedAt) < d) {
          latestByKey.set(key, r)
        }
      }
      // keep order by timestamp desc
      return Array.from(latestByKey.values()).sort((a, b) => (a.scannedAt < b.scannedAt ? 1 : -1))
    })
  }, [])

  return useMemo(() => ({ records, addRecord, clear, dedupe }), [records, addRecord, clear, dedupe])
}


