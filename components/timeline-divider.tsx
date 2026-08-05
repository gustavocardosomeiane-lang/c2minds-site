import { toTimecode } from "@/lib/utils";

interface TimelineDividerProps {
  index: number;
  label: string;
}

/**
 * Every section is framed like a marker on a video editing timeline:
 * a timecode + label sitting on a ruler of tick marks. This is the
 * page's signature structural device — it encodes what C2 Minds
 * actually does (cutting timelines), rather than a decorative rule.
 */
export function TimelineDivider({ index, label }: TimelineDividerProps) {
  return (
    <div className="mb-14 flex items-center gap-4 md:mb-20">
      <span className="whitespace-nowrap font-mono text-xs text-violet-light">
        {toTimecode(index)}
      </span>
      <div className="relative h-3 flex-1 overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 right-0 flex items-center gap-[6px]"
          aria-hidden
        >
          {Array.from({ length: 60 }).map((_, i) => (
            <span
              key={i}
              className="h-full w-px shrink-0 bg-line"
              style={{ height: i % 5 === 0 ? "100%" : "40%" }}
            />
          ))}
        </div>
      </div>
      <span className="whitespace-nowrap font-display text-xs uppercase tracking-[0.25em] text-mist">
        {label}
      </span>
    </div>
  );
}
