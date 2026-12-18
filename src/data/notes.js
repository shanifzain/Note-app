export const STORAGE_KEY = 'daybook-notes-v1'

const starterNotes = [
  {
    id: 'welcome-note',
    title: 'A little space to think',
    content: 'Good ideas rarely arrive in a straight line. Leave yourself a note, make a list, or save the small things you don’t want to forget.',
    createdAt: '2026-02-14T09:30:00.000Z',
    updatedAt: '2026-02-14T09:30:00.000Z',
  },
  {
    id: 'weekend-note',
    title: 'Weekend market',
    content: 'Pick up sourdough, tulips, and the good olive oil. Ask Maya if she wants to come along.',
    createdAt: '2026-02-13T16:20:00.000Z',
    updatedAt: '2026-02-13T16:20:00.000Z',
  },
  {
    id: 'project-note',
    title: 'Ideas for the studio',
    content: 'A few things to try next week: move the big table toward the window, make a tiny reference wall, and leave Friday open for experiments.',
    createdAt: '2026-02-11T11:05:00.000Z',
    updatedAt: '2026-02-11T11:05:00.000Z',
  },
]

export function readNotes() {
  try {
    const storedNotes = localStorage.getItem(STORAGE_KEY)
    return storedNotes ? JSON.parse(storedNotes) : starterNotes
  } catch {
    return starterNotes
  }
}
