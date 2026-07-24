# 📋 Dispatch - Kanban Task Board

A simple drag-and-drop task board to manage your work.

## What It Does

- Add, edit, and delete tasks
- Drag tasks between columns (To Do, In Progress, Done)
- Priority labels (High, Medium, Low)
- Search/filter tasks
- Auto-saves in browser

## How to Use

1. Type a task → pick priority → click Add
2. Drag and drop tasks between columns
3. Double-click to edit
4. Click × to delete
5. Use search bar to filter tasks

## Setup
git clone https://github.com/shivesh-mishra/kanbanboard.git
cd kanban-board

# Install dependencies
npm install

# Start the app
npm run dev 

Open http://localhost:5173

Tech Stack
React 18
Vite (build tool)
@dnd-kit (drag and drop)
CSS Modules (styling)


kanban-board/
├── src/
│   ├── components/
│   │   ├── AddTask/
│   │   ├── Board/
│   │   ├── Column/
│   │   ├── SearchBar/
│   │   └── TaskCard/
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   └── useDebounce.js
│   ├── utils/
│   │   ├── constants.js
│   │   └── taskHelpers.js
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js

Features
Drag and drop between columns
Inline task editing (double-click)
Priority labels with color coding
Search/filter tasks
Data persists in localStorage
Responsive design
Keyboard accessibl

# Author
Your Name - Shivesh Mishra

