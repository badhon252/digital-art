"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import type { HistoryItem } from "../types";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const presetImages = [
  "/placeholder1.svg",
  "/placeholder2.svg",
  "/placeholder3.svg",
];

interface MatchingFeatureProps {
  canvasData: string | null;
  onExport: (format: string) => void;
  setHistory: React.Dispatch<React.SetStateAction<HistoryItem[]>>;
}

export default function MatchingFeature({
  canvasData,
  onExport,
  setHistory,
}: MatchingFeatureProps) {
  const [matchScore, setMatchScore] = useState<number | null>(null);
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null);
  const [exportFormat, setExportFormat] = useState<string>("png");

  const handleCompare = useCallback(async () => {
    if (!canvasData || !selectedPreset) return;

    try {
      const response = await fetch("/api/compare", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ canvasData, presetImage: selectedPreset }),
      });

      if (response.ok) {
        const result = await response.json();
        setMatchScore(result.matchScore);
        setHistory((prev) => [
          ...prev,
          {
            id: Date.now(),
            action: "Compare",
            details: `Compared with ${selectedPreset}, Score: ${result.matchScore.toFixed(
              2
            )}`,
          },
        ]);
      } else {
        console.error("Failed to compare images");
      }
    } catch (error) {
      console.error("Error comparing images:", error);
    }
  }, [canvasData, selectedPreset, setHistory]);

  const exportFormats = ["png", "jpg", "webp", "svg"];

  return (
    <div className="mt-4 space-y-4">
      <h2 className="text-xl font-semibold">Compare with Preset Images</h2>
      <div className="flex space-x-4">
        {presetImages.map((img, index) => (
          <div
            key={index}
            className={`border-2 p-1 cursor-pointer rounded-lg ${
              selectedPreset === img ? "border-blue-500" : "border-gray-300"
            }`}
            onClick={() => setSelectedPreset(img)}
          >
            <Image
              src={img || "/placeholder.svg"}
              alt={`Preset ${index + 1}`}
              width={100}
              height={100}
            />
          </div>
        ))}
      </div>
      <div className="flex space-x-4 items-center">
        <Button
          onClick={handleCompare}
          disabled={!canvasData || !selectedPreset}
          className="bg-purple-500 hover:bg-purple-600 text-white"
        >
          Compare
        </Button>
        <Select value={exportFormat} onValueChange={setExportFormat}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select format" />
          </SelectTrigger>
          <SelectContent>
            {exportFormats.map((format) => (
              <SelectItem key={format} value={format}>
                Export as {format.toUpperCase()}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          onClick={() => onExport(exportFormat)}
          disabled={!canvasData}
          className="bg-green-500 hover:bg-green-600 text-white"
        >
          Export
        </Button>
      </div>
      {matchScore !== null && (
        <p className="text-lg font-medium">
          Comparison Score: {matchScore.toFixed(2)}
        </p>
      )}
    </div>
  );
}
