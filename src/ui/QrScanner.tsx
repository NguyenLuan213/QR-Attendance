import { useEffect, useRef, useState } from 'react'
import { BrowserMultiFormatReader, NotFoundException, Result } from '@zxing/library'

export type OnSubmitMssv = (mssv: string, scannedAtIso?: string) => { added: boolean; duplicate: boolean }

const ATTEND_PREFIX = 'ATTEND:'

export function QrScanner({ onSubmit }: { onSubmit: OnSubmitMssv }): JSX.Element {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const codeReaderRef = useRef<BrowserMultiFormatReader | null>(null)
  const lastTextRef = useRef<string | null>(null)
  const lastScanAtRef = useRef<number>(0)
  const startedRef = useRef<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [lastResult, setLastResult] = useState<string | null>(null)
  const [isScanning, setIsScanning] = useState<boolean>(false)
  const [manual, setManual] = useState<string>("")
  const [info, setInfo] = useState<string | null>(null)
  const [permissionError, setPermissionError] = useState<string | null>(null)

  useEffect(() => {
    if (startedRef.current) return
    startedRef.current = true
    const reader = new BrowserMultiFormatReader()
    codeReaderRef.current = reader

    async function start() {
      setError(null)
      setPermissionError(null)
      setIsScanning(true)
      try {
        if (!videoRef.current) return
        
        // Request camera permission first
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: true })
          videoRef.current.srcObject = stream
        } catch (permissionErr) {
          setPermissionError('Camera permission denied. Please allow camera access and refresh the page.')
          setIsScanning(false)
          return
        }
        
        reader.decodeFromVideoDevice(null, videoRef.current, (result: Result | undefined, err: unknown) => {
          if (result) {
            const text = result.getText()
            if (text && text.startsWith(ATTEND_PREFIX)) {
              const now = Date.now()
              const recently = now - lastScanAtRef.current < 1500
              if (!recently && text !== lastTextRef.current) {
                lastTextRef.current = text
                lastScanAtRef.current = now
                const mssv = text.substring(ATTEND_PREFIX.length).trim()
                const ts = new Date().toISOString()
                setLastResult(text)
                const res = onSubmit(mssv, ts)
                if (res.duplicate) {
                  setInfo(`Đã có MSSV ${mssv} trong ngày hôm nay`)
                } else if (res.added) {
                  setInfo(`Đã lưu MSSV ${mssv}`)
                }
              }
            }
          }
          if (err && !(err instanceof NotFoundException)) {
            setError(String(err))
          }
        })
      } catch (e) {
        setError((e as Error).message)
        setIsScanning(false)
      }
    }

    start()

    return () => {
      setIsScanning(false)
      try {
        reader.reset()
      } catch {}
      const stream = videoRef.current?.srcObject as MediaStream | undefined
      stream?.getTracks().forEach(t => t.stop())
      startedRef.current = false
    }
  }, [onSubmit])

  const handleRestart = () => { 
    setLastResult(null); 
    setInfo(null); 
    setError(null); 
    setPermissionError(null); 
    lastTextRef.current = null 
  }

  const submitManual = () => {
    const trimmed = manual.trim()
    if (!/^[0-9]{5,15}$/.test(trimmed)) {
      setError('MSSV không hợp lệ (chỉ số, 5-15 ký tự)')
      return
    }
    const ts = new Date().toISOString()
    const res = onSubmit(trimmed, ts)
    if (res.duplicate) {
      setInfo(`Đã có MSSV ${trimmed} trong ngày hôm nay`)
    } else if (res.added) {
      setInfo(`Đã lưu MSSV ${trimmed}`)
      setManual('')
    }
  }

  return (
    <section className="scanner">
      <div className="video-wrap">
        <video ref={videoRef} className="video" muted playsInline />
        <div className="overlay" />
      </div>
      <div className="scanner-controls">
        <button onClick={handleRestart} disabled={!isScanning}>Restart</button>
        {lastResult && <span className="ok">Last: {lastResult}</span>}
        {permissionError && <span className="err">{permissionError}</span>}
        {error && !permissionError && <span className="err">{error}</span>}
        {info && !error && !permissionError && <span className="ok">{info}</span>}
      </div>
      <p className="hint">Scan codes like "ATTEND:2112345"</p>
      {permissionError && (
        <div className="scanner-controls">
          <button onClick={() => window.location.reload()}>Refresh Page</button>
        </div>
      )}
      <div className="scanner-controls">
        <input
          value={manual}
          onChange={e => setManual(e.target.value)}
          placeholder="Nhập MSSV (khi không có QR)"
        />
        <button onClick={submitManual}>Thêm</button>
      </div>
    </section>
  )
}


