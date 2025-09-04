"use client";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Undo2, Redo2, RotateCcw } from "lucide-react";

export function GameControls({
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onRestart,
}: {
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onRestart: () => void;
}) {
  return (
    <div className="flex flex-col sm:flex-row items-stretch gap-2">
      <Button
        onClick={onUndo}
        disabled={!canUndo}
        className="flex-1"
        variant="secondary"
      >
        <Undo2 className="mr-2 h-4 w-4" /> Undo
      </Button>
      <Button
        onClick={onRedo}
        disabled={!canRedo}
        className="flex-1"
        variant="secondary"
      >
        <Redo2 className="mr-2 h-4 w-4" /> Redo
      </Button>
      <Separator orientation="vertical" className="hidden sm:block mx-1" />
      <Button onClick={onRestart} className="flex-1" variant="outline">
        <RotateCcw className="mr-2 h-4 w-4" /> Restart
      </Button>
    </div>
  );
}
