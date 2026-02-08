export default function Task1Results({ history }) {
    if (history.length === 0) {
        return (
            <div className="text-center py-10 border-2 border-dashed border-gray-200 rounded-lg">
                <p className="text-gray-400">No search history yet.</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden text-center">
            <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
                <h3 className="font-semibold text-gray-700">Search History</h3>
            </div>
            <ul className="divide-y divide-gray-100">
                {history.map((item, index) => (
                    <li key={index} className="px-4 py-3 hover:bg-gray-50 transition-colors text-gray-700">
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
}
