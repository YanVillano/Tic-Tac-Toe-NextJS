"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Board as BoardT, Player } from "@/lib/game";

export function Board({
  board,
  onMove,
  disabled,
}: {
  board: BoardT;
  onMove: (idx: number) => void;
  disabled?: boolean;
}) {
  return (
    <Card className="w-full max-w-sm">
      <CardContent className="p-3 sm:p-4">
        <div
          role="grid"
          aria-label="Tic Tac Toe board"
          className="grid grid-cols-3 gap-2"
        >
          {board.map((cell, i) => (
            <Square
              key={i}
              value={cell}
              onClick={() => onMove(i)}
              disabled={disabled || Boolean(cell)}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function Square({
  value,
  onClick,
  disabled,
}: {
  value: Player | null;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <Button
      variant="outline"
      disabled={disabled}
      onClick={onClick}
      aria-label={value ? `Cell ${value}` : "Empty cell"}
      className={cn(
        "h-20 w-20 text-3xl font-semibold sm:h-24 sm:w-24",
        !value && "hover:scale-[1.02] transition-transform"
      )}
    >
      {value ?? "\u00A0"}
    </Button>
  );
}
