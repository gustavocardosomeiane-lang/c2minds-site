import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Formats a section index as an editing timecode, e.g. 1 -> "00:00:01:00" */
export function toTimecode(n: number) {
  const seconds = n.toString().padStart(2, "0");
  return `00:00:${seconds}:00`;
}
