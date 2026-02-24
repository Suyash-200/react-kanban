📋 Kanban Board Component
A feature-rich, responsive Kanban board built with React, TypeScript, and Tailwind CSS. This component provides a intuitive task management interface with drag-and-drop functionality, inline editing, and mobile-responsive design.

✨ Features
Core Functionality
Three Default Columns: Todo, In Progress, Done

Add/Delete Cards: Easily add new tasks or remove existing ones

Drag & Drop: Intuitive drag-and-drop between columns

Card Order Preservation: Maintains card order within each column

Inline Editing: Edit card titles directly with Enter to save, Escape to cancel

Technical Highlights
⚛️ React 18 with Hooks

📘 TypeScript for type safety

🎨 Tailwind CSS for styling

🎯 Context API for state management

📱 Fully Responsive (mobile-first design)

🧩 Modular Component Structure: Board → Column → Card

UI/UX Features
Clean, minimal interface

Hover effects for actions

Smooth transitions

Card count indicators

Visual feedback for drag operations

Mobile-optimized stacked layout

🚀 Live Demo
[Add your demo link here]

📦 Installation
bash
# Clone the repository
git clone https://github.com/yourusername/kanban-board.git

# Navigate to project directory
cd kanban-board

# Install dependencies
npm install

# Install required packages
npm install react-icons

# Start the development server
npm start
🛠️ Technologies Used
React - UI library

TypeScript - Type safety

Tailwind CSS - Styling

React Icons - Icon components

HTML5 Drag & Drop API - Drag-and-drop functionality

📁 Project Structure
text
src/
├── components/
│   ├── KanbanBoard.tsx        # Main board component
│   ├── Column.tsx             # Column container
│   ├── Card.tsx               # Individual card component
│   └── AddCardForm.tsx        # Form for adding new cards
├── context/
│   └── KanbanContext.tsx      # State management
├── types/
│   └── kanban.types.ts        # TypeScript interfaces
├── data/
│   └── mockData.ts            # Initial mock data
├── App.tsx                     # Root component
└── index.css                   # Global styles
🎯 Component API
KanbanBoard
Main board component that orchestrates columns and cards.

tsx
<KanbanBoard />
Column Props
typescript
interface ColumnProps {
  column: Column;              // Column data
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, columnId: string) => void;
  onCardDragStart: (e: React.DragEvent, cardId: string, sourceColumn: string, index: number) => void;
  onCardDrop: (e: React.DragEvent, destinationColumn: string, index: number) => void;
}
Card Props
typescript
interface CardProps {
  card: Card;                  // Card data
  index: number;               // Position in column
  columnId: string;            // Parent column ID
  onDragStart: (e: React.DragEvent, cardId: string, sourceColumn: string, index: number) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, destinationColumn: string, index: number) => void;
}
🎨 Styling
The component uses Tailwind CSS with a clean, minimal design:

Desktop: Horizontal columns with equal width

Mobile: Vertical stacked columns

Cards: White cards with subtle shadows and hover effects

Actions: Icons appear on hover for clean interface

Colors: Neutral grays with blue accents for primary actions

📱 Responsive Breakpoints
Mobile: < 768px - Columns stack vertically

Desktop: ≥ 768px - Columns display horizontally

🔧 State Management
The application uses React Context for state management with the following actions:

typescript
interface KanbanContextType {
  columns: Column[];
  addCard: (columnId: ColumnType, title: string) => void;
  deleteCard: (cardId: string) => void;
  updateCardTitle: (cardId: string, newTitle: string) => void;
  moveCard: (cardId: string, sourceColumn: ColumnType, destinationColumn: ColumnType, newOrder?: number) => void;
  reorderCards: (columnId: ColumnType, startIndex: number, endIndex: number) => void;
}
💡 Usage Examples
Basic Usage
tsx
import { KanbanProvider } from './context/KanbanContext';
import KanbanBoard from './components/KanbanBoard';

function App() {
  return (
    <KanbanProvider>
      <KanbanBoard />
    </KanbanProvider>
  );
}
Adding Custom Initial Data
typescript
// Modify mockData.ts
export const initialColumns: Column[] = [
  {
    id: 'todo',
    title: 'To Do',
    cards: [
      { id: '1', title: 'Your custom task', column: 'todo', order: 0 },
    ],
  },
  // ... other columns
];
🧪 Testing
bash
# Run tests (if configured)
npm test
🤝 Contributing
Fork the repository

Create your feature branch (git checkout -b feature/AmazingFeature)

Commit your changes (git commit -m 'Add some AmazingFeature')

Push to the branch (git push origin feature/AmazingFeature)

Open a Pull Request

📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

🙏 Acknowledgments
React Icons for the beautiful icon set

Tailwind CSS for the utility-first CSS framework

The React community for inspiration and best practices

📞 Contact
Your Name - @yourtwitter - email@example.com

Project Link: https://github.com/yourusername/kanban-board

🚦 Future Improvements
Local storage persistence

Undo/redo functionality

Card descriptions/comments

Due dates and labels

User assignments

Column customization (add/remove columns)

Search and filter cards

Keyboard navigation

Accessibility improvements

Unit tests

Made with ❤️ using React and TypeScript
