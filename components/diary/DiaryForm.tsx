"use client"

import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { todayKst } from "@/lib/date";

export interface DiaryFormValues {
    diaryDate: string;
    content: string;
}

interface DiaryFormProps {
    defaultValues: DiaryFormValues
    submitLabel: string
    isPending: boolean
    onSubmit: (values: DiaryFormValues) => void
}

const MAX_LENGTH = 5000

export default function DiaryForm({ defaultValues, submitLabel, isPending, onSubmit }: DiaryFormProps) {

    const { register, handleSubmit, control, formState: { errors } } = useForm<DiaryFormValues>({ defaultValues })
    const content = useWatch({ control, name: "content" })

    return (
        <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
            <label className="flex flex-col gap-1">
                <span className="text-sm font-medium">날짜</span>
                <input
                    type="date"
                    min="1900-01-01"
                    max={todayKst()}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2"
                    {...register("diaryDate", {
                        required: "날짜를 선택해주세요.",
                        validate: (value) => value <= todayKst() || "미래 날짜의 일기는 작성할 수 없습니다."
                    })}
                />
            </label>
            {errors.diaryDate && <p role="alert" className="text-sm text-destructive">{errors.diaryDate.message}</p>}

            <label className="flex flex-col gap-1">
                <span className="text-sm font-medium">내용</span>
                <textarea
                    rows={12}
                    maxLength={MAX_LENGTH}
                    placeholder="한 줄만 써도 충분해요"
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-3"
                    {...register("content", {
                        validate: (value) => value.trim().length > 0 || "내용을 입력해주세요."
                    })}
                />
                <span className="self-end text-xs text-muted-foreground">{content.length} / {MAX_LENGTH}</span>
            </label>
            {errors.content && <p role="alert" className="text-sm text-destructive">{errors.content.message}</p>}

            <Button type="submit" disabled={isPending} className="h-12 rounded-2xl text-base font-bold">
                {isPending ? "저장 중..." : submitLabel}
            </Button>
        </form>
    );
}
