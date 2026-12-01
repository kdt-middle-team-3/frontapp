import Link from "next/link";
import { ChevronRight } from "lucide-react";
import MoodBadge from "@/components/diary/MoodBadge";
import { inferMood } from "@/components/diary/inferMood";
import { formatDiaryDate } from "@/lib/date";
import { DiaryItemDTO } from "@/types/diary/diary.type";

export default function DiaryCard({ diary, today }: { diary: DiaryItemDTO, today: string }) {
    // 본문에 감정 표현이 있으면 그 기분을, 없으면 직접 남긴 기분 기록을 보여준다
    const mood = inferMood(diary.content) ?? diary.mood

    return (
        <Link href={`/diaries/${diary.diaryId}`} className="flex flex-col gap-2 rounded-3xl border border-slate-200 bg-white p-5 hover:bg-muted">
            <div className="flex min-h-6 items-center justify-between gap-2">
                <p className="font-semibold">
                    {formatDiaryDate(diary.diaryDate, today)}
                    {diary.diaryDate === today && " · 오늘"}
                </p>
                {mood && <MoodBadge mood={mood} />}
            </div>
            <div className="flex items-center gap-3">
                <p className="line-clamp-2 flex-1 whitespace-pre-line break-keep break-words text-sm text-muted-foreground">
                    {diary.content}
                </p>
                <ChevronRight className="size-5 shrink-0 text-muted-foreground" />
            </div>
        </Link>
    );
}
