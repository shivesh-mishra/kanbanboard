import { useMemo } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import TaskCard from '../TaskCard/TaskCard.jsx';
import styles from './Column.module.css';

export default function Column({ column, tasks, onDelete, onEdit, onMove }) {
   const { setNodeRef, isOver } = useDroppable({ 
    id: column.id 
  });
const sortedTasks = useMemo(() => {
    return [...tasks].sort((a, b) => (a.order || 0) - (b.order || 0));
  }, [tasks]);
   const taskIds = sortedTasks.map(t => t.id);
  return (
    <div className={styles.column}>
      <div className={styles.header}>
         <h2 className={styles.title}>{column.label}</h2>
        <span className={styles.count}>{tasks.length}</span>
      </div>
      <div
        ref={setNodeRef}
         className={`${styles.dropZone} ${isOver ? styles.dropZoneActive : ''}`}
      >
        <SortableContext
        items={taskIds}
          strategy={verticalListSortingStrategy}
        >
          {sortedTasks.length === 0 ? (
            <p className={styles.empty}>No tasks here yet.</p>
          ) : (
            sortedTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onDelete={onDelete}
                onMove={onMove}
                onEdit={onEdit}
              />
            ))
          )}
        </SortableContext>
      </div>
    </div>
  );
}