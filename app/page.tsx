import ModeToggle from "@/components/mode-toggle";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen font-display">
      <ModeToggle />
      Agents that do your work. Approvals that keep you safe
    </div>
  );
}
