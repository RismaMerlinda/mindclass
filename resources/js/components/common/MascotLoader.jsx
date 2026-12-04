import React from 'react';
import Mascot from './Mascot';

/**
 * Mascot-based loading screen for MINDCLASS.
 */
export default function MascotLoader({ label = 'Memverifikasi sesi MINDCLASS...' }) {
    return (
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4">
            <div className="flex flex-col items-center gap-3 text-center">
                <Mascot
                    mood="thinking"
                    size="md"
                    interactive={false}
                    label="Memuat MINDCLASS"
                />
                <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-blue-100 shadow-xs">
                    <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                    <span className="text-xs font-bold text-slate-600">{label}</span>
                </div>
            </div>
        </div>
    );
}
