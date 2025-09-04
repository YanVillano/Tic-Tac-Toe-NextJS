"use client";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function Scoreboard({
  xWins,
  oWins,
  draws,
}: {
  xWins: number;
  oWins: number;
  draws: number;
}) {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-lg">Scoreboard</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-3 gap-2 text-center">
        <div>
          <div className="text-xs opacity-70">X</div>
          <div className="text-2xl font-semibold">{xWins}</div>
        </div>
        <div>
          <div className="text-xs opacity-70">Draws</div>
          <div className="text-2xl font-semibold">{draws}</div>
        </div>
        <div>
          <div className="text-xs opacity-70">O</div>
          <div className="text-2xl font-semibold">{oWins}</div>
        </div>
      </CardContent>
    </Card>
  );
}
