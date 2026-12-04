import type { Metadata } from "next";
import GameFlow from "@/components/game/GameFlow";

export const metadata: Metadata = {
  title: "Chơi · Sơn Hà Lục",
};

export default function GamePage() {
  return <GameFlow />;
}
