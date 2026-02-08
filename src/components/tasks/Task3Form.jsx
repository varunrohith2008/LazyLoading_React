import { useReducer, useState, useRef } from 'react';
import { User, Mail, Lock, Send, RotateCcw, CheckCircle } from 'lucide-react';

const initialState = {
    name: '',
    email: '',
    password: '',
};

const formReducer = (state, action) => {
    switch (action.type) {
        case 'UPDATE_FIELD':
            return { ...state, [action.field]: action.value };
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

export default function Task3Form() {
    const [state, dispatch] = useReducer(formReducer, initialState);
    const [submitCount, setSubmitCount] = useState(0);
    const [lastSubmitted, setLastSubmitted] = useState(null);

    const nameRef = useRef(null);
    const emailRef = useRef(null);
    const passwordRef = useRef(null);
    const submitRef = useRef(null); // Optional: focus submit button after password?

    const handleChange = (e) => {
        dispatch({
            type: 'UPDATE_FIELD',
            field: e.target.name,
            value: e.target.value,
        });
    };

    const handleKeyDown = (e, nextRef) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            nextRef?.current?.focus();
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!state.name || !state.email || !state.password) {
            alert("Please fill all fields");
            return;
        }
        setSubmitCount((prev) => prev + 1);
        setLastSubmitted({ ...state });
        dispatch({ type: 'RESET' });
        nameRef.current?.focus(); // Reset focus to first field
    };

    const handleReset = () => {
        dispatch({ type: 'RESET' });
        nameRef.current?.focus();
    };

    return (
        <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-lg border border-gray-100 mt-10">
            <div className="mb-6 text-center">
                <h2 className="text-2xl font-bold text-gray-800">Registration Form</h2>
                <p className="text-sm text-gray-500">Press Enter to move to the next field.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <User size={18} className="text-gray-400" />
                        </div>
                        <input
                            ref={nameRef}
                            type="text"
                            name="name"
                            value={state.name}
                            onChange={handleChange}
                            onKeyDown={(e) => handleKeyDown(e, emailRef)}
                            className="pl-10 block w-full border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 shadow-sm sm:text-sm py-2 px-3 border"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Mail size={18} className="text-gray-400" />
                        </div>
                        <input
                            ref={emailRef}
                            type="email"
                            name="email"
                            value={state.email}
                            onChange={handleChange}
                            onKeyDown={(e) => handleKeyDown(e, passwordRef)}
                            className="pl-10 block w-full border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 shadow-sm sm:text-sm py-2 px-3 border"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Lock size={18} className="text-gray-400" />
                        </div>
                        <input
                            ref={passwordRef}
                            type="password"
                            name="password"
                            value={state.password}
                            onChange={handleChange}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault();
                                    handleSubmit(e); // Or focus submit button
                                }
                            }}
                            className="pl-10 block w-full border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 shadow-sm sm:text-sm py-2 px-3 border"
                        />
                    </div>
                </div>

                <div className="flex gap-4 pt-2">
                    <button
                        type="submit"
                        className="flex-1 flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors shadow-md"
                    >
                        <Send size={18} />
                        Submit
                    </button>
                    <button
                        type="button"
                        onClick={handleReset}
                        className="flex justify-center items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
                    >
                        <RotateCcw size={18} />
                        Reset
                    </button>
                </div>
            </form>

            <div className="mt-8 pt-6 border-t border-gray-100">
                <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Total Submissions:</span>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full font-bold">{submitCount}</span>
                </div>
                {lastSubmitted && (
                    <div className="mt-4 p-3 bg-green-50 rounded-md border border-green-100">
                        <div className="flex items-center gap-2 text-green-700 font-medium mb-1">
                            <CheckCircle size={16} />
                            Last Submission:
                        </div>
                        <p className="text-xs text-green-600 truncate">{lastSubmitted.name} ({lastSubmitted.email})</p>
                    </div>
                )}
            </div>
        </div>
    );
}
