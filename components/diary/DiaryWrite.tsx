"use client"

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createDiaryApi, getDiariesApi } from "@/api/diary/diary.api";
import ApiErrorMessage from "@/components/common/ApiErrorMessage";
import DiaryForm from "@/components/diary/DiaryForm";
import { buttonVariants } from "@/components/ui/button";
import { ApiError } from "@/lib/api";
import { todayKst } from "@/lib/date";

export default function DiaryWrite() {
    // 이번 주 기록에서 날짜를 눌러 들어오면 ?date=YYYY-MM-DD
    const date = useSearchParams().get("date")
    const [formKey, setFormKey] = useState(0) // 저장하면 폼을 새로 만든다
    const today = todayKst()
    const defaultDate = date && /^\d{4}-\d{2}-\d{2}$/.test(date) && date <= today ? date : today

    return (
        <DiaryWriteView
            key={`${defaultDate}-${formKey}`}
            defaultDate={defaultDate}
            onSaved={() => setFormKey((key) => key + 1)}
        />
    );
}

function DiaryWriteView({ defaultDate, onSaved }: { defaultDate: string, onSaved: () => void }) {

    const router = useRouter()
    const queryClient = useQueryClient()
    const [existingId, setExistingId] = useState<number | null>(null)

    const { mutate, error, isPending } = useMutation({
        mutationFn: createDiaryApi,
        onMutate: () => setExistingId(null),
        onSuccess: (diary) => {
            queryClient.invalidateQueries({ queryKey: ["diaries"] })
            // 상세 화면의 "도장을 받았어요" 안내에 사용
            queryClient.setQueryData(["stamp", String(diary.diaryId)], diary.stamp)
            onSaved() // 화면 상태가 유지되므로 다음 작성을 위해 비운다
            router.replace(`/diaries/${diary.diaryId}`)
        },
        // 하루 1개: 이미 쓴 날짜(409)면 그 일기를 찾아 이동할 수 있게 한다
        onError: async (e, { diaryDate }) => {
            if (!(e instanceof ApiError && e.status === 409 && diaryDate)) return
            // 한 달의 일기는 최대 31개
            const page = await getDiariesApi(0, 31, diaryDate.slice(0, 7)).catch(() => null)
            setExistingId(page?.items?.find((item) => item.diaryDate === diaryDate)?.diaryId ?? null)
        }
    })

    return (
        <>
            {error && <ApiErrorMessage error={error} />}
            {existingId && (
                <Link href={`/diaries/${existingId}`} className={buttonVariants({ variant: "outline" })}>
                    그 날 일기 보러 가기
                </Link>
            )}

            <DiaryForm
                defaultValues={{ diaryDate: defaultDate, content: "" }}
                submitLabel="저장"
                isPending={isPending}
                onSubmit={(values) => mutate(values)}
            />
        </>
    );
}
