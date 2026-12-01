"use client"

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getDiariesApi } from "@/api/diary/diary.api";
import ApiErrorMessage from "@/components/common/ApiErrorMessage";
import Loading from "@/components/common/Loading";
import DiaryCard from "@/components/diary/DiaryCard";
import DiaryHeader from "@/components/diary/DiaryHeader";
import { Button } from "@/components/ui/button";
import { todayKst } from "@/lib/date";

const LIMIT = 15 // 한 페이지에 보여줄 일기 개수

// 전체보기 (월별 보기, 나눠 보기)
export default function DiaryAllPage() {

    const [month, setMonth] = useState("") // 비어 있으면 전체
    const [page, setPage] = useState(0)

    const { data, error, isPending } = useQuery({
        queryKey: ["diaries", "list", month, page],
        queryFn: () => getDiariesApi(page * LIMIT, LIMIT, month || undefined),
        retry: false
    })

    const changeMonth = (value: string) => {
        setMonth(value)
        setPage(0)
    }

    // 마지막 페이지의 일기를 모두 지우면 앞 페이지로 이동
    if (data && page > 0 && page >= data.totalPages) setPage(Math.max(data.totalPages - 1, 0))

    return (
        <>
            <DiaryHeader title="전체 일기" backHref="/diaries" />

            <div className="flex items-center gap-2">
                <input
                    type="month"
                    aria-label="월 선택"
                    min="1900-01"
                    className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2"
                    value={month}
                    onChange={(e) => changeMonth(e.target.value)}
                />
                <Button variant="outline" disabled={!month} onClick={() => changeMonth("")}>전체</Button>
            </div>

            {isPending && <Loading />}
            {error && <ApiErrorMessage error={error} />}

            {data && !error && (
                <>
                    <p className="px-1 text-sm text-muted-foreground">
                        {data.totalCount ? `${data.totalCount}개의 일기` : "작성한 일기가 없습니다."}
                    </p>

                    <ul className="flex flex-col gap-3">
                        {data.items?.map((diary) => (
                            <li key={diary.diaryId}><DiaryCard diary={diary} today={todayKst()} /></li>
                        ))}
                    </ul>

                    {data.totalPages > 1 && (
                        <nav className="flex items-center justify-center gap-3">
                            <Button variant="outline" disabled={page === 0} onClick={() => setPage(page - 1)}>
                                이전
                            </Button>
                            <span className="text-sm">{page + 1} / {data.totalPages}</span>
                            <Button variant="outline" disabled={page + 1 >= data.totalPages} onClick={() => setPage(page + 1)}>
                                다음
                            </Button>
                        </nav>
                    )}
                </>
            )}
        </>
    );
}
