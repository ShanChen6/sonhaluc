import type { Metadata } from "next";
import TestBattle from "@/components/battle/TestBattle";

export const metadata: Metadata = {
  title: "Trận thử · Sơn Hà Lục",
};

export default function TestBattlePage() {
  return <TestBattle />;
}
