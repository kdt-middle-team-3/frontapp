"use client"

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ChevronRight, Pencil } from "lucide-react";
import { getDiariesApi, getDiaryHomeApi } from "@/api/diary/diary.api";
import ApiErrorMessage from "@/components/common/ApiErrorMessage";
import ForwardButton from "@/components/common/ForwardButton";
import Loading from "@/components/common/Loading";
import DiaryCard from "@/components/diary/DiaryCard";
import DiaryHeader, { roundButtonClass } from "@/components/diary/DiaryHeader";
import SproutCharacter from "@/components/common/SproutCharacter";
import WeekRecord from "@/components/diary/WeekRecord";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// 첫 화면에 보여줄 지난 일기 개수
const RECENT_COUNT = 7

// 마음 일기 첫 화면
export default function DiaryHomePage() {

    const { data: home, error, isPending } = useQuery({
        queryKey: ["diaries", "home"],
        queryFn: getDiaryHomeApi,
        staleTime: 0, // 날짜가 바뀌면 "오늘"도 바뀌므로 들어올 때마다 다시 조회
        retry: false
    })

    // 일기 화면 API의 지난 일기는 5개까지라서 목록 API로 가져온다
    const { data: recent, error: recentError } = useQuery({
        queryKey: ["diaries", "list", "recent"],
        queryFn: () => getDiariesApi(0, RECENT_COUNT),
        staleTime: 0,
        retry: false
    })
    const recentDiaries = recent?.items ?? []

    // 하루 1개라서 오늘 일기가 이미 있으면 이어 쓰기(수정)로 이동
    const writeHref = home?.todayDiaryId ? `/diaries/${home.todayDiaryId}?edit=1` : "/diaries/new"

    return (
        <>
            <DiaryHeader
                title="마음 일기"
                backHref="/"
                useHistory
                action={
                    <ForwardButton fallbackHref="/diaries/all" className={roundButtonClass}>
                        <ChevronRight className="size-5" />
                    </ForwardButton>
                }
            />

            {/* 쓰기 버튼은 조회 결과와 상관없이 항상 맨 위에서 누를 수 있다 */}
            <section className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                    <SproutCharacter className="size-16 shrink-0" />
                    <div className="relative flex-1 rounded-2xl bg-[#f6f7fb] p-4">
                        {/* 말풍선 꼬리 */}
                        <span aria-hidden="true" className="absolute top-1/2 -left-1.5 size-3 -translate-y-1/2 rotate-45 bg-[#f6f7fb]" />
                        <p className="font-bold">
                            {home?.nickname && `${home.nickname}님, `}오늘 마음은 어땠어요?
                        </p>
                        <p className="text-sm text-muted-foreground">한 줄만 써도 충분해요</p>
                    </div>
                </div>
                <Link href={writeHref} className={cn(buttonVariants(), "h-12 rounded-2xl text-base font-bold")}>
                    <Pencil />
                    오늘 일기 쓰기
                </Link>
            </section>

            {isPending && <Loading />}
            {error && <ApiErrorMessage error={error} />}

            {home && !error && (
                <>
                    <WeekRecord home={home} />

                    <div className="flex items-center justify-between px-1">
                        <h2 className="text-lg font-bold">지난 일기</h2>
                        <Link href="/diaries/all" className="text-sm text-muted-foreground">전체보기</Link>
                    </div>

                    {recentError && <ApiErrorMessage error={recentError} />}
                    {recent && !recentDiaries.length && (
                        <p className="px-1 text-sm text-muted-foreground">아직 작성한 일기가 없습니다.</p>
                    )}
                    {/* 지난 일기만 따로 스크롤: 남은 높이를 채우고, 화면이 낮아도 최소 높이는 확보한다 */}
                    <div className="relative min-h-48 flex-1">
                        <ul className="absolute inset-0 flex flex-col gap-3 overflow-y-auto overscroll-contain">
                            {recentDiaries.map((diary) => (
                                <li key={diary.diaryId}><DiaryCard diary={diary} today={home.today} /></li>
                            ))}
                        </ul>
                    </div>
                </>
            )}
        </>
    );
}
