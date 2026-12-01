"use client"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createMoodRecordApi, getMoodRecordApi, updateMoodRecordApi } from "@/api/mood/mood.api";
import ApiErrorMessage from "@/components/common/ApiErrorMessage";
import { daysBetween, todayKst } from "@/lib/date";
import { cn } from "@/lib/utils";
import { MOOD_TAGS, MoodRecordSaveDTO } from "@/types/mood/mood.type";

// 마음 날씨 1~5
const WEATHERS = [
    { score: 1, icon: "🌧️", label: "비" },
    { score: 2, icon: "☁️", label: "흐림" },
    { score: 3, icon: "⛅", label: "구름 조금" },
    { score: 4, icon: "🌤️", label: "맑음" },
    { score: 5, icon: "☀️", label: "화창" },
]

// 백엔드 규칙: 새 기록은 오늘부터 7일 전까지 (이미 있는 기록은 언제든 수정)
const PAST_DAYS_LIMIT = 7

// 그날 기분 남기기 (누르면 바로 저장)
export default function MoodPicker({ date }: { date: string }) {

    const queryClient = useQueryClient()
    const queryKey = ["mood", date]

    const { data, error } = useQuery({
        queryKey,
        queryFn: () => getMoodRecordApi(date),
        retry: false
    })
    const record = data?.record ?? null

    const save = useMutation({
        mutationFn: (dto: MoodRecordSaveDTO) =>
            record ? updateMoodRecordApi(record.emotionId, dto) : createMoodRecordApi(date, dto),
        // 실패해도(다른 곳에서 먼저 기록한 409 등) 최신 상태를 다시 읽는다
        onSettled: () => Promise.all([
            queryClient.invalidateQueries({ queryKey }),
            queryClient.invalidateQueries({ queryKey: ["diaries"] })
        ])
    })

    if (error) return <ApiErrorMessage error={error} />
    if (!data) return null
    if (!record && daysBetween(date, todayKst()) > PAST_DAYS_LIMIT) return null

    return (
        <section className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-5">
            <h2 className="font-bold">그날의 마음</h2>

            <div className="grid grid-cols-5 gap-1">
                {WEATHERS.map(({ score, icon, label }) => (
                    <button
                        key={score}
                        type="button"
                        aria-pressed={record?.moodScore === score}
                        disabled={save.isPending}
                        onClick={() => save.mutate({ moodScore: score, moodTag: record?.moodTag ?? null })}
                        className={cn(
                            "flex flex-col items-center gap-1 rounded-xl border border-slate-200 py-2 text-xs disabled:opacity-50",
                            record?.moodScore === score && "border-primary bg-blue-50 font-semibold text-primary"
                        )}
                    >
                        <span aria-hidden="true" className="text-2xl">{icon}</span>
                        {label}
                    </button>
                ))}
            </div>

            {record ? (
                <div className="flex flex-wrap gap-2">
                    {MOOD_TAGS.map((tag) => (
                        <button
                            key={tag}
                            type="button"
                            aria-pressed={record.moodTag === tag}
                            disabled={save.isPending}
                            // 고른 키워드를 다시 누르면 해제
                            onClick={() => save.mutate({
                                moodScore: record.moodScore,
                                moodTag: record.moodTag === tag ? null : tag
                            })}
                            className={cn(
                                "rounded-full border border-slate-200 px-3 py-1 text-sm disabled:opacity-50",
                                record.moodTag === tag && "border-primary bg-primary text-white"
                            )}
                        >
                            {tag}
                        </button>
                    ))}
                </div>
            ) : (
                <p className="text-sm text-muted-foreground">마음 날씨를 고르면 키워드도 남길 수 있어요.</p>
            )}

            {save.error && <ApiErrorMessage error={save.error} />}
        </section>
    );
}
