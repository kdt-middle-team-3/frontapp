"use client"

import { ReactNode } from "react";
import { useRouter } from "next/navigation";

interface ForwardButtonProps {
    fallbackHref: string // 앞으로 갈 화면이 없을 때 이동할 곳
    className?: string
    children: ReactNode
}

// 다음 화면으로 넘어가는 버튼 (BackButton의 반대 방향)
export default function ForwardButton({ fallbackHref, className, children }: ForwardButtonProps) {

    const router = useRouter()

    const goForward = () => {
        // canGoForward: 뒤로 가기 전에 보던 화면이 있는지 (지원하지 않는 브라우저는 fallbackHref로 이동)
        const { navigation } = window as Window & { navigation?: { canGoForward: boolean } }

        if (navigation?.canGoForward) router.forward()
        else router.push(fallbackHref)
    }

    return (
        <button type="button" aria-label="다음 화면" className={className} onClick={goForward}>
            {children}
        </button>
    );
}
