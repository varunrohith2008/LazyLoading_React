export default function Task4Preview({ theme, fontSize }) {
    const isDark = theme === 'dark';

    return (
        <div
            className={`h-full min-h-[500px] p-8 rounded-xl shadow-inner transition-colors duration-500 ease-in-out flex flex-col justify-center items-center text-center
        ${isDark ? 'bg-slate-900 text-slate-200' : 'bg-white text-gray-800 border border-gray-200'}
      `}
            style={{ fontSize: `${fontSize}px` }}
        >
            <h1 className="font-serif font-bold mb-4" style={{ fontSize: '2em' }}>
                The Art of Typography
            </h1>
            <p className="leading-relaxed max-w-lg mx-auto opacity-90">
                "Typography is the art and technique of arranging type to make written language legible, readable, and appealing when displayed. The arrangement of type involves selecting typefaces, point sizes, line lengths, line-spacing, and letter-spacing, and adjusting the space between pairs of letters."
            </p>

            <div className="mt-8 p-4 rounded-lg border border-current opacity-30 text-sm">
                <p>Current Theme: {theme.toUpperCase()}</p>
                <p>Font Size: {fontSize}px</p>
            </div>
        </div>
    );
}
