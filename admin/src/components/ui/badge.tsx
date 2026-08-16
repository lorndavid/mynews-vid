import { cn } from "@/lib/utils";

const tones: Record<string, string> = {
  published: "bg-green-600/10 text-green-700 dark:text-green-400",
  active: "bg-green-600/10 text-green-700 dark:text-green-400",
  approved: "bg-green-600/10 text-green-700 dark:text-green-400",
  subscribed: "bg-green-600/10 text-green-700 dark:text-green-400",
  draft: "bg-slate-500/10 text-slate-600 dark:text-slate-300",
  scheduled: "bg-blue-600/10 text-blue-700 dark:text-blue-400",
  in_review: "bg-amber-600/10 text-amber-700 dark:text-amber-400",
  pending: "bg-amber-600/10 text-amber-700 dark:text-amber-400",
  rejected: "bg-red-600/10 text-red-700 dark:text-red-400",
  spam: "bg-red-600/10 text-red-700 dark:text-red-400",
  deleted: "bg-red-600/10 text-red-700 dark:text-red-400",
  archived: "bg-slate-500/10 text-slate-600 dark:text-slate-300",
  paused: "bg-slate-500/10 text-slate-600 dark:text-slate-300",
  expired: "bg-slate-500/10 text-slate-600 dark:text-slate-300",
  inactive: "bg-slate-500/10 text-slate-600 dark:text-slate-300",
  inactive2: "bg-slate-500/10 text-slate-600 dark:text-slate-300",
};

export function Badge({ value, className }: { value: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-[0.6875rem] font-semibold capitalize",
        tones[value] ?? "bg-accent-soft text-accent",
        className,
      )}
    >
      {value.replace(/_/g, " ")}
    </span>
  );
}
