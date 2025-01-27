"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import {
  ReactSketchCanvas,
  type ReactSketchCanvasRef,
} from "react-sketch-canvas";
import ToolBar from "@/components/ToolBar";
import BoardSelector from "@/components/BoardSelector";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

interface Board {
  id: string;
  paths: any[];
}
// type ExportImageType = "svg";

export default function Home() {
  const [color, setColor] = useState("#000000");
  const [brushRadius, setBrushRadius] = useState(15);
  const [boards, setBoards] = useState<Board[]>([{ id: "board-0", paths: [] }]);
  const [activeBoard, setActiveBoard] = useState("board-0");
  const canvasRef = useRef<ReactSketchCanvasRef>(null);

  const handleExport = useCallback(
    async (format: any) => {
      if (canvasRef.current) {
        try {
          const dataUrl = await (format === "svg"
            ? canvasRef.current.exportSvg()
            : canvasRef.current.exportImage(format));

          const link = document.createElement("a");
          link.href = dataUrl;
          link.download = `artwork-${activeBoard}.${format}`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        } catch (error) {
          console.error("Export failed:", error);
        }
      }
    },
    [activeBoard]
  );

  const handleUndo = useCallback(() => {
    if (canvasRef.current) {
      canvasRef.current.undo();
    }
  }, []);

  const handleClear = useCallback(() => {
    if (canvasRef.current) {
      canvasRef.current.clearCanvas();
      setBoards((prevBoards) =>
        prevBoards.map((board) =>
          board.id === activeBoard ? { ...board, paths: [] } : board
        )
      );
    }
  }, [activeBoard]);

  const createNewBoard = useCallback(() => {
    if (boards.length < 5) {
      const newBoardId = `board-${boards.length}`;
      setBoards((prevBoards) => [...prevBoards, { id: newBoardId, paths: [] }]);
      setActiveBoard(newBoardId);
    }
  }, [boards]);

  const handleSelectBoard = useCallback((boardId: string) => {
    setActiveBoard(boardId);
  }, []);

  const handleDraw = useCallback(() => {
    if (canvasRef.current) {
      canvasRef.current.exportPaths().then((paths) => {
        setBoards((prevBoards) =>
          prevBoards.map((board) =>
            board.id === activeBoard ? { ...board, paths } : board
          )
        );
      });
    }
  }, [activeBoard]);

  useEffect(() => {
    const currentBoard = boards.find((board) => board.id === activeBoard);
    if (canvasRef.current && currentBoard) {
      canvasRef.current.clearCanvas();
      if (currentBoard.paths.length > 0) {
        canvasRef.current.loadPaths(currentBoard.paths);
      }
    }
  }, [activeBoard, boards]);

  return (
    <div className="min-h-screen bg-background p-8">
      <main className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-center">
            Digital Art Creator
          </h1>
          <Button onClick={handleClear} className="flex items-center gap-2">
            <PlusCircle size={20} />
            Clear Canvas
          </Button>
        </div>
        <BoardSelector
          boards={boards.map((board) => board.id)}
          activeBoard={activeBoard}
          onSelectBoard={handleSelectBoard}
          onNewBoard={createNewBoard}
        />
        <div className="bg-card p-6 rounded-lg shadow-md">
          <ToolBar
            color={color}
            setColor={setColor}
            brushRadius={brushRadius}
            setBrushRadius={setBrushRadius}
            onUndo={handleUndo}
            onExport={handleExport}
          />
          <div className="mt-4 border border-border rounded-lg overflow-hidden">
            <ReactSketchCanvas
              ref={canvasRef}
              strokeColor={color}
              strokeWidth={brushRadius}
              className="react-sketch-canvas h-[600px]"
              height="600px"
              onStroke={handleDraw}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
