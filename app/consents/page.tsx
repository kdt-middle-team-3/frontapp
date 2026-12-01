"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getMyConsentsApi, updateMyConsentsApi } from "@/api/consent/consent.api";
import ApiErrorMessage from "@/components/common/ApiErrorMessage";
import Loading from "@/components/common/Loading";
import { Button } from "@/components/ui/button";

// 필수 동의 화면 (민감정보는 따로 받아야 하므로 "전체 동의"는 두지 않는다)
export default function ConsentPage() {

    const router = useRouter()
    const queryClient = useQueryClient()
    // 사용자가 바꾼 체크 상태만 저장
    const [changes, setChanges] = useState<Record<string, boolean>>({})

    const { data, error, isPending } = useQuery({
        queryKey: ["consents", "me"],
        queryFn: getMyConsentsApi,
        retry: false
    })

    const save = useMutation({
        mutationFn: updateMyConsentsApi,
        onSuccess: (result) => {
            queryClient.setQueryData(["consents", "me"], result)
            queryClient.removeQueries({ queryKey: ["diaries"] })
            queryClient.removeQueries({ queryKey: ["mood"] })
            setChanges({})
            router.push("/diaries")
        }
    })

    // 의사 면허 정보 동의는 의사 승인 신청에서 받는다
    const items = data?.items.filter((item) => item.consentType !== "doctor_license") ?? []
    const isChecked = (type: string, agreed: boolean) => changes[type] ?? agreed
    const requiredChecked = items.every((item) => !item.isRequired || isChecked(item.consentType, item.agreed))

    const handleSubmit = () => {
        const changed = items
            .filter((item) => isChecked(item.consentType, item.agreed) !== item.agreed)
            .map((item) => ({ consentType: item.consentType, agreed: !item.agreed }))

        if (changed.length === 0) router.push("/diaries")
        else save.mutate(changed)
    }

    return (
        <main className="mx-auto flex w-full max-w-xl flex-col gap-4 p-6">
            <h1 className="text-2xl font-bold">서비스 이용 동의</h1>

            {isPending && <Loading />}
            {error && <ApiErrorMessage error={error} />}

            {data && (
                <>
                    <ul className="flex flex-col gap-2">
                        {items.map((item) => (
                            <li key={item.consentType}>
                                <label className="flex items-start gap-3 rounded-lg border p-3">
                                    <input
                                        type="checkbox"
                                        className="mt-1"
                                        checked={isChecked(item.consentType, item.agreed)}
                                        // 이미 동의한 필수 항목은 철회할 수 없다
                                        disabled={item.isRequired && item.agreed}
                                        onChange={(e) => setChanges({ ...changes, [item.consentType]: e.target.checked })}
                                    />
                                    <span>[{item.isRequired ? "필수" : "선택"}] {item.title}</span>
                                </label>
                            </li>
                        ))}
                    </ul>

                    {save.error && <ApiErrorMessage error={save.error} />}

                    <Button size="lg" disabled={!requiredChecked || save.isPending} onClick={handleSubmit}>
                        {save.isPending ? "저장 중..." : "저장하고 계속하기"}
                    </Button>
                </>
            )}
        </main>
    );
}
