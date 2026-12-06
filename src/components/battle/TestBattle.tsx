"use client";

import BattleScreen from "./BattleScreen";
import { newTestBattle, TEST_SETUP } from "@/data/test-battle";

export default function TestBattle() {
  return <BattleScreen setup={TEST_SETUP} initial={() => newTestBattle()} title="Trận thử" />;
}
