export default function GameHistory({ players, onEditScore }) {
    // We want to display a table of rounds.
    // Assuming all players have equal number of turns or we just list them.
    // Accessing history: player.history is array of scores.

    // Find max rounds
    const maxRounds = Math.max(...players.map(p => p.history.length), 0);
    const rounds = Array.from({ length: maxRounds }, (_, i) => i + 1);

    return (
        <div className="mt-8 pt-8 border-t border-white/10">
            <h3 className="text-lg font-bold text-white/60 mb-4">Round History</h3>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-center">
                    <thead>
                        <tr className="text-white/40 border-b border-white/10">
                            <th className="py-2 px-2 text-left">Rd</th>
                            {players.map(p => (
                                <th key={p.id} className="py-2 px-2 font-medium truncate max-w-[80px]">
                                    {p.name}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {rounds.map((round, i) => (
                            <tr key={round}>
                                <td className="py-2 px-2 text-left text-white/30 font-mono">{round}</td>
                                {players.map(p => {
                                    const score = p.history[i];
                                    const hasScore = score !== undefined;
                                    return (
                                        <td
                                            key={p.id}
                                            onClick={() => hasScore && onEditScore(p.id, i, score)}
                                            className={`py-2 px-2 transition-colors ${hasScore ? 'cursor-pointer hover:bg-white/10 rounded' : ''}`}
                                        >
                                            {hasScore ? (
                                                <span className={score === 0 ? "text-red-500/50" : "text-white/70"}>
                                                    {score === 0 ? "F" : score}
                                                </span>
                                            ) : "-"}
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                        <tr className="border-t border-white/10 font-bold bg-white/5">
                            <td className="py-2 px-2 text-left text-indigo-400">Tot</td>
                            {players.map(p => (
                                <td key={p.id} className="py-2 px-2 text-indigo-300">
                                    {p.score}
                                </td>
                            ))}
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}
