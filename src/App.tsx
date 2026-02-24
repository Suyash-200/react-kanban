import { KanbanProvider } from './context/KanbanContext';
import KanbanBoard from './components/KanbanBoard';

function App() {
  return (
    <KanbanProvider>
      <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50">
        <KanbanBoard />
      </div>
    </KanbanProvider>
  );
}

export default App;