import { useState, Suspense } from 'react';
import Navbar from './components/Navbar';
import Task1Search from './components/tasks/Task1Search';
import Task2Scroll from './components/tasks/Task2Scroll';
import Task3Form from './components/tasks/Task3Form';
import Task4Theme from './components/tasks/Task4Theme';
import Task5Todo from './components/tasks/Task5Todo';
import Task6Settings from './components/tasks/Task6Settings';

export default function App() {
  const [activeTask, setActiveTask] = useState('task1');

  const renderTask = () => {
    switch (activeTask) {
      case 'task1': return <Task1Search />;
      case 'task2': return <Task2Scroll />;
      case 'task3': return <Task3Form />;
      case 'task4': return <Task4Theme />;
      case 'task5': return <Task5Todo />;
      case 'task6': return <Task6Settings />;
      default: return <Task1Search />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <Navbar activeTask={activeTask} setActiveTask={setActiveTask} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Suspense fallback={<div className="text-center p-10 text-gray-500">Loading Task...</div>}>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden min-h-[500px]">
            {renderTask()}
          </div>
        </Suspense>
      </main>
    </div>
  );
}
