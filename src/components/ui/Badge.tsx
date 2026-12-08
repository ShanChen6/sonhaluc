import type { ComponentProps } from "react";
import { cn } from "./cn";

export type BadgeTone = "neutral" | "accent" | "gold";

const TONE: Record<BadgeTone, string> = {
  neutral: "border-line/40 text-muted",
  accent: "border-accent-text/60 text-accent-text",
  gold: "border-gold/60 text-gold",
};

/** Nhãn trạng thái ngắn (Đã thắng, Gãy, NPC…). Luôn có chữ, không chỉ dựa vào màu. */
export function Badge({ tone = "neutral", className, ...rest }: { tone?: BadgeTone } & ComponentProps<"span">) {
  return <span className={cn("inline-flex items-center rounded border px-2 py-0.5 text-sm whitespace-nowrap", TONE[tone], className)} {...rest} />;
}
