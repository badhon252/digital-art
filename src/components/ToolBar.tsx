import { type ChangeEvent, useState, useCallback } from "react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Undo, Download } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ToolBarProps {
  color: string;
  setColor: (color: string) => void;
  brushRadius: number;
  setBrushRadius: (radius: number) => void;
  onUndo: () => void;
  onExport: (format: string) => void;
}

export default function ToolBar({
  color,
  setColor,
  brushRadius,
  setBrushRadius,
  onUndo,
  onExport,
}: ToolBarProps) {
  const [exportFormat, setExportFormat] = useState<string>("png");

  const handleColorChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      setColor(e.target.value);
    },
    [setColor]
  );

  const handleBrushSizeChange = useCallback(
    (value: number[]) => {
      setBrushRadius(value[0]);
    },
    [setBrushRadius]
  );

  const exportFormats = ["png", "jpg", "svg"];

  return (
    <div className="flex items-center space-x-4 mb-4">
      <input
        type="color"
        value={color}
        onChange={handleColorChange}
        className="w-10 h-10 border-none rounded"
      />
      <div className="flex items-center space-x-2 flex-1">
        <span>Brush Size:</span>
        <Slider
          min={1}
          max={20}
          step={1}
          value={[brushRadius]}
          onValueChange={handleBrushSizeChange}
          className="w-32"
        />
        <span>{brushRadius}px</span>
      </div>
      <Button
        onClick={onUndo}
        variant="outline"
        className="flex items-center gap-2"
      >
        <Undo size={16} />
        Undo
      </Button>
      <Select value={exportFormat} onValueChange={setExportFormat}>
        <SelectTrigger className="w-[120px]">
          <SelectValue placeholder="Export as" />
        </SelectTrigger>
        <SelectContent>
          {exportFormats.map((format) => (
            <SelectItem key={format} value={format}>
              {format.toUpperCase()}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button
        onClick={() => onExport(exportFormat)}
        className="flex items-center gap-2"
      >
        <Download size={16} />
        Export
      </Button>
    </div>
  );
}
