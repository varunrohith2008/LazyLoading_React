import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const tasks = [
    { id: 'task1', label: '1. Debounced Search' },
    { id: 'task2', label: '2. Scroll Counter' },
    { id: 'task3', label: '3. Form Focus' },
    { id: 'task4', label: '4. Theme & Font' },
    { id: 'task5', label: '5. Todo' },
    { id: 'task6', label: '6. Settings & Lazy' },
];

export default function Navbar({ activeTask, setActiveTask }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <span className="font-bold text-xl tracking-tight">Tasks</span>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-2">
                            {tasks.map((task) => (
                                <button
                                    key={task.id}
                                    onClick={() => setActiveTask(task.id)}
                                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${activeTask === task.id
                                        ? 'bg-blue-600 text-white shadow-md'
                                        : 'text-gray-300 hover:bg-slate-800 hover:text-white'
                                        }`}
                                >
                                    {task.label}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-white"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden bg-slate-800 border-t border-slate-700">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {tasks.map((task) => (
                            <button
                                key={task.id}
                                onClick={() => {
                                    setActiveTask(task.id);
                                    setIsOpen(false);
                                }}
                                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${activeTask === task.id
                                    ? 'bg-blue-600 text-white'
                                    : 'text-gray-300 hover:bg-slate-700 hover:text-white'
                                    }`}
                            >
                                {task.label}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
}
