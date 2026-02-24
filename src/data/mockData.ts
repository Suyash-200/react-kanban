import type { Column } from "../types/kanban.types";


export const initialColumns: Column[] = [
  {
    id: 'todo',
    title: 'To Do',
    cards: [
      { id: '1', title: 'Design new feature', column: 'todo', order: 0 },
      { id: '2', title: 'Write documentation', column: 'todo', order: 1 },
      { id: '3', title: 'Review pull requests', column: 'todo', order: 2 },
    ],
  },
  {
    id: 'inProgress',
    title: 'In Progress',
    cards: [
      { id: '4', title: 'Implement API integration', column: 'inProgress', order: 0 },
      { id: '5', title: 'Fix responsive layout', column: 'inProgress', order: 1 },
    ],
  },
  {
    id: 'done',
    title: 'Done',
    cards: [
      { id: '6', title: 'Setup project structure', column: 'done', order: 0 },
      { id: '7', title: 'Configure CI/CD', column: 'done', order: 1 },
    ],
  },
];