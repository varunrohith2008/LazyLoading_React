export default function Task6TextView({ theme, fontSize }) {
    const isDark = theme === 'dark';

    return (
        <div
            className={`h-full overflow-y-auto transition-colors duration-300 p-10
        ${isDark ? 'bg-slate-900 text-slate-300' : 'bg-white text-gray-800'}
      `}
        >
            <div className="max-w-2xl mx-auto space-y-6">
                <h1
                    className="font-bold border-b pb-4 border-current opacity-80"
                    style={{ fontSize: `${fontSize * 1.5}px` }}
                >
                    Dynamic Reader View
                </h1>

                <div style={{ fontSize: `${fontSize}px`, lineHeight: '1.6' }}>
                    <p className="mb-4">
                        This component is lazy-loaded purely for demonstration purposes. In a real application, lazy loading is critical for performance when dealing with large modules, heavy libraries, or code that isn't immediately needed.
                    </p>
                    <p className="mb-4">
                        By lazy loading the content view separate from the settings panel, we ensure that the initial interaction with the settings is snappy, and the potentially heavy content is fetched only when required (or in parallel).
                    </p>
                    <p className="mb-4">
                        Try adjusting the font size using the settings panel on the left. The `fontSize` prop is passed down, dynamically updating this view. Note how the `prevFontSizeRef` in the settings panel updates only on the *next* change, proving that refs don't trigger re-renders.
                    </p>

                    <blockquote className={`pl-4 border-l-4 my-6 italic opacity-80 ${isDark ? 'border-blue-500' : 'border-blue-300'}`}>
                        "Code is like humor. When you have to explain it, it’s bad." – Cory House
                    </blockquote>

                    <p>
                        This entire view reacts to the global state managed by `useReducer`, demonstrating how cleanly we can separate configuration (settings) from presentation (this view).
                    </p>
                </div>
            </div>
        </div>
    );
}
