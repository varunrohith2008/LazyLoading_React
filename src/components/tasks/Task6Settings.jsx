import { useReducer, useState, useRef, lazy, Suspense } from 'react';
import { Settings, Type, Moon, Sun, Monitor } from 'lucide-react';

const Task6TextView = lazy(() => import('./Task6TextView'));

const initialState = {
    theme: 'light',
    fontSize: 18,
};

const settingsReducer = (state, action) => {
    switch (action.type) {
        case 'SET_THEME':
            return { ...state, theme: action.payload };
        case 'SET_FONT_SIZE':
            return { ...state, fontSize: action.payload };
        default:
            return state;
    }
};

export default function Task6Settings() {
    const [state, dispatch] = useReducer(settingsReducer, initialState);
    const [changeCount, setChangeCount] = useState(0);
    const prevFontSizeRef = useRef(18);

    const handleThemeChange = (newTheme) => {
        dispatch({ type: 'SET_THEME', payload: newTheme });
        setChangeCount((prev) => prev + 1);
    };

    const handleFontSizeChange = (e) => {
        const newSize = parseInt(e.target.value);
        prevFontSizeRef.current = state.fontSize;
        dispatch({ type: 'SET_FONT_SIZE', payload: newSize });
        setChangeCount((prev) => prev + 1);
    };

    return (
        <div className="flex flex-col lg:flex-row h-[600px] overflow-hidden bg-gray-50 border border-gray-200 rounded-xl shadow-sm">
            {/* Settings Panel */}
            <div className="lg:w-80 bg-white border-r border-gray-200 p-6 flex flex-col">
                <div className="mb-8">
                    <h2 className="text-xl font-bold flex items-center gap-2 text-gray-800">
                        <Settings className="text-blue-600" />
                        Settings Panel
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">Configure your reading view</p>
                </div>

                <div className="space-y-8 flex-1">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">Theme</label>
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                onClick={() => handleThemeChange('light')}
                                className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg border transition-all ${state.theme === 'light'
                                        ? 'bg-blue-50 border-blue-200 text-blue-700 ring-2 ring-blue-500 ring-offset-2'
                                        : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                <Sun size={18} />
                                Light
                            </button>
                            <button
                                onClick={() => handleThemeChange('dark')}
                                className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg border transition-all ${state.theme === 'dark'
                                        ? 'bg-slate-800 border-slate-700 text-white ring-2 ring-slate-500 ring-offset-2'
                                        : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                <Moon size={18} />
                                Dark
                            </button>
                        </div>
                    </div>

                    <div>
                        <div className="flex justify-between items-center mb-3">
                            <label className="block text-sm font-semibold text-gray-700">Typography</label>
                            <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600 font-mono">
                                {state.fontSize}px
                            </span>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                            <div className="flex items-center gap-3">
                                <Type size={16} className="text-gray-400" />
                                <input
                                    type="range"
                                    min="14"
                                    max="36"
                                    step="2"
                                    value={state.fontSize}
                                    onChange={handleFontSizeChange}
                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                />
                                <Type size={22} className="text-gray-600" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-6 border-t border-gray-100 mt-auto">
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                        <span>Settings Changed:</span>
                        <span className="font-bold">{changeCount} times</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>Previous Size (Ref):</span>
                        <span className="font-mono">{prevFontSizeRef.current}px</span>
                    </div>
                </div>
            </div>

            {/* Main View Area (Lazy Loaded) */}
            <div className="flex-1 relative bg-gray-100 overflow-hidden">
                <Suspense fallback={
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
                        <div className="text-center">
                            <Monitor className="mx-auto h-10 w-10 text-gray-300 mb-3 animate-pulse" />
                            <p className="text-gray-400 font-medium">Loading View...</p>
                        </div>
                    </div>
                }>
                    <Task6TextView theme={state.theme} fontSize={state.fontSize} />
                </Suspense>
            </div>
        </div>
    );
}
