import { useState } from 'react'
import { PRIORITY_ORDER } from '../../utils/constants'
import styles from './AddTask.module.css'

 export default function AddTask({ onAdd }) {
    const [text, setText] = useState('')
   const [priority, setPriority] = useState('Medium')
  function handleSubmit(e) {
    e.preventDefault()
     const trimmed = text.trim()
  if (!trimmed) return
    onAdd({ text: trimmed, priority })
     setText('')
  }
  return (
<form className={styles.form} onSubmit={handleSubmit}>
       <input
        type="text"
      className={styles.input}
        placeholder="Describe a new task..."
        value={text}
         onChange={(e) => setText(e.target.value)}
 />
    <select
        className={styles.select}
         value={priority}
          onChange={(e) => setPriority(e.target.value)}
    >
        {PRIORITY_ORDER.map((p) => (
          <option key={p} value={p}>
        {p}
        </option>
        ))}
      </select>
       <button type="submit" className={styles.submit}>
        + Add
      </button>
    </form>
  )
}