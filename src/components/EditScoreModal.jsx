import { useState, useEffect } from 'react';
import { X, Check, Skull } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function EditScoreModal({
    isOpen,
    onClose,
    onSave,
    initialScore,
    playerName,
    roundNumber
}) {
    const [score, setScore] = useState('');

    useEffect(() => {
        if (isOpen) {
            setScore(initialScore === 0 ? '' : initialScore.toString());
        }
    }, [isOpen, initialScore]);

    const handleSave = (e) => {
        e.preventDefault();
        const newScore = score === '' ? 0 : parseInt(score, 10);
        if (isNaN(newScore)) return;
        onSave(newScore);
    };

    const handleFarkle = () => {
        setScore('0');
        onSave(0);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="relative w-full max-w-sm bg-slate-900 border border-white/20 rounded-2xl p-6 shadow-2xl z-10"
            >
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 text-white/50 hover:text-white transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>

                <h2 className="text-xl font-bold text-white mb-1">Edit Score</h2>
                <p className="text-white/50 text-sm mb-6">
                    {playerName} - Round {roundNumber}
                </p>

                <form onSubmit={handleSave} className="space-y-4">
                    <input
                        type="number"
                        value={score}
                        onChange={(e) => setScore(e.target.value)}
                        placeholder="0"
                        autoFocus
                        className="w-full bg-black/30 border-2 border-white/10 rounded-xl px-4 py-4 text-center text-3xl font-mono text-white focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 transition-all"
                    />

                    <div className="grid grid-cols-2 gap-3">
                        <button
                            type="button"
                            onClick={handleFarkle}
                            className="flex items-center justify-center gap-2 p-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 rounded-xl transition-all font-bold text-sm"
                        >
                            <Skull className="w-4 h-4" /> Farkle
                        </button>

                        <button
                            type="submit"
                            className="flex items-center justify-center gap-2 p-3 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 border border-emerald-500/20 rounded-xl transition-all font-bold text-sm"
                        >
                            <Check className="w-4 h-4" /> Save
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
}
