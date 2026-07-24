import { useState, useMemo, useCallback } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage.js';
import { generateId, filterTasksByTerm } from './utils/taskHelpers.js';
import Board from './components/Board/Board.jsx';
import AddTask from './components/AddTask/AddTask.jsx';
import SearchBar from './components/SearchBar/SearchBar.jsx';

export default function App() {
  const [tasks, setTasks] = useLocalStorage('kanban-tasks', []);
  const [searchTerm, setSearchTerm] = useState('');

  const visibleTasks = useMemo(
   () => filterTasksByTerm(tasks, searchTerm),
    [tasks, searchTerm]
  );

  const addTask = useCallback(({ text, priority }) => {
    setTasks(prev => {
    const maxOrder = prev.reduce((max, t) => Math.max(max, t.order || 0), 0);
      return [...prev, {
         id: generateId(),
        text,
        priority,
        status: 'todo',
      order: maxOrder + 1
      }];
    });
  }, [setTasks]);

  const deleteTask = useCallback((taskId) => {
  setTasks(prev => prev.filter(t => t.id !== taskId));
  }, [setTasks]);

   const moveTask = useCallback((taskId, newStatus) => {
     setTasks(prev => prev.map(t =>
      t.id === taskId ? { ...t, status: newStatus } : t
    ));
  }, [setTasks]);

  const editTask = useCallback((taskId, newText) => {
    setTasks(prev => prev.map(t =>
      t.id === taskId ? { ...t, text: newText } : t
    ));
  }, [setTasks]);

  return (
   <div className="app-shell">
       <header className="app-header">
        <div>
          <h1 className="app-header__title">
            <span className="stamp" aria-hidden="true" />
            Dispatch
      </h1>
          <p className="app-header__subtitle">Sprint 05 — Task Board</p>
        </div>
      </header>
      <div className="app-toolbar">
        <AddTask onAdd={addTask} />
         <SearchBar onSearch={setSearchTerm} />
      </div>
      {visibleTasks.length === 0 ? (
        <p className="empty-board">
           {searchTerm ? `No tasks match "${searchTerm}". Try a different keyword.` : "No tasks yet. Click 'Add Task' to get started! 🚀"}
        </p>
      ) : (
        <Board
          tasks={visibleTasks}
          onDelete={deleteTask}
          onMove={moveTask}
           onEdit={editTask}
        />
      )}
    </div>
  );
}