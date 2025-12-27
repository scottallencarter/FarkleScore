import { useState } from 'react';
import { Skull, Check, Delete } from 'lucide-react';

export default function ScoreInput({ currentPlayer, onBank, onFarkle }) {
    const [score, setScore] = useState('');

    const handleBank = (e) => {
        e.preventDefault();
        if (!score) return;
        onBank(parseInt(score, 10));
        setScore('');
    };

    const handleFarkle = () => {
        setScore('');
        onFarkle();
    };

    return (
        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-6">
            <div className="text-center space-y-1">
                <h3 className="text-sm text-indigo-300 uppercase tracking-wider font-semibold">Current Turn</h3>
                <div className="text-3xl font-black text-white">{currentPlayer.name}</div>
            </div>

            <form onSubmit={handleBank} className="space-y-4">
                <div className="relative">
                    <input
                        type="number"
                        value={score}
                        onChange={(e) => setScore(e.target.value)}
                        placeholder="0"
                        className="w-full bg-black/30 border-2 border-white/10 rounded-2xl px-4 py-6 text-center text-4xl font-mono text-white focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 transition-all placeholder-white/10"
                        autoFocus
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <button
                        type="button"
                        onClick={handleFarkle}
                        className="flex flex-col items-center justify-center p-4 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 rounded-xl transition-all active:scale-95"
                    >
                        <Skull className="w-6 h-6 mb-1" />
                        <span className="font-bold">FARKLE</span>
                    </button>

                    <button
                        type="submit"
                        disabled={!score}
                        className="flex flex-col items-center justify-center p-4 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 border border-emerald-500/20 rounded-xl disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-95"
                    >
                        <Check className="w-6 h-6 mb-1" />
                        <span className="font-bold">BANK</span>
                    </button>
                </div>
            </form>
        </div>
    );
}
