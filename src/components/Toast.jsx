import { useEffect } from 'react';

export default function Toast({ message, type, onClose }) {
    useEffect(() => {
        const timer = setTimeout(() => onClose(), 3000);
        return () => clearTimeout(timer);
    }, [onClose]);

    const bgColor = type === 'success' ? 'bg-green-50' : 'bg-red-50';
    const textColor = type === 'success' ? 'text-green-600' : 'text-red-600';
    const borderColor = type === 'success' ? 'border-green-100' : 'border-red-100';

    return (
        <div className="fixed top-10 left-1/2 z- w-max animate-bounce-in">
            <div className={`${bgColor} ${textColor} ${borderColor} border-2 px-6 py-3 rounded-2xl shadow-2xl flex items-center justify-center gap-3 font-bold text-sm`}>
                <span className="flex items-center justify-center w-5 h-5 rounded-full border border-current text-xs">
                    {type === 'success' ? '✓' : '✕'}
                </span>
                <p className="whitespace-nowrap">{message}</p>
            </div>
        </div>
    );
}