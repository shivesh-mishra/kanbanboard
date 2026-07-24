import { useState } from 'react';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
  getFirstCollision,
} from '@dnd-kit/core';
import { COLUMNS } from '../../utils/constants.js';
import { groupTasksByColumn } from '../../utils/taskHelpers.js';
 import Column from '../Column/Column.jsx';
import TaskCard, { TaskCardPreview } from '../TaskCard/TaskCard.jsx';
import styles from './Board.module.css';
function customCollisionDetection(args) {
  const collisions = closestCorners(args);
  if (!collisions || collisions.length === 0) {
    return collisions;
  }
  const { active, droppableContainers } = args;
   const activeTask = args.active.data.current?.sortable?.containerId;
    const columnIds = COLUMNS.map(c => c.id);
    const columnCollisions = collisions.filter(collision => 
    columnIds.includes(collision.id)
  );
  if (columnCollisions.length > 0) {
    return [columnCollisions[0]];
  }  return collisions;
}
export default function Board({ tasks, onDelete, onMove, onEdit }) {
  const [dragging, setDragging] = useState(null);
  const byColumn = groupTasksByColumn(tasks);
   const colIds = COLUMNS.map(c => c.id);
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    })
  );
  function onDragStart(e) {
  const task = tasks.find(t => t.id === e.active.id);
    setDragging(task || null);
  }
  function onDragEnd(e) {
    const { active, over } = e;
    setDragging(null);
    if (!over) return;
     const activeId = active.id;
    const overId = over.id;
    const movingTask = tasks.find(t => t.id === activeId);
    if (!movingTask) return;
     if (colIds.includes(overId)) {
      const targetStatus = overId;
      if (movingTask.status !== targetStatus) {
        onMove(activeId, targetStatus);
      }
      return;
    }
    const overTask = tasks.find(t => t.id === overId);
       if (overTask) {
    if (overTask.status === movingTask.status) {
      return;
      }
      return;
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={customCollisionDetection}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
    >
  <div className={styles.board}>
        {COLUMNS.map(col => (
          <Column
            key={col.id}
            column={col}
            tasks={byColumn[col.id]}
            onDelete={onDelete}
            onMove={onMove}
            onEdit={onEdit}
          />
        ))}
      </div>

      <DragOverlay>
        {dragging ? <TaskCardPreview task={dragging} /> : null}
      </DragOverlay>
    </DndContext>
  );
}