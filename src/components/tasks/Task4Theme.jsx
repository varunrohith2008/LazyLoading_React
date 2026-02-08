import { useReducer, useState, useRef, useEffect, lazy, Suspense } from 'react';
import { Moon, Sun, Type, Sliders } from 'lucide-react';

const Task4Preview = lazy(() => import('./Task4Preview'));

const initialState = {
    theme: 'light',
    fontSize: 16,
};

const themeReducer = (state, action) => {
    switch (action.type) {
        case 'TOGGLE_THEME':
            return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' };
        case 'SET_FONT_SIZE':
            return { ...state, fontSize: action.payload };
        default:
            return state;
    }
};

export default function Task4Theme() {
    const [state, dispatch] = useReducer(themeReducer, initialState);
    const [changeCount, setChangeCount] = useState(0);
    const prevFontSizeRef = useRef(16);

    const handleToggleTheme = () => {
        dispatch({ type: 'TOGGLE_THEME' });
        setChangeCount((prev) => prev + 1);
    };

    const handleFontSizeChange = (e) => {
        const newSize = parseInt(e.target.value);
        // Update ref BEFORE state update if we want "previous" relative to current active
        // But usually ref stores what was rendered *before* this update.
        // However, in the event handler, state hasn't updated yet.
        // Actually, we want to store the *current* state.fontSize as "previous" before updating to *new*.
        prevFontSizeRef.current = state.fontSize;

        dispatch({ type: 'SET_FONT_SIZE', payload: newSize });
        setChangeCount((prev) => prev + 1);
    };

    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Controls Panel */}
                <div className="md:w-1/3 bg-white p-6 rounded-xl shadow-lg border border-gray-100 h-fit">
                    <div className="mb-6">
                        <h2 className="text-xl font-bold flex items-center gap-2 text-gray-800">
                            <Sliders size={20} />
                            Appearance
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">Customize your reading experience</p>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Theme Mode</label>
                            <button
                                onClick={handleToggleTheme}
                                className={`w-full flex items-center justify-between px-4 py-2 rounded-lg border transition-all ${state.theme === 'light'
                                        ? 'bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100'
                                        : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                                    }`}
                            >
                                <span className="font-medium capitalize">{state.theme} Mode</span>
                                {state.theme === 'light' ? <Sun size={18} /> : <Moon size={18} />}
                            </button>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2 flex justify-between">
                                <span>Font Size</span>
                                <span className="text-blue-600 font-bold">{state.fontSize}px</span>
                            </label>
                            <div className="flex items-center gap-2">
                                <Type size={14} className="text-gray-400" />
                                <input
                                    type="range"
                                    min="12"
                                    max="32"
                                    step="1"
                                    value={state.fontSize}
                                    onChange={handleFontSizeChange}
                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                />
                                <Type size={20} className="text-gray-600" />
                            </div>
                        </div>

                        <div className="pt-6 border-t border-gray-100 space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500">Total Changes:</span>
                                <span className="font-medium bg-gray-100 px-2 rounded">{changeCount}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500">Prev Font Size (Ref):</span>
                                <span className="font-medium bg-gray-100 px-2 rounded">{prevFontSizeRef.current}px</span>
                            </div>
                            <p className="text-xs text-gray-400 mt-1">* Previous size updates on next render</p>
                        </div>
                    </div>
                </div>

                {/* Preview Area */}
                <div className="md:w-2/3">
                    <Suspense fallback={
                        <div className="h-64 flex items-center justify-center bg-gray-50 rounded-xl border border-dashed border-gray-300 text-gray-400">
                            Loading Preview...
                        </div>
                    }>
                        <Task4Preview theme={state.theme} fontSize={state.fontSize} />
                    </Suspense>
                </div>
            </div>
        </div>
    );
}
