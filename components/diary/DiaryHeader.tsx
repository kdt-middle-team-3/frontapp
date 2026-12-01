import { ReactNode } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import BackButton from "@/components/common/BackButton";

interface DiaryHeaderProps {
    title: string
    backHref: string
    useHistory?: boolean // true면 직전에 본 화면으로 돌아가고, 없을 때만 backHref로 이동
    action?: ReactNode // 오른쪽 버튼
}

export const roundButtonClass = "flex size-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-primary"

export default function DiaryHeader({ title, backHref, useHistory, action }: DiaryHeaderProps) {
    const icon = <ChevronLeft className="size-5" />

    return (
        <header className="flex items-center gap-3">
            {useHistory ? (
                <BackButton fallbackHref={backHref} className={roundButtonClass}>{icon}</BackButton>
            ) : (
                <Link href={backHref} aria-label="뒤로 가기" className={roundButtonClass}>{icon}</Link>
            )}
            <h1 className="flex-1 text-2xl font-bold">{title}</h1>
            {action}
        </header>
    );
}
