import { useState, useReducer, useEffect, useRef, lazy, Suspense } from 'react';
import { Search, Trash2 } from 'lucide-react';

const Task1Results = lazy(() => import('./Task1Results'));

// Reducer for history management
const historyReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_SEARCH':
            // Avoid duplicates or empty strings if needed, but requirements say "store searched text"
            // Let's prepend to show recent first
            if (!action.payload) return state;
            return [action.payload, ...state];
        case 'CLEAR_HISTORY':
            return [];
        default:
            return state;
    }
};

export default function Task1Search() {
    const [inputValue, setInputValue] = useState('');
    const [searchCount, setSearchCount] = useState(0);
    const [history, dispatch] = useReducer(historyReducer, []);

    const inputRef = useRef(null);

    // Auto-focus on mount
    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    // Debounce logic
    useEffect(() => {
        if (!inputValue) return;

        const timer = setTimeout(() => {
            setSearchCount((prev) => prev + 1);
            dispatch({ type: 'ADD_SEARCH', payload: inputValue });
        }, 1000);

        return () => clearTimeout(timer);
    }, [inputValue]);

    const handleClear = () => {
        dispatch({ type: 'CLEAR_HISTORY' });
        setSearchCount(0);
        setInputValue('');
        inputRef.current?.focus();
    };

    return (
        <div className="p-6 max-w-2xl mx-auto">
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Debounced Search</h2>
                <p className="text-gray-600">Type below. Search triggers 1 second after you stop typing.</p>
            </div>

            <div className="relative mb-6">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                    ref={inputRef}
                    type="text"
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-shadow shadow-sm"
                    placeholder="Start typing to search..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                />
            </div>

            <div className="flex justify-between items-center mb-4">
                <div className="text-sm font-medium text-gray-500">
                    Search Count: <span className="text-blue-600 font-bold text-lg">{searchCount}</span>
                </div>
                <button
                    onClick={handleClear}
                    className="flex items-center space-x-2 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded-md transition-colors"
                >
                    <Trash2 size={16} />
                    <span>Clear History</span>
                </button>
            </div>

            <Suspense fallback={<div className="text-center py-4 text-gray-400">Loading Results...</div>}>
                <Task1Results history={history} />
            </Suspense>
        </div>
    );
}
