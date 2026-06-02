import { useCallback, useEffect, useRef, useState } from 'react'
import { defaultResumeData, migrateResumeData, type ResumeData } from '../types/resume'

const STORAGE_KEY = 'resume-builder-data'
const SAVE_DEBOUNCE_MS = 500

export type SaveStatus = 'saved' | 'saving' | 'error'

export function useResumeStorage() {
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('saved')
  const [lastSaved, setLastSaved] = useState<string>('')
  const [data, setData] = useState<ResumeData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        const migrated = migrateResumeData(parsed)
        setLastSaved(new Date().toLocaleTimeString('zh-CN'))
        return migrated
      }
    } catch {
      /* ignore, fall through to default */
    }
    return defaultResumeData()
  })

  const dataRef = useRef(data)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    dataRef.current = data
  }, [data])

  const persist = useCallback((value: ResumeData) => {
    setSaveStatus('saving')
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
      setSaveStatus('saved')
      setLastSaved(new Date().toLocaleTimeString('zh-CN'))
    } catch {
      setSaveStatus('error')
    }
  }, [])

  useEffect(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
    }
    timerRef.current = setTimeout(() => {
      persist(dataRef.current)
    }, SAVE_DEBOUNCE_MS)

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [data, persist])

  const reset = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
    }
    const empty = defaultResumeData()
    setData(empty)
    persist(empty)
  }, [persist])

  return { data, setData, reset, saveStatus, lastSaved }
}
