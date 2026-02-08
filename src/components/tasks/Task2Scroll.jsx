import { useState, useReducer, useRef, useEffect } from 'react';
import { ArrowDownCircle, Trash2, History } from 'lucide-react';

const scrollReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_POSITION':
            const newList = [action.payload, ...state];
            return newList.slice(0, 5); // Keep only last 5
        case 'CLEAR':
            return [];
        default:
            return state;
    }
};

export default function Task2Scroll() {
    const [scrollCount, setScrollCount] = useState(0);
    const [scrollHistory, dispatch] = useReducer(scrollReducer, []);

    const prevScrollY = useRef(0);
    const lastRun = useRef(0);
    const containerRef = useRef(null);

    const handleScroll = () => {
        const currentScroll = containerRef.current?.scrollTop || 0;
        const now = Date.now();

        // Throttle logic: only run if 1000ms passed
        if (now - lastRun.current >= 1000) {
            setScrollCount((prev) => prev + 1);
            dispatch({ type: 'ADD_POSITION', payload: Math.round(currentScroll) });

            // Update refs
            prevScrollY.current = currentScroll;
            lastRun.current = now;
        }
    };

    // Attach listener to the container
    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        container.addEventListener('scroll', handleScroll);
        return () => container.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="flex flex-col h-[600px] max-w-4xl mx-auto p-4">
            <div className="flex justify-between items-start mb-4 bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                <div>
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <ArrowDownCircle className="text-blue-600" />
                        Scroll Throttle Task
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                        Scroll the box below. Events are limited to once per second.
                    </p>
                </div>

                <div className="text-right">
                    <div className="text-sm font-medium text-gray-500">Scroll Events</div>
                    <div className="text-3xl font-bold text-blue-600">{scrollCount}</div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 overflow-hidden">
                {/* Scrollable Area */}
                <div
                    ref={containerRef}
                    className="md:col-span-2 bg-gray-50 rounded-xl border border-gray-200 overflow-y-auto relative shadow-inner"
                >
                    <div className="p-8 space-y-12">
                        <p className="text-center text-gray-400 italic">Scroll me!</p>
                        {Array.from({ length: 20 }).map((_, i) => (
                            <div key={i} className="p-6 bg-white rounded-lg shadow-sm border border-gray-100">
                                <h3 className="font-bold text-gray-700 mb-2">Web Development Concept {i + 1}</h3>
                                <p className="text-gray-500">
                                    Modern web development involves a combination of technologies including HTML, CSS, and JavaScript.
                                    React has revolutionized how we build user interfaces by introducing a component-based architecture.
                                    Hooks like useState, useEffect, and useReducer provide powerful state management capabilities within functional components.
                                </p>
                            </div>
                        ))}
                        <p className="text-center text-gray-400 italic">End of content</p>
                    </div>
                </div>

                {/* History Panel */}
                <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm flex flex-col">
                    <div className="flex justify-between items-center mb-4 border-b pb-2">
                        <h3 className="font-semibold flex items-center gap-2">
                            <History size={18} />
                            Last 5 Positions
                        </h3>
                        <button
                            onClick={() => dispatch({ type: 'CLEAR' })}
                            className="text-red-500 hover:bg-red-50 p-1.5 rounded-md transition-colors"
                            title="Clear History"
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>

                    <div className="flex-1">
                        {scrollHistory.length === 0 ? (
                            <p className="text-gray-400 text-center text-sm py-4">No scroll events yet.</p>
                        ) : (
                            <ul className="space-y-2">
                                {scrollHistory.map((pos, idx) => (
                                    <li key={idx} className="flex justify-between items-center p-2 bg-gray-50 rounded text-sm">
                                        <span className="text-gray-500">#{idx + 1}</span>
                                        <span className="font-mono font-medium text-blue-600">{pos}px</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    <div className="mt-4 pt-4 border-t text-xs text-gray-400">
                        <p>Previous Position (Ref): <span className="font-mono">{prevScrollY.current}px</span></p>
                    </div>
                </div>
            </div>
        </div>
    );
}
