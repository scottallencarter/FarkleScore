import { useState, useEffect } from 'react';
import Layout from './components/Layout';
import SetupScreen from './components/SetupScreen';
import ScoreInput from './components/ScoreInput';
import Leaderboard from './components/Leaderboard';
import GameHistory from './components/GameHistory';
import EditScoreModal from './components/EditScoreModal';
import { RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';

const WINNING_SCORE = 10000;

function App() {
  const [gameStatus, setGameStatus] = useState('setup'); // setup, playing, finished
  const [players, setPlayers] = useState([]);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [winnerId, setWinnerId] = useState(null);

  // Edit Score Modal State
  const [editingScore, setEditingScore] = useState(null); // { playerId, roundIndex, currentScore }

  const startGame = (initialPlayers) => {
    // Initialize players with empty history and 0 score
    const playersWithStats = initialPlayers.map(p => ({
      ...p,
      score: 0,
      history: []
    }));
    setPlayers(playersWithStats);
    setGameStatus('playing');
    setCurrentPlayerIndex(0);
    setWinnerId(null);
  };

  const calculateTotalScore = (history) => {
    let score = 0;
    let farkleRun = 0;

    for (const points of history) {
      if (points === 0) {
        farkleRun++;
        if (farkleRun === 3) {
          score -= 500;
          farkleRun = 0; // Reset count after penalty
        }
      } else {
        score += points;
        farkleRun = 0;
      }
    }
    return score;
  };

  const handleTurnComplete = (turnScore) => {
    const updatedPlayers = [...players];
    const player = { ...updatedPlayers[currentPlayerIndex] }; // Create safe copy

    // Append new score to history
    const newHistory = [...player.history, turnScore];
    player.history = newHistory;

    // Calculate Score derived from history
    player.score = calculateTotalScore(newHistory);

    // Check for win condition
    if (player.score >= WINNING_SCORE && !winnerId) {
      setWinnerId(player.id);
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#a78bfa', '#f472b6', '#34d399']
      });
    }

    updatedPlayers[currentPlayerIndex] = player;
    setPlayers(updatedPlayers);

    // Move to next player
    setCurrentPlayerIndex((prev) => (prev + 1) % players.length);
  };

  const resetGame = () => {
    if (confirm("Are you sure you want to quit the current game?")) {
      setGameStatus('setup');
      setPlayers([]);
      setWinnerId(null);
    }
  };

  const handleEditScore = (playerId, roundIndex, currentScore) => {
    const player = players.find(p => p.id === playerId);
    if (!player) return;
    setEditingScore({ playerId, roundIndex, currentScore, playerName: player.name });
  };

  const handleSaveScore = (newScore) => {
    if (!editingScore) return;

    const { playerId, roundIndex } = editingScore;
    const updatedPlayers = players.map(p => {
      if (p.id !== playerId) return p;

      const newHistory = [...p.history];
      newHistory[roundIndex] = newScore;

      // Recalculate total score
      const newTotal = calculateTotalScore(newHistory);

      return { ...p, history: newHistory, score: newTotal };
    });

    setPlayers(updatedPlayers);
    setEditingScore(null);

    // Re-check winner (optional, but good practice if editing changes the winner)
    const winner = updatedPlayers.find(p => p.score >= WINNING_SCORE);
    if (winner) {
      if (winner.id !== winnerId) {
        setWinnerId(winner.id);
        // Optional: re-fire confetti?
      }
    } else if (winnerId) {
      // If we edited score down and there is no longer a winner
      setWinnerId(null);
    }
  };

  return (
    <Layout>
      {gameStatus === 'setup' ? (
        <SetupScreen onStartGame={startGame} />
      ) : (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex justify-between items-center border-b border-white/10 pb-4">
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-cyan-400">
              Farkle
            </h1>
            <button
              onClick={resetGame}
              className="text-xs text-white/30 hover:text-white flex items-center gap-1 transition-colors"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>

          <Leaderboard
            players={players}
            currentPlayerId={players[currentPlayerIndex].id}
            winnerId={winnerId}
          />

          <ScoreInput
            currentPlayer={players[currentPlayerIndex]}
            onBank={handleTurnComplete}
            onFarkle={() => handleTurnComplete(0)}
          />

          <GameHistory
            players={players}
            onEditScore={handleEditScore}
          />

          <EditScoreModal
            isOpen={!!editingScore}
            onClose={() => setEditingScore(null)}
            onSave={handleSaveScore}
            initialScore={editingScore?.currentScore || 0}
            playerName={editingScore?.playerName}
            roundNumber={(editingScore?.roundIndex || 0) + 1}
          />
        </div>
      )}
    </Layout>
  );
}

export default App;
