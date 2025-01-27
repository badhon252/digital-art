import { memo } from "react";
import type { HistoryItem } from "../types";
import { ScrollArea } from "@/components/ui/scroll-area";

interface SidebarProps {
  history: HistoryItem[];
}

/**
 * Sidebar component - Displays the action history
 *
 * This component shows a scrollable list of actions performed in the application,
 * such as creating new boards, undoing actions, and exporting drawings.
 */
const Sidebar = memo(function Sidebar({ history }: SidebarProps) {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 p-4">
      <h2 className="text-xl font-semibold mb-4">History</h2>
      <ScrollArea className="h-[calc(100vh-8rem)]">
        <ul className="space-y-2">
          {history.map((item) => (
            <li key={item.id} className="p-2 bg-gray-50 rounded-md">
              <p className="font-medium">{item.action}</p>
              <p className="text-sm text-gray-600">{item.details}</p>
            </li>
          ))}
        </ul>
      </ScrollArea>
    </aside>
  );
});

export default Sidebar;
