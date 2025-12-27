import { Trophy, Medal, Star } from 'lucide-react';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';

export default function Leaderboard({ players, currentPlayerId, winnerId }) {
    // Sort players by score descending
    const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

    return (
        <div className="space-y-3">
            <h2 className="text-xl font-bold text-white/80 mb-4 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-400" />
                Leaderboard
            </h2>
            <div className="space-y-2">
                {sortedPlayers.map((player, index) => {
                    const isCurrent = player.id === currentPlayerId;
                    const isWinner = player.id === winnerId;

                    return (
                        <motion.div
                            layout
                            key={player.id}
                            className={clsx(
                                "relative flex items-center justify-between p-4 rounded-xl border transition-all duration-300",
                                isWinner ? "bg-gradient-to-r from-yellow-600/20 to-orange-600/20 border-yellow-500/50 shadow-yellow-500/20 shadow-lg" :
                                    isCurrent
                                        ? "bg-white/10 border-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.3)] scale-[1.02]"
                                        : "bg-black/20 border-white/5"
                            )}
                        >
                            <div className="flex items-center gap-3">
                                <div className={clsx(
                                    "w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm",
                                    index === 0 ? "bg-yellow-500 text-black" :
                                        index === 1 ? "bg-slate-400 text-black" :
                                            index === 2 ? "bg-orange-700 text-white" :
                                                "bg-white/5 text-white/50"
                                )}>
                                    {index + 1}
                                </div>
                                <div>
                                    <div className={clsx(
                                        "font-bold text-lg",
                                        isCurrent ? "text-white" : "text-white/70"
                                    )}>
                                        {player.name}
                                    </div>
                                    {isCurrent && !isWinner && (
                                        <div className="text-xs text-indigo-300 font-medium">
                                            Current Turn
                                        </div>
                                    )}
                                    {isWinner && (
                                        <div className="text-xs text-yellow-500 font-bold flex items-center gap-1">
                                            <Star className="w-3 h-3 fill-yellow-500" /> Winner!
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="text-2xl font-mono font-bold tracking-tight">
                                {player.score.toLocaleString()}
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
