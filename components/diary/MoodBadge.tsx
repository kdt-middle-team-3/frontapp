import { cn } from "@/lib/utils";
import { MoodDTO, MoodLevel } from "@/types/mood/mood.type";

const styles: Record<MoodLevel, { label: string, className: string }> = {
    good: { label: "좋음", className: "bg-emerald-50 text-emerald-700" },
    neutral: { label: "보통", className: "bg-amber-50 text-amber-800" },
    bad: { label: "힘듦", className: "bg-slate-100 text-slate-600" },
}

// 그날 기분 배지: 고른 키워드가 있으면 키워드, 없으면 단계 이름
export default function MoodBadge({ mood }: { mood: MoodDTO }) {
    const { label, className } = styles[mood.level]
    return (
        <span className={cn("rounded-lg px-3 py-1 text-xs font-semibold", className)}>
            {mood.tag ?? label}
        </span>
    );
}
