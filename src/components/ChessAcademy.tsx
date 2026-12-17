import React, { useState, useEffect } from 'react';
import { Chess, Square } from 'chess.js';
import {
  ChevronLeft,
  RotateCcw,
  Sparkles,
  Award,
  BookOpen,
  Swords,
  Trophy,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { soundFx } from '../services/sound';
import { CHESS_PUZZLES } from '../data/mockContent';
import { ChessPuzzle } from '../types';

const PIECE_SYMBOLS: Record<string, string> = {
  p: '♟',
  r: '♜',
  n: '♞',
  b: '♝',
  q: '♛',
  k: '♚',
  P: '♙',
  R: '♖',
  N: '♘',
  B: '♗',
  Q: '♕',
  K: '♔',
};

export const ChessAcademyScreen: React.FC = () => {
  const { navigateTo, addXP, unlockAchievement } = useApp();
  const [tab, setTab] = useState<'play' | 'puzzle' | 'rules'>('play');

  // Chess engine instance
  const [game, setGame] = useState(() => new Chess());
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [possibleMoves, setPossibleMoves] = useState<string[]>([]);
  const [gameStatus, setGameStatus] = useState<string>('White to move');
  const [capturedWhite, setCapturedWhite] = useState<string[]>([]);
  const [capturedBlack, setCapturedBlack] = useState<string[]>([]);

  // Puzzle mode state
  const [currentPuzzleIdx, setCurrentPuzzleIdx] = useState(0);
  const [puzzleSolved, setPuzzleSolved] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const activePuzzle: ChessPuzzle = CHESS_PUZZLES[currentPuzzleIdx];

  // Initialize or reset game
  const resetGame = () => {
    const newG = new Chess();
    setGame(newG);
    setSelectedSquare(null);
    setPossibleMoves([]);
    setGameStatus('White to move');
    setCapturedWhite([]);
    setCapturedBlack([]);
  };

  // Load puzzle
  const loadPuzzle = (p: ChessPuzzle) => {
    try {
      const pGame = new Chess(p.fen);
      setGame(pGame);
      setSelectedSquare(null);
      setPossibleMoves([]);
      setPuzzleSolved(false);
      setShowHint(false);
      setGameStatus(p.objective);
    } catch {}
  };

  useEffect(() => {
    if (tab === 'puzzle') {
      loadPuzzle(activePuzzle);
    } else {
      resetGame();
    }
  }, [tab, currentPuzzleIdx]);

  // Handle square click
  const handleSquareClick = (square: Square) => {
    soundFx.click();

    // If already selected, try moving
    if (selectedSquare) {
      if (selectedSquare === square) {
        setSelectedSquare(null);
        setPossibleMoves([]);
        return;
      }

      try {
        const move = game.move({
          from: selectedSquare,
          to: square,
          promotion: 'q',
        });

        if (move) {
          // Valid move made
          soundFx.click();
          setGame(new Chess(game.fen()));
          setSelectedSquare(null);
          setPossibleMoves([]);

          // Check if in puzzle mode
          if (tab === 'puzzle') {
            const sanMove = move.san;
            if (activePuzzle.solutionMoves.includes(sanMove) || game.isCheckmate()) {
              setPuzzleSolved(true);
              soundFx.correct();
              addXP(40);
              unlockAchievement('chess_grandmaster');
              setGameStatus('Checkmate! Puzzle Solved (+40 XP)');
              return;
            }
          }

          // Evaluate state
          updateGameState();

          // If in Play vs Computer mode and game not over, make Computer move
          if (tab === 'play' && !game.isGameOver()) {
            setTimeout(() => {
              makeComputerMove();
            }, 450);
          }
          return;
        }
      } catch {
        // Move was illegal, maybe selecting another friendly piece
      }
    }

    // Select piece
    const piece = game.get(square);
    if (piece && piece.color === game.turn()) {
      setSelectedSquare(square);
      const moves = game.moves({ square, verbose: true });
      setPossibleMoves(moves.map((m) => m.to));
    } else {
      setSelectedSquare(null);
      setPossibleMoves([]);
    }
  };

  // Computer AI move (Minimax heuristic or capture priority)
  const makeComputerMove = () => {
    if (game.isGameOver()) return;

    const moves = game.moves({ verbose: true });
    if (moves.length === 0) return;

    // Prefer checkmate or captures
    const captureMoves = moves.filter((m) => m.captured || m.san.includes('+') || m.san.includes('#'));
    const chosenMove = captureMoves.length > 0
      ? captureMoves[Math.floor(Math.random() * captureMoves.length)]
      : moves[Math.floor(Math.random() * moves.length)];

    game.move(chosenMove);
    setGame(new Chess(game.fen()));
    soundFx.click();
    updateGameState();
  };

  const updateGameState = () => {
    if (game.isCheckmate()) {
      soundFx.correct();
      setGameStatus(`Checkmate! ${game.turn() === 'w' ? 'Black' : 'White'} wins!`);
    } else if (game.isDraw()) {
      setGameStatus('Game drawn (Stalemate or repetition).');
    } else if (game.inCheck()) {
      setGameStatus(`${game.turn() === 'w' ? 'White' : 'Black'} is in Check!`);
    } else {
      setGameStatus(`${game.turn() === 'w' ? 'White' : 'Black'} to move`);
    }
  };

  // Render 8x8 Board
  const board = game.board();

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white max-w-lg mx-auto p-4 select-none">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between pt-1 pb-3">
          <button
            onClick={() => navigateTo('home')}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2">
            <span className="text-xl">♟️</span>
            <h2 className="text-lg font-bold font-display">Chess Academy</h2>
          </div>
          <button
            onClick={resetGame}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white"
            title="Reset Board"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-200/80 dark:bg-slate-900 rounded-2xl mb-3 text-xs font-bold">
          <button
            onClick={() => setTab('play')}
            className={`flex-1 py-2 rounded-xl transition-all ${
              tab === 'play'
                ? 'bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Play vs AI
          </button>
          <button
            onClick={() => setTab('puzzle')}
            className={`flex-1 py-2 rounded-xl transition-all ${
              tab === 'puzzle'
                ? 'bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Puzzles
          </button>
          <button
            onClick={() => setTab('rules')}
            className={`flex-1 py-2 rounded-xl transition-all ${
              tab === 'rules'
                ? 'bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Piece Rules
          </button>
        </div>

        {/* Status bar */}
        <div className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-center text-slate-700 dark:text-slate-300 mb-2">
          {gameStatus}
        </div>
      </div>

      {/* Center Board View */}
      {tab !== 'rules' ? (
        <div className="flex flex-col items-center my-auto">
          {/* 8x8 Chess Grid */}
          <div className="w-[336px] h-[336px] sm:w-[360px] sm:h-[360px] rounded-2xl overflow-hidden border-4 border-amber-900/60 shadow-xl bg-amber-100 dark:bg-slate-900 grid grid-rows-8 grid-cols-8">
            {board.map((row, rIdx) =>
              row.map((piece, cIdx) => {
                const squareName = `${String.fromCharCode(97 + cIdx)}${8 - rIdx}` as Square;
                const isLight = (rIdx + cIdx) % 2 === 0;
                const isSelected = selectedSquare === squareName;
                const isPossible = possibleMoves.includes(squareName);

                return (
                  <button
                    key={squareName}
                    onClick={() => handleSquareClick(squareName)}
                    className={`relative flex items-center justify-center font-bold text-2xl transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-sky-400/80 text-white'
                        : isPossible
                        ? isLight
                          ? 'bg-emerald-200'
                          : 'bg-emerald-400/70'
                        : isLight
                        ? 'bg-[#F0D9B5]'
                        : 'bg-[#B58863]'
                    }`}
                  >
                    {/* Legal move indicator dot */}
                    {isPossible && !piece && (
                      <div className="w-3 h-3 rounded-full bg-emerald-700/60" />
                    )}

                    {/* Chess piece glyph */}
                    {piece && (
                      <span
                        className={`transition-transform active:scale-90 ${
                          piece.color === 'w' ? 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]' : 'text-slate-950'
                        }`}
                      >
                        {PIECE_SYMBOLS[piece.color === 'w' ? piece.type.toUpperCase() : piece.type]}
                      </span>
                    )}

                    {/* Subtle board rank and file labels */}
                    {cIdx === 0 && (
                      <span className="absolute top-0.5 left-0.5 text-[8px] font-mono opacity-50">
                        {8 - rIdx}
                      </span>
                    )}
                    {rIdx === 7 && (
                      <span className="absolute bottom-0.5 right-0.5 text-[8px] font-mono opacity-50">
                        {String.fromCharCode(97 + cIdx)}
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>

          {/* Puzzle Mode Controls & Hints */}
          {tab === 'puzzle' && (
            <div className="w-full mt-4 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-500">
                  Puzzle {currentPuzzleIdx + 1} of {CHESS_PUZZLES.length} · {activePuzzle.title}
                </span>
                <button
                  onClick={() => setShowHint(true)}
                  className="flex items-center gap-1 text-sky-500 font-bold hover:underline"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>Hint</span>
                </button>
              </div>

              {showHint && (
                <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-200 text-xs">
                  {activePuzzle.hint}
                </div>
              )}

              {puzzleSolved && (
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs font-bold flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Puzzle Completed!</span>
                  </div>
                  {currentPuzzleIdx < CHESS_PUZZLES.length - 1 && (
                    <button
                      onClick={() => setCurrentPuzzleIdx((prev) => prev + 1)}
                      className="px-3 py-1 rounded-lg bg-emerald-500 text-white font-bold text-xs"
                    >
                      Next Puzzle
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        /* Rules and Piece Movement Guides */
        <div className="my-auto space-y-3 max-h-[60vh] overflow-y-auto pr-1">
          {[
            { piece: 'Pawn (♟)', move: 'Moves forward 1 square (or 2 on first move). Captures diagonally 1 square forward.' },
            { piece: 'Knight (♞)', move: 'Moves in an "L" shape: 2 squares in one direction, then 1 perpendicular. Can jump over other pieces.' },
            { piece: 'Bishop (♝)', move: 'Moves any number of vacant squares diagonally.' },
            { piece: 'Rook (♜)', move: 'Moves any number of vacant squares horizontally or vertically.' },
            { piece: 'Queen (♛)', move: 'Combines the power of Rook and Bishop: any distance in any straight line.' },
            { piece: 'King (♚)', move: 'Moves 1 square in any direction. The most important piece—never let it get checkmated!' },
          ].map((item) => (
            <div key={item.piece} className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <div className="font-bold text-sm text-sky-600 dark:text-sky-400 mb-1">{item.piece}</div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{item.move}</p>
            </div>
          ))}
        </div>
      )}

      {/* Bottom Action */}
      <div className="pt-2 pb-4">
        <button
          onClick={() => navigateTo('home')}
          className="w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-800 dark:hover:bg-slate-700 font-bold text-sm shadow-md"
        >
          Return to Dashboard
        </button>
      </div>
    </div>
  );
};
