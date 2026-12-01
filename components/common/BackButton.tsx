"use client"

import { ReactNode } from "react";
import { useRouter } from "next/navigation";

interface BackButtonProps {
    fallbackHref: string // 돌아갈 이전 화면이 없을 때 이동할 곳
    className?: string
    children: ReactNode
}

// 이전 화면으로 돌아가는 버튼
export default function BackButton({ fallbackHref, className, children }: BackButtonProps) {

    const router = useRouter()

    const goBack = () => {
        // canGoBack: 이 사이트 안에 이전 화면이 있는지 (지원하지 않는 브라우저는 방문 기록 수로 판단)
        const { navigation } = window as Window & { navigation?: { canGoBack: boolean } }
        const canGoBack = navigation?.canGoBack ?? window.history.length > 1

        if (canGoBack) router.back()
        else router.push(fallbackHref)
    }

    return (
        <button type="button" aria-label="뒤로 가기" className={className} onClick={goBack}>
            {children}
        </button>
    );
}
