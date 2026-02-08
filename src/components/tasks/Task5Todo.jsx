import { useReducer, useState, useRef, useEffect } from 'react';
import { Plus, Trash, CheckSquare, Loader2 } from 'lucide-react';

const todoReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_TODO':
            return [...state, { id: Date.now(), text: action.payload }];
        case 'DELETE_TODO':
            return state.filter((todo) => todo.id !== action.payload);
        default:
            return state;
    }
};

export default function Task5Todo() {
    const [todos, dispatch] = useReducer(todoReducer, []);
    const [inputValue, setInputValue] = useState('');
    const [totalAdded, setTotalAdded] = useState(0);
    const [isReady, setIsReady] = useState(false);

    const inputRef = useRef(null);

    // Debounce logic to enable submission
    useEffect(() => {
        setIsReady(false);
        if (!inputValue.trim()) return;

        const handler = setTimeout(() => {
            setIsReady(true);
        }, 500); // 500ms debounce

        return () => clearTimeout(handler);
    }, [inputValue]);

    const handleAdd = (e) => {
        e.preventDefault();
        if (!inputValue.trim() || !isReady) return;

        dispatch({ type: 'ADD_TODO', payload: inputValue });
        setTotalAdded((prev) => prev + 1);
        setInputValue('');
        setIsReady(false);

        // Auto-focus after add
        inputRef.current?.focus();
    };

    return (
        <div className="max-w-2xl mx-auto p-6">
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="p-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                        <CheckSquare />
                        Smart Todo List
                    </h2>
                    <p className="text-blue-100 text-sm mt-1">
                        Type to enable the add button (debounced).
                    </p>
                </div>

                <div className="p-6">
                    <form onSubmit={handleAdd} className="flex gap-2 mb-6">
                        <div className="relative flex-1">
                            <input
                                ref={inputRef}
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder="Add a new task..."
                                className="w-full pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                            />
                            {inputValue && !isReady && (
                                <div className="absolute right-3 top-3 text-gray-400 animate-spin">
                                    <Loader2 size={20} />
                                </div>
                            )}
                        </div>
                        <button
                            type="submit"
                            disabled={!isReady || !inputValue.trim()}
                            className={`px-6 rounded-lg font-medium flex items-center gap-2 transition-all duration-200
                ${isReady && inputValue.trim()
                                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md transform hover:scale-105'
                                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                }`}
                        >
                            <Plus size={20} />
                            Add
                        </button>
                    </form>

                    <div className="flex justify-between items-center mb-4 text-sm text-gray-500">
                        <span>List Tasks: {todos.length}</span>
                        <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded-md font-medium">Total Added: {totalAdded}</span>
                    </div>

                    <div className="space-y-3">
                        {todos.length === 0 ? (
                            <div className="text-center py-12 text-gray-400 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                                <p>No tasks yet. Start typing above!</p>
                            </div>
                        ) : (
                            todos.map((todo) => (
                                <div
                                    key={todo.id}
                                    className="group flex justify-between items-center p-4 bg-white border border-gray-100 rounded-xl hover:shadow-md transition-shadow"
                                >
                                    <span className="text-gray-700">{todo.text}</span>
                                    <button
                                        onClick={() => dispatch({ type: 'DELETE_TODO', payload: todo.id })}
                                        className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-full transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                                        title="Delete task"
                                    >
                                        <Trash size={18} />
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
