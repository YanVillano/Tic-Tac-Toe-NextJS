"use client";

import { useState } from "react";
import { Board as BoardUI } from "../components/ui/board";
import { GameControls } from "../components/ui/game-controls";
import { Scoreboard } from "../components/ui/scoreboard";
import {
  Board,
  Player,
  emptyBoard,
  calculateWinner,
  isDraw,
} from "@/lib/game";

export default function Home() {
  const [board, setBoard] = useState<Board>(emptyBoard());
  const [history, setHistory] = useState<Board[]>([]);
  const [future, setFuture] = useState<Board[]>([]);
  const [xIsNext, setXIsNext] = useState(true);
  const [xWins, setXWins] = useState(0);
  const [oWins, setOWins] = useState(0);
  const [draws, setDraws] = useState(0);

  const winner = calculateWinner(board);
  const draw = isDraw(board);

  function handleMove(idx: number) {
    if (board[idx] || winner) return;

    const newBoard = [...board];
    newBoard[idx] = xIsNext ? "X" : "O";

    setHistory([...history, board]);
    setFuture([]);
    setBoard(newBoard);
    setXIsNext(!xIsNext);

    const gameWinner = calculateWinner(newBoard);
    if (gameWinner) {
      if (gameWinner === "X") setXWins((w) => w + 1);
      if (gameWinner === "O") setOWins((w) => w + 1);
    } else if (isDraw(newBoard)) {
      setDraws((d) => d + 1);
    }
  }

  function handleUndo() {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setFuture([board, ...future]);
    setHistory(history.slice(0, -1));
    setBoard(prev);
    setXIsNext(!xIsNext);
  }

  function handleRedo() {
    if (future.length === 0) return;
    const next = future[0];
    setHistory([...history, board]);
    setFuture(future.slice(1));
    setBoard(next);
    setXIsNext(!xIsNext);
  }

  function handleRestart() {
    setBoard(emptyBoard());
    setHistory([]);
    setFuture([]);
    setXIsNext(true);
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-4">
      <h1 className="text-3xl font-bold">Tic Tac Toe</h1>

      <BoardUI
        board={board}
        onMove={handleMove}
        disabled={Boolean(winner) || draw}
      />

      <GameControls
        canUndo={history.length > 0}
        canRedo={future.length > 0}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onRestart={handleRestart}
      />

      <Scoreboard xWins={xWins} oWins={oWins} draws={draws} />

      <div className="mt-4 text-lg font-medium">
        {winner
          ? `Winner: ${winner}`
          : draw
          ? "It's a draw!"
          : `Next player: ${xIsNext ? "X" : "O"}`}
      </div>
    </main>
  );
}
