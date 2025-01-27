import { memo } from "react";
import type { Board } from "../types";
import { Button } from "@/components/ui/button";

interface BoardListProps {
  boards: Board[];
  activeBoard: string;
  setActiveBoard: (id: string) => void;
}

/**
 * BoardList component - Displays a list of drawing boards
 *
 * This component renders a list of buttons, each representing a drawing board.
 * The active board is highlighted, and clicking a board button sets it as active.
 */
const BoardList = memo(function BoardList({
  boards,
  activeBoard,
  setActiveBoard,
}: BoardListProps) {
  return (
    <div className="mb-4 flex space-x-2 overflow-x-auto pb-2">
      {boards.map((board) => (
        <Button
          key={board.id}
          onClick={() => setActiveBoard(board.id)}
          variant={board.id === activeBoard ? "default" : "outline"}
          className="whitespace-nowrap"
        >
          {board.name}
        </Button>
      ))}
    </div>
  );
});

export default BoardList;
