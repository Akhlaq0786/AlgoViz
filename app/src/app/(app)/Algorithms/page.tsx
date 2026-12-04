import type { Metadata } from "next";
import AlgorithmSelector from "@/components/Algorithm/algorithmSelector";

export const metadata: Metadata = {
  title: "Choose an algorithm",
  description:
    "Browse 18 sorting algorithms, preview each one, and open it to run on your own numbers.",
};

export default function AlgorithmsPage() {
  return <AlgorithmSelector />;
}
