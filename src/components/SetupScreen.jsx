import { useState } from 'react';
import { Plus, X, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SetupScreen({ onStartGame }) {
    const [players, setPlayers] = useState([]);
    const [newName, setNewName] = useState('');

    const addPlayer = (e) => {
        e.preventDefault();
        if (newName.trim() === '') return;
        setPlayers([...players, { id: Date.now(), name: newName.trim(), score: 0 }]);
        setNewName('');
    };

    const removePlayer = (id) => {
        setPlayers(players.filter(p => p.id !== id));
    };

    return (
        <div className="space-y-6">
            <div className="text-center">
                <h1 className="text-4xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-cyan-400 pb-2">
                    Farkle
                </h1>
                <p className="text-slate-300">Scorekeeper</p>
            </div>

            <form onSubmit={addPlayer} className="relative">
                <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Enter player name"
                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 pl-12 focus:outline-none focus:ring-2 focus:ring-purple-500 text-white placeholder-white/30 transition-all"
                />
                <User className="absolute left-4 top-3.5 text-white/40 w-5 h-5" />
                <button
                    type="submit"
                    disabled={!newName.trim()}
                    className="absolute right-2 top-2 p-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-white disabled:opacity-30 disabled:hover:bg-auto transition-colors"
                >
                    <Plus className="w-5 h-5" />
                </button>
            </form>

            <ul className="space-y-2 max-h-[300px] overflow-y-auto custom-scrollbar">
                <AnimatePresence>
                    {players.map((player) => (
                        <motion.li
                            key={player.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="flex items-center justify-between bg-white/5 p-3 rounded-xl border border-white/5"
                        >
                            <span className="font-medium text-lg text-slate-100">{player.name}</span>
                            <button
                                onClick={() => removePlayer(player.id)}
                                className="text-white/30 hover:text-pink-400 transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </motion.li>
                    ))}
                </AnimatePresence>
                {players.length === 0 && (
                    <div className="text-center text-white/20 py-8 italic">
                        Add at least 2 players to start
                    </div>
                )}
            </ul>

            <button
                onClick={() => onStartGame(players)}
                disabled={players.length < 1} // Changed from 2 to 1 for testing ease, or maybe just 1 is fine for solo practice
                className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl font-bold text-lg shadow-lg hover:shadow-indigo-500/25 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] transition-all"
            >
                Start Game
            </button>
        </div>
    );
}
