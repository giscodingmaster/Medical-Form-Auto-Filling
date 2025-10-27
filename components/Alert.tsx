
import React, { useEffect } from 'react';
import type { AlertInfo } from '../types';

interface AlertProps extends AlertInfo {
    onClose: () => void;
}

const alertStyles = {
    success: {
        bg: 'bg-emerald-50',
        border: 'border-emerald-500',
        text: 'text-emerald-800',
        icon: '✓'
    },
    error: {
        bg: 'bg-red-50',
        border: 'border-red-500',
        text: 'text-red-800',
        icon: '✕'
    },
    info: {
        bg: 'bg-sky-50',
        border: 'border-sky-500',
        text: 'text-sky-800',
        icon: 'ℹ'
    }
};

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
    useEffect(() => {
        const timer = setTimeout(onClose, 5000);
        return () => clearTimeout(timer);
    }, [onClose]);

    const styles = alertStyles[type];

    return (
        <div className={`flex items-center p-4 rounded-lg border-r-4 ${styles.bg} ${styles.border} ${styles.text}`} role="alert">
            <span className="font-bold text-lg ml-3">{styles.icon}</span>
            <p>{message}</p>
            <button onClick={onClose} className="mr-auto text-xl font-semibold hover:opacity-75" aria-label="Close">&times;</button>
        </div>
    );
};

export default Alert;
