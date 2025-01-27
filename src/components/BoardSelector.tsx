import { Button } from "@/components/ui/button";

interface BoardSelectorProps {
  boards: string[];
  activeBoard: string;
  onSelectBoard: (boardId: string) => void;
  onNewBoard: () => void;
}

export default function BoardSelector({
  boards,
  activeBoard,
  onSelectBoard,
  onNewBoard,
}: BoardSelectorProps) {
  return (
    <div className="flex space-x-2 mb-4 overflow-x-auto pb-2">
      {boards.map((boardId) => (
        <Button
          key={boardId}
          onClick={() => onSelectBoard(boardId)}
          variant={boardId === activeBoard ? "default" : "outline"}
        >
          Board {Number.parseInt(boardId.split("-")[1]) + 1}
        </Button>
      ))}
      {boards.length < 5 && (
        <Button onClick={onNewBoard} variant="outline">
          New Board
        </Button>
      )}
    </div>
  );
}
