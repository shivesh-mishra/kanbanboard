import { useState, useEffect, useRef } from 'react'
import styles from './SearchBar.module.css'

export default function SearchBar({ onSearch }) {
  const [raw, setRaw] = useState('')
const [debounced, setDebounced] = useState('')
  const timeoutRef = useRef(null)
   useEffect(() => {
  clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => {
      setDebounced(raw)
    }, 200)
     return () => clearTimeout(timeoutRef.current)
  }, [raw])
  useEffect(() => {
    onSearch(debounced)
  }, [debounced, onSearch])
  return (
    <div className={styles.wrapper}>
    <span className={styles.icon} aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
           <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
     </span>
      <input
        type="search"
        className={styles.input}
        placeholder="Filter tasks…"
        value={raw}
        onChange={(e) => setRaw(e.target.value)}
        aria-label="Filter tasks by keyword"
      />
    </div>
  )
}