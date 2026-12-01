"use client"

import { useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteDiaryApi, getDiaryApi, updateDiaryApi } from "@/api/diary/diary.api";
import ApiErrorMessage from "@/components/common/ApiErrorMessage";
import Loading from "@/components/common/Loading";
import DiaryForm, { DiaryFormValues } from "@/components/diary/DiaryForm";
import DiaryHeader from "@/components/diary/DiaryHeader";
import MoodPicker from "@/components/diary/MoodPicker";
import { Button } from "@/components/ui/button";
import { formatDiaryDate, todayKst } from "@/lib/date";
import { DiaryStampDTO } from "@/types/diary/diary.type";

// 일기 상세 / 수정 / 삭제
export default function DiaryDetail() {
    const { id } = useParams<{ id: string }>()
    // ?edit=1: "오늘 일기 쓰기"로 들어온 경우 바로 수정 화면
    const startEdit = useSearchParams().get("edit") === "1"
    // id나 시작 화면이 바뀌면 수정 모드 같은 상태를 초기화한다
    return <DiaryDetailView key={`${id}-${startEdit}`} id={id} startEdit={startEdit} />
}

function DiaryDetailView({ id, startEdit }: { id: string, startEdit: boolean }) {

    const router = useRouter()
    const queryClient = useQueryClient()
    const [mode, setMode] = useState<"view" | "edit" | "delete">(startEdit ? "edit" : "view")

    const { data: diary, error, isPending } = useQuery({
        queryKey: ["diaries", "detail", id],
        queryFn: () => getDiaryApi(id),
        retry: false
    })

    // 방금 쓴 일기라면 받은 도장
    const stamp = queryClient.getQueryData<DiaryStampDTO>(["stamp", id])

    // 목록과 일기 화면은 다시 조회
    const refreshLists = () => queryClient.invalidateQueries({
        predicate: ({ queryKey }) => queryKey[0] === "diaries" && queryKey[1] !== "detail"
    })

    // 수정 화면 닫기 (?edit=1은 주소에서 지운다)
    const closeEdit = () => {
        setMode("view")
        if (startEdit) router.replace(`/diaries/${id}`)
    }

    const update = useMutation({
        mutationFn: (values: DiaryFormValues) => updateDiaryApi(id, values),
        onSuccess: (updated) => {
            queryClient.setQueryData(["diaries", "detail", id], updated)
            queryClient.removeQueries({ queryKey: ["stamp", id] }) // 날짜가 바뀌면 안내가 맞지 않는다
            refreshLists()
            closeEdit()
        }
    })

    const remove = useMutation({
        mutationFn: () => deleteDiaryApi(id),
        onSuccess: () => {
            queryClient.removeQueries({ queryKey: ["diaries", "detail", id] })
            queryClient.removeQueries({ queryKey: ["stamp", id] })
            refreshLists()
            router.replace("/diaries")
        }
    })

    const header = (title: string) => <DiaryHeader title={title} backHref="/diaries" />

    if (isPending) return <>{header("마음 일기")}<Loading /></>
    if (!diary) return <>{header("마음 일기")}{error && <ApiErrorMessage error={error} />}</>

    if (mode === "edit") {
        return (
            <>
                {header("일기 고치기")}
                {update.error && <ApiErrorMessage error={update.error} />}
                <DiaryForm
                    defaultValues={{ diaryDate: diary.diaryDate, content: diary.content }}
                    submitLabel="수정 완료"
                    isPending={update.isPending}
                    onSubmit={(values) => update.mutate(values)}
                />
                <Button variant="ghost" onClick={() => { update.reset(); closeEdit() }}>취소</Button>
            </>
        );
    }

    return (
        <>
            {header(formatDiaryDate(diary.diaryDate, todayKst()))}

            {stamp && (
                <p role="status" className="rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-700">
                    도장을 받았어요! 그 주 {stamp.weekStampCount}개 · 모두 {stamp.totalStampCount}개
                </p>
            )}

            <p className="min-h-40 whitespace-pre-wrap break-keep break-words rounded-3xl border border-slate-200 bg-white p-5">{diary.content}</p>

            <MoodPicker key={diary.diaryDate} date={diary.diaryDate} />

            {remove.error && <ApiErrorMessage error={remove.error} />}

            {mode === "delete" ? (
                <div className="flex items-center justify-end gap-2">
                    <span className="text-sm">이 일기를 삭제할까요?</span>
                    <Button variant="destructive" disabled={remove.isPending} onClick={() => remove.mutate()}>
                        {remove.isPending ? "삭제 중..." : "삭제"}
                    </Button>
                    <Button variant="outline" disabled={remove.isPending} onClick={() => setMode("view")}>취소</Button>
                </div>
            ) : (
                <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setMode("edit")}>수정</Button>
                    <Button variant="destructive" onClick={() => setMode("delete")}>삭제</Button>
                </div>
            )}
        </>
    );
}
