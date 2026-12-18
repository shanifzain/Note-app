# Daybook

Daybook is a minimal, responsive note-taking app for capturing thoughts, ideas, and reminders in one focused workspace.

## Features

- Create, edit, and delete notes
- Search notes by title or content
- Save notes automatically in browser local storage
- Responsive layout for mobile and desktop

## Project Structure

- `src/App.jsx` — note state, search, and app layout
- `src/components/NoteCard.jsx` — individual note display and actions
- `src/components/NoteEditor.jsx` — create and edit form
- `src/data/notes.js` — starter notes and local storage loading
- `src/App.css` — app and component styles

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS 4
- ESLint

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm

### Installation

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |

## Data Storage

Notes are stored in the browser under the local storage key `daybook-notes-v1`. Data remains in the current browser and does not sync between devices or browsers.
