import { useState, useRef, useEffect, memo } from 'react';
import styles from './TaskCard.module.css';
import { getAdjacentColumn } from '../../utils/taskHelpers.js';

 const PRIORITY_COLORS = {
  High: '#c4432b',
  Medium: '#c48a2b',
  Low: '#3b7a57'
};
export default memo(function TaskCard({ task, onDelete, onMove, onEdit }) {
const [isEditing, setIsEditing] = useState(false);
   const [editText, setEditText] = useState(task.text);
  const inputRef = useRef(null);
  useEffect(() => {
    setEditText(task.text);
  }, [task.text]);

   useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
       inputRef.current.select();
    }
  }, [isEditing]);
  const handleStartEditing = () => {
 setIsEditing(true);
    setEditText(task.text);
  };
  const handleSaveEdit = () => {
    const trimmedText = editText.trim();
    if (!trimmedText) {
       setIsEditing(false);
      setEditText(task.text);
         return;
    }
  if (trimmedText !== task.text) {
      onEdit(task.id, trimmedText);
    }
    setIsEditing(false);
  };
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    }
    if (e.key === 'Escape') {
      setIsEditing(false);
      setEditText(task.text);
    }
  };
  const canMoveLeft = task.status !== 'todo';
 const canMoveRight = task.status !== 'done';
  const priorityLabel = task.priority || 'Medium';
  const priorityColor = PRIORITY_COLORS[priorityLabel] || '#666';
  return (
     <div className={styles.card}>
      <div className={styles.topRow}>
        <span 
          className={styles.pin} 
          style={{ backgroundColor: priorityColor }}
          aria-hidden="true"
        />
      <span className={styles.priorityLabel}>{priorityLabel}</span>
        <button 
          className={styles.dragHandle} 
          aria-label="Drag to reorder"
        >
          ⋮
        </button>
      </div>
       {isEditing ? (
        <input
          ref={inputRef}
          type="text"
          className={styles.editInput}
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
        onBlur={handleSaveEdit}
          onKeyDown={handleKeyDown}
           aria-label="Edit task text"
        />
      ) :
       (
        <p 
          className={styles.text} 
          onDoubleClick={handleStartEditing}
        >
          {task.text}
        </p>
      )}
      <div className={styles.actions}>
        <button
         className={styles.moveBtn}
           onClick={() => onMove(task.id, getAdjacentColumn(task.status, false))}
          disabled={!canMoveLeft}
          aria-label="Move to previous column"
        >
           ←
        </button>
 

        <button
        className={styles.moveBtn}
          onClick={() => onMove(task.id, getAdjacentColumn(task.status, true))}
          disabled={!canMoveRight}
           aria-label="Move to next column"
        >
          →
        </button>
        <button
          className={styles.deleteBtn}
          onClick={() => onDelete(task.id)}
           aria-label="Delete task"
        >
          ×
        </button>
      </div>
    </div>
  );
});
export function TaskCardPreview({ task }) {
  const priorityLabel = task.priority || 'Medium';
  const priorityColor = PRIORITY_COLORS[priorityLabel] || '#666';
  return (
   <div className={styles.previewCard}>
      <div className={styles.topRow}>
        <span 
          className={styles.pin} 
        style={{ backgroundColor: priorityColor }}
          aria-hidden="true"
        />
        <span className={styles.priorityLabel}>{priorityLabel}</span>
      </div>
       <p className={styles.previewText}>
        {task.text}
      </p>
    </div>
  );
}