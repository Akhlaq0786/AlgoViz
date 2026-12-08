import type { Metadata } from "next";
import AlgorithmSelector from "@/components/Algorithm/algorithmSelector";

export const metadata: Metadata = {
  title: "Select an algorithm",
  description:
    "Browse the sorting algorithms and open one to run it on your own numbers.",
};

export default function AlgorithmsPage() {
  return (
    <div className="min-h-[calc(100vh-65px)] bg-slate-200 p-1 lg:p-3">
      <AlgorithmSelector />
    </div>
  );
}