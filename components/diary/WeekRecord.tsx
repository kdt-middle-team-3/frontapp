import Link from "next/link";
import SproutCharacter from "@/components/common/SproutCharacter";
import { weekdayOf } from "@/lib/date";
import { cn } from "@/lib/utils";
import { DiaryHomeDTO } from "@/types/diary/diary.type";

// 이번 주 기록: 쓴 날은 일기 보기, 안 쓴 지난 날은 그 날짜로 쓰기
export default function WeekRecord({ home }: { home: DiaryHomeDTO }) {
    return (
        <section className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">이번 주 기록</h2>
                <span className="text-sm font-semibold text-primary">{home.week.writtenCount}일 작성</span>
            </div>

            <ol className="grid grid-cols-7 gap-1">
                {home.week.days.map((day) => {
                    const isFuture = day.date > home.today
                    const href = day.diaryId
                        ? `/diaries/${day.diaryId}`
                        : isFuture ? null : `/diaries/new?date=${day.date}`
                    const label = `${weekdayOf(day.date)}요일 ${day.hasDiary ? "일기 보기" : "일기 쓰기"}`
                    const circle = (
                        <span className={cn(
                            "flex size-10 items-center justify-center rounded-full border border-dashed border-slate-300 bg-[#f6f7fb]",
                            day.hasStamp && "border-solid",
                            day.isToday && "border-2 border-solid border-primary"
                        )}>
                            {day.hasStamp && <SproutCharacter className="size-8" />}
                        </span>
                    )

                    return (
                        <li
                            key={day.date}
                            className={cn(
                                "flex flex-col items-center gap-1 text-sm text-muted-foreground",
                                day.isToday && "font-bold text-primary"
                            )}
                        >
                            {href ? <Link href={href} aria-label={label}>{circle}</Link> : circle}
                            {weekdayOf(day.date)}
                        </li>
                    );
                })}
            </ol>
        </section>
    );
}
